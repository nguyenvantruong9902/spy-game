import { handleApi } from './api'
import { GameRoom } from './room'
import { D1Store } from './store'

export { GameRoom }

interface Env {
  /** D1 database holding each room's played words (see wrangler.jsonc). */
  DB: D1Database
  /** One Durable Object per online room, keyed by room code. */
  ROOMS: DurableObjectNamespace<GameRoom>
  /** The built game (dist/client), served by Cloudflare. */
  ASSETS: Fetcher
}

/** /api/rooms/K7QD2M/ws → the room's live connection (online play). */
const ROOM_SOCKET = /^\/api\/rooms\/([A-Za-z0-9]{4,8})\/ws\/?$/

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const socket = ROOM_SOCKET.exec(url.pathname)
    if (socket) {
      const code = socket[1].toUpperCase()
      url.pathname = `/api/rooms/${code}/ws`
      const room = env.ROOMS.get(env.ROOMS.idFromName(code))
      return room.fetch(new Request(url, request))
    }
    if (url.pathname.startsWith('/api/')) return handleApi(request, new D1Store(env.DB))
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
