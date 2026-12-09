import { DurableObject } from 'cloudflare:workers'
import { isBot, PLAYER_ID, type ServerMsg } from '../src/online/protocol'
import { applyMessage, botsAct, newGame, parseClientMsg, viewFor, type OnlineGame } from './onlineGame'
import { D1Store } from './store'

export interface RoomEnv {
  DB: D1Database
  /** "true" lets the host add bot players (set in .dev.vars or wrangler.jsonc vars). */
  TEST_MODE?: string
}

interface Attachment {
  player: string
}

/** Rooms nobody has touched for this long are deleted. */
const IDLE_MS = 24 * 60 * 60 * 1000
const MAX_MESSAGE_BYTES = 2_000

/**
 * One online room (one per room code). Phones connect with a WebSocket; the room keeps the
 * game in its storage, applies every message, and sends each player their own view.
 * Uses the hibernation API, so an idle room costs nothing while sockets stay open.
 */
export class GameRoom extends DurableObject<RoomEnv> {
  private game: OnlineGame | null = null

  /** GET /api/rooms/:code/ws?player=<id> with an Upgrade: websocket header. */
  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('Expected a WebSocket', { status: 426 })
    }
    const url = new URL(request.url)
    const player = url.searchParams.get('player') ?? ''
    const code = /\/api\/rooms\/([A-Z0-9]{4,8})\/ws/.exec(url.pathname)?.[1]
    if (!PLAYER_ID.test(player) || isBot(player) || !code) return new Response('Bad request', { status: 400 })

    const game = await this.load(code)
    const { 0: client, 1: server } = new WebSocketPair()
    this.ctx.acceptWebSocket(server, [player])
    server.serializeAttachment({ player } satisfies Attachment)
    // A phone that is already in the room gets the current state right away.
    if (game.players.some((p) => p.id === player)) this.broadcast(game)
    return new Response(null, { status: 101, webSocket: client })
  }

  async webSocketMessage(ws: WebSocket, data: string | ArrayBuffer): Promise<void> {
    if (typeof data !== 'string' || data.length > MAX_MESSAGE_BYTES) return
    let parsed: unknown
    try {
      parsed = JSON.parse(data)
    } catch {
      return
    }
    const msg = parseClientMsg(parsed)
    const { player } = ws.deserializeAttachment() as Attachment
    if (!msg) return send(ws, { type: 'error', code: 'bad-request' })

    const game = await this.load()
    const store = new D1Store(this.env.DB)
    const used = msg.type === 'start' ? await store.list(game.code) : []
    const ctx = { from: player, now: Date.now(), online: this.online(), used, testMode: this.testMode }
    const result = applyMessage(game, msg, ctx)
    if (!result.ok) return send(ws, { type: 'error', code: result.error })
    if (this.testMode) result.game = botsAct(result.game, ctx)

    if (result.used) {
      // A fresh cycle replaces the list; otherwise just add the two new words.
      const next = result.used
      const grew = used.every((key, i) => next[i] === key)
      if (grew) await store.add(game.code, next.slice(used.length))
      else await store.replace(game.code, next)
    }
    await this.save(result.game)
    // Kicked players are disconnected.
    for (const socket of this.ctx.getWebSockets()) {
      const id = (socket.deserializeAttachment() as Attachment).player
      if (!result.game.players.some((p) => p.id === id) && msg.type === 'kick') socket.close(4001, 'kicked')
    }
    if (msg.type === 'leave') ws.close(1000, 'left')
    this.broadcast(result.game)
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    // Let everyone see this phone went offline.
    const game = await this.load()
    this.broadcast(game, ws)
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    await this.webSocketClose(ws)
  }

  async alarm(): Promise<void> {
    if (this.ctx.getWebSockets().length > 0) {
      await this.ctx.storage.setAlarm(Date.now() + IDLE_MS)
      return
    }
    await this.ctx.storage.deleteAll()
    this.game = null
  }

  private get testMode(): boolean {
    return this.env.TEST_MODE === 'true'
  }

  private async load(code?: string): Promise<OnlineGame> {
    if (!this.game) {
      this.game = (await this.ctx.storage.get<OnlineGame>('game')) ?? newGame(code ?? '')
    }
    if (code && !this.game.code) this.game = { ...this.game, code }
    return this.game
  }

  private async save(game: OnlineGame): Promise<void> {
    this.game = game
    await this.ctx.storage.put('game', game)
    await this.ctx.storage.setAlarm(Date.now() + IDLE_MS)
  }

  /** Player ids with an open connection (optionally ignoring one closing socket). */
  private online(except?: WebSocket): Set<string> {
    const ids = new Set<string>()
    for (const socket of this.ctx.getWebSockets()) {
      if (socket === except || socket.readyState !== WebSocket.OPEN) continue
      ids.add((socket.deserializeAttachment() as Attachment).player)
    }
    return ids
  }

  private broadcast(game: OnlineGame, except?: WebSocket): void {
    const online = this.online(except)
    const serverNow = Date.now()
    for (const socket of this.ctx.getWebSockets()) {
      if (socket === except) continue
      const { player } = socket.deserializeAttachment() as Attachment
      if (!game.players.some((p) => p.id === player)) continue
      send(socket, { type: 'state', view: viewFor(game, player, online, this.testMode), serverNow })
    }
  }
}

function send(ws: WebSocket, msg: ServerMsg): void {
  try {
    ws.send(JSON.stringify(msg))
  } catch {
    // The socket closed meanwhile; it will reconnect.
  }
}
