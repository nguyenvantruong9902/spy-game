/**
 * Rules for an online room, as pure functions so they can be tested without Cloudflare.
 * The room's Durable Object (room.ts) stores an OnlineGame, runs every message through
 * applyMessage, and sends each player viewFor(...).
 */
import { PACKS, TEST_PACK } from '../src/data/packs'
import {
  alivePlayers,
  applyScores,
  availableWords,
  canDealNewWords,
  DEFAULT_SETTINGS,
  eliminate,
  isSpy,
  MAX_MINUTES,
  MAX_PLAYERS,
  maxSpies,
  MIN_PLAYERS,
  pauseTimer,
  recordSpies,
  reshuffleOrder,
  shuffle,
  spiesLeft,
  startRound,
  startTimer,
  topVoted,
  UNLIMITED_MINUTES,
  wordKey,
} from '../src/game/engine'
import type { Ballot, Player, Rng, Round, SpyHistory } from '../src/game/types'
import type { RevealShow } from '../src/game/reveal'
import { BOT_PREFIX, isBot, MAX_NAME_LENGTH, type ClientMsg, type ErrorCode, type OnlinePhase, type View } from '../src/online/protocol'

export interface OnlineGame {
  code: string
  hostId: string | null
  players: Player[]
  settings: { spyCount: number; minutes: number }
  phase: OnlinePhase
  round: Round | null
  /** Reveal: players who have seen their word. */
  seen: string[]
  /** Discuss: players who already described their word. */
  spoken: string[]
  /** Vote: voter id → player they vote out. */
  votes: Record<string, string>
  tie: string[] | null
  /** The last count, replayed on every phone as the reveal show (from `at`, server time). */
  reveal: Reveal | null
  /** Every counted vote this round (who voted for whom), shown at the end. */
  ballots: Ballot[][]
  /**
   * Played-words list this room deals around: the creator's phone's own list, so words that
   * phone has already played (offline or in earlier rooms) don't come up again. null: the room code.
   */
  wordsList: string | null
  /** Who has been spy in this room, so spies rarely repeat and turns even out (missing in older rooms). */
  spyHistory?: SpyHistory
}

/** A played-words list code as phones make them (see src/game/rooms.ts): 4–8 capitals/digits. */
const LIST_CODE = /^[A-Z0-9]{4,8}$/

/** Where a room's played words are stored. */
export function wordsListOf(game: OnlineGame): string {
  return game.wordsList ?? game.code
}

export interface Reveal extends RevealShow {
  at: number
}

export function newGame(code: string): OnlineGame {
  return {
    code,
    hostId: null,
    players: [],
    settings: { spyCount: 1, minutes: UNLIMITED_MINUTES },
    phase: 'lobby',
    round: null,
    seen: [],
    spoken: [],
    votes: {},
    tie: null,
    reveal: null,
    ballots: [],
    wordsList: null,
  }
}

/** Everything a message needs besides the game itself. */
export interface Context {
  /** Who sent the message. */
  from: string
  now: number
  /** Players with an open connection. */
  online: ReadonlySet<string>
  /** Played words of this room (wordKey), so rounds don't repeat them. */
  used: readonly string[]
  rng?: Rng
  /** TEST_MODE=true on the server: bot players are allowed. */
  testMode?: boolean
}

export type Outcome =
  | { ok: true; game: OnlineGame; /** New played-words list when it changed. */ used?: string[] }
  | { ok: false; error: ErrorCode }

const fail = (error: ErrorCode): Outcome => ({ ok: false, error })

/** Players dealt into the current round. */
export function roundPlayers(game: OnlineGame): Player[] {
  const ids = new Set(game.round?.speakOrder ?? [])
  return game.players.filter((p) => ids.has(p.id))
}

function alive(game: OnlineGame): Player[] {
  return game.round ? alivePlayers(roundPlayers(game), game.round) : []
}

function cleanName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const name = raw.replace(/\s+/g, ' ').trim()
  return name.length > 0 && name.length <= MAX_NAME_LENGTH ? name : null
}

/** Deals a new round to everyone in the room, picking spies from `spyHistory`. */
function deal(game: OnlineGame, ctx: Context, spyHistory: SpyHistory | undefined): Outcome {
  if (game.players.length < MIN_PLAYERS) return fail('not-allowed')
  // Test mode deals only from the small test pack, never the real word bank.
  const packs = ctx.testMode ? [TEST_PACK] : PACKS
  // Start a fresh cycle once every word has been played (forgetting only these packs' words).
  let used = [...ctx.used]
  if (availableWords(packs, new Set(used)).length === 0) {
    used = used.filter((key) => !packs.some((p) => key.startsWith(`${p.id}/`)))
  }
  const settings = { ...DEFAULT_SETTINGS, ...game.settings, roomCode: game.code }
  const dealt = startRound(game.players, settings, packs, ctx.rng, new Set(used), spyHistory)
  const round = { ...dealt, spyHistoryBefore: spyHistory }
  used = [...used, wordKey(round.packId, round.word), wordKey(round.packId, round.spyWord)]
  return {
    ok: true,
    used,
    game: { ...game, phase: 'reveal', round, spyHistory: recordSpies(spyHistory, round.spyIds, game.players.map((p) => p.id)), seen: [], spoken: [], votes: {}, tie: null, reveal: null, ballots: [] },
  }
}

/** Count the votes: one clear leader is out; a tie means everyone votes again. */
function count(game: OnlineGame, ctx: Context): OnlineGame {
  const round = game.round!
  const tally: Record<string, number> = {}
  for (const target of Object.values(game.votes)) tally[target] = (tally[target] ?? 0) + 1
  const leaders = topVoted(tally)
  const cast: Ballot[] = Object.entries(game.votes).map(([voter, target]) => ({ voter, target }))
  // Phones replay this count as a show; its ballots name only who was voted against.
  const show = (outId: string | null, tie: string[] | null): Reveal => ({
    at: ctx.now,
    ballots: shuffle(cast, ctx.rng).map((b) => b.target),
    outId,
    tie,
  })
  const counted = { ...game, ballots: [...game.ballots, cast] }
  if (leaders.length !== 1) return { ...counted, votes: {}, tie: leaders, reveal: show(null, leaders) }
  const next = eliminate(roundPlayers(game), round, leaders[0], tally[leaders[0]])
  return afterElimination({ ...counted, reveal: show(leaders[0], null) }, next)
}

/** Someone just left the round: show who (phase 'out'), or end it if that decided the winner. */
function afterElimination(game: OnlineGame, next: Round): OnlineGame {
  if (!next.winner) return { ...game, phase: 'out', round: next, votes: {}, tie: null }
  // Only players dealt into this round score.
  const scored = new Map(applyScores(roundPlayers(game), next).map((p) => [p.id, p.score]))
  const players = game.players.map((p) => ({ ...p, score: scored.get(p.id) ?? p.score }))
  return { ...game, phase: 'results', round: next, players, votes: {}, tie: null }
}

export function applyMessage(game: OnlineGame, msg: ClientMsg, ctx: Context): Outcome {
  const { from } = ctx
  const me = game.players.find((p) => p.id === from)
  const isHost = game.hostId === from
  const round = game.round
  const ok = (next: OnlineGame): Outcome => ({ ok: true, game: next })

  if (msg.type === 'join') {
    const name = cleanName(msg.name)
    if (!name) return fail('bad-name')
    const taken = game.players.some((p) => p.id !== from && p.name.toLowerCase() === name.toLowerCase())
    if (taken) return fail('name-taken')
    if (me) {
      return ok({ ...game, players: game.players.map((p) => (p.id === from ? { ...p, name } : p)) })
    }
    if (game.players.length === 0 && !msg.create) return fail('not-found')
    if (game.players.length >= MAX_PLAYERS) return fail('full')
    // The phone creating the room brings its played-words list; later joiners can't change it.
    const creating = game.players.length === 0
    return ok({
      ...game,
      ...(creating && { wordsList: msg.words && LIST_CODE.test(msg.words) ? msg.words : null }),
      hostId: game.hostId ?? from,
      players: [...game.players, { id: from, name, score: 0 }],
    })
  }

  // Everything else needs a joined player.
  if (!me) return fail('not-allowed')
  const hostOnly = (next: () => Outcome): Outcome => (isHost ? next() : fail('not-allowed'))
  const inRoundAlive = alive(game).some((p) => p.id === from)

  switch (msg.type) {
    case 'settings':
      return hostOnly(() => {
        if (game.phase !== 'lobby' && game.phase !== 'results') return fail('not-allowed')
        const limit = maxSpies(Math.max(game.players.length, MIN_PLAYERS))
        const spyCount = clampInt(msg.spyCount ?? game.settings.spyCount, 1, limit)
        const minutes = clampInt(msg.minutes ?? game.settings.minutes, UNLIMITED_MINUTES, MAX_MINUTES)
        return ok({ ...game, settings: { spyCount, minutes } })
      })
    case 'kick':
      return hostOnly(() => {
        if (game.phase !== 'lobby' || msg.id === from) return fail('not-allowed')
        return ok({ ...game, players: game.players.filter((p) => p.id !== msg.id) })
      })
    case 'addBot':
      return hostOnly(() => {
        if (!ctx.testMode || game.phase !== 'lobby' || game.players.length >= MAX_PLAYERS) return fail('not-allowed')
        let n = 1
        const taken = (k: number) =>
          game.players.some((p) => p.id === `${BOT_PREFIX}${k}` || p.name.toLowerCase() === `bot ${k}`)
        while (taken(n)) n++
        return ok({ ...game, players: [...game.players, { id: `${BOT_PREFIX}${n}`, name: `Bot ${n}`, score: 0 }] })
      })
    case 'removeOffline':
      return hostOnly(() => {
        if (!round || !['reveal', 'discuss', 'vote'].includes(game.phase)) return fail('not-allowed')
        const target = alive(game).find((p) => p.id === msg.id)
        // Only players whose phone is offline (or test bots), and never the host.
        if (!target || target.id === from) return fail('not-allowed')
        const away = !ctx.online.has(target.id) || (ctx.testMode === true && isBot(target.id))
        if (!away) return fail('not-allowed')
        const next = eliminate(roundPlayers(game), round, target.id, 0)
        const eliminations = next.eliminations.map((e) => (e.id === target.id ? { ...e, left: true } : e))
        const spoken = game.spoken.filter((id) => id !== target.id)
        return ok(afterElimination({ ...game, spoken, reveal: null }, { ...next, eliminations }))
      })
    case 'start':
      return hostOnly(() =>
        game.phase === 'lobby' || game.phase === 'results' ? deal(game, ctx, game.spyHistory) : fail('not-allowed'),
      )
    case 'newWords':
      // Cancel the round (no points) and deal again: its words stay played, its spy pick is undone.
      return hostOnly(() =>
        canDealNewWords(game.phase, round) ? deal(game, ctx, round.spyHistoryBefore) : fail('not-allowed'),
      )
    case 'seen': {
      if (game.phase !== 'reveal' || !round || !round.speakOrder.includes(from)) return fail('not-allowed')
      const seen = game.seen.includes(from) ? game.seen : [...game.seen, from]
      const everyone = alive(game).every((p) => seen.includes(p.id))
      return ok({ ...game, seen, phase: everyone ? 'discuss' : 'reveal' })
    }
    case 'startDiscuss':
      return hostOnly(() => (game.phase === 'reveal' ? ok({ ...game, phase: 'discuss' }) : fail('not-allowed')))
    case 'spoke': {
      if (game.phase !== 'discuss' || !alive(game).some((p) => p.id === msg.id)) return fail('not-allowed')
      // Voted-out players watch; only the host may still mark speakers for them.
      if (!inRoundAlive && !isHost) return fail('not-allowed')
      const spoken = game.spoken.includes(msg.id)
        ? game.spoken.filter((id) => id !== msg.id)
        : [...game.spoken, msg.id]
      return ok({ ...game, spoken })
    }
    case 'shuffle':
      return hostOnly(() =>
        game.phase === 'discuss' && round
          ? ok({ ...game, round: reshuffleOrder(round, ctx.rng), spoken: [] })
          : fail('not-allowed'),
      )
    case 'timer':
      return hostOnly(() => {
        if (game.phase !== 'discuss' || !round) return fail('not-allowed')
        return ok({ ...game, round: msg.run ? startTimer(round, ctx.now) : pauseTimer(round, ctx.now) })
      })
    case 'toVote':
      return hostOnly(() =>
        game.phase === 'discuss' && round
          ? ok({ ...game, phase: 'vote', round: pauseTimer(round, ctx.now), votes: {}, tie: null, reveal: null })
          : fail('not-allowed'),
      )
    case 'backToDiscuss':
      return hostOnly(() =>
        game.phase === 'vote' ? ok({ ...game, phase: 'discuss', votes: {}, tie: null, reveal: null }) : fail('not-allowed'),
      )
    case 'vote': {
      if (game.phase !== 'vote' || !inRoundAlive) return fail('not-allowed')
      const votes = { ...game.votes }
      if (msg.target === null) {
        delete votes[from]
        return ok({ ...game, votes })
      }
      const target = alive(game).find((p) => p.id === msg.target)
      if (!target || target.id === from) return fail('not-allowed')
      votes[from] = target.id
      const next = { ...game, votes }
      // Counted as soon as every player still in has voted.
      const allIn = alive(game).every((p) => votes[p.id] !== undefined)
      return ok(allIn ? count(next, ctx) : next)
    }
    case 'continue':
      return hostOnly(() => {
        if (game.phase !== 'out' || !round) return fail('not-allowed')
        // Each discussion after a vote gets the full time again.
        const fresh = { ...round, endsAt: null, remainingMs: game.settings.minutes * 60_000 }
        return ok({ ...game, phase: 'discuss', round: fresh, spoken: [], reveal: null })
      })
    case 'toLobby':
      return hostOnly(() =>
        ok({ ...game, phase: 'lobby', round: null, seen: [], spoken: [], votes: {}, tie: null, reveal: null, ballots: [] }),
      )
    case 'claimHost':
      if (game.hostId && ctx.online.has(game.hostId)) return fail('not-allowed')
      return ok({ ...game, hostId: from })
    case 'leave': {
      // Mid-round a player stays dealt in (shown offline); in the lobby they're removed.
      const players = game.phase === 'lobby' ? game.players.filter((p) => p.id !== from) : game.players
      // Bots can't run the game, so they never become host.
      const humans = players.filter((p) => p.id !== from && !isBot(p.id))
      const hostId = isHost
        ? (humans.find((p) => ctx.online.has(p.id)) ?? humans[0])?.id ?? null
        : game.hostId
      return ok({ ...game, players, hostId })
    }
  }
  return fail('bad-request')
}

function clampInt(value: unknown, min: number, max: number): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : min
  return Math.min(max, Math.max(min, n))
}

/**
 * Test mode: bot players see their word and vote (for a random player) by themselves,
 * so one person can play a whole online round. Runs after every message.
 */
export function botsAct(game: OnlineGame, ctx: Context): OnlineGame {
  const rng = ctx.rng ?? Math.random
  // Bounded: a tie among bots alone clears the votes and they vote again.
  for (let step = 0; step < 100; step++) {
    let next: Outcome | null = null
    for (const bot of game.players.filter((p) => isBot(p.id))) {
      const dealt = game.round?.speakOrder.includes(bot.id) ?? false
      if (game.phase === 'reveal' && dealt && !game.seen.includes(bot.id)) {
        next = applyMessage(game, { type: 'seen' }, { ...ctx, from: bot.id })
      } else if (game.phase === 'vote' && game.votes[bot.id] === undefined) {
        const others = alive(game).filter((p) => p.id !== bot.id)
        if (!alive(game).some((p) => p.id === bot.id) || others.length === 0) continue
        const target = others[Math.floor(rng() * others.length)].id
        next = applyMessage(game, { type: 'vote', target }, { ...ctx, from: bot.id })
      }
      if (next) break
    }
    if (!next?.ok) return game
    game = next.game
  }
  return game
}

/** What one player may see. */
export function viewFor(
  game: OnlineGame,
  you: string,
  online: ReadonlySet<string>,
  testMode = false,
  voice: View['voice'] = [],
): View {
  const round = game.round
  const dealt = new Set(round?.speakOrder ?? [])
  const out = new Set(round?.eliminations.map((e) => e.id) ?? [])
  const over = game.phase === 'results' && round?.winner && round.reason
  return {
    code: game.code,
    you,
    hostId: game.hostId,
    phase: game.phase,
    settings: game.settings,
    players: game.players.map((p) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      online: online.has(p.id) || isBot(p.id),
      inRound: dealt.has(p.id),
      out: out.has(p.id),
    })),
    round: round && {
      packId: round.packId,
      myWord: dealt.has(you) ? (isSpy(round, you) ? round.spyWord : round.word) : null,
      spyCount: round.spyIds.length,
      seen: game.seen,
      speakOrder: round.speakOrder,
      spoken: game.spoken,
      timer: { endsAt: round.endsAt, remainingMs: round.remainingMs, untimed: round.untimed === true },
      voted: Object.keys(game.votes),
      myVote: game.votes[you] ?? null,
      tie: game.tie,
      reveal: game.reveal,
      // Who voted for whom stays secret until the round is over.
      ballots: over ? game.ballots : null,
      eliminations: round.eliminations.map((e) => ({ ...e, spy: isSpy(round, e.id) })),
      spiesLeft: spiesLeft(roundPlayers(game), round),
      result: over
        ? {
            winner: round.winner!,
            reason: round.reason!,
            word: round.word,
            spyWord: round.spyWord,
            spyIds: round.spyIds,
          }
        : null,
    },
    testMode,
    voice: voice.filter((v) => game.players.some((p) => p.id === v.id)),
  }
}

/** Validates a parsed message's shape; anything else is dropped. */
export function parseClientMsg(raw: unknown): ClientMsg | null {
  if (!raw || typeof raw !== 'object') return null
  const m = raw as Record<string, unknown>
  const str = (v: unknown) => typeof v === 'string' && v.length <= 64
  switch (m.type) {
    case 'join':
      return typeof m.name === 'string' && typeof m.create === 'boolean'
        ? {
            type: 'join',
            name: m.name.slice(0, 100),
            create: m.create,
            ...(str(m.words) && { words: m.words as string }),
          }
        : null
    case 'settings':
      return {
        type: 'settings',
        ...(typeof m.spyCount === 'number' && { spyCount: m.spyCount }),
        ...(typeof m.minutes === 'number' && { minutes: m.minutes }),
      }
    case 'kick':
    case 'removeOffline':
    case 'spoke':
      return str(m.id) ? { type: m.type, id: m.id as string } : null
    case 'timer':
      return typeof m.run === 'boolean' ? { type: 'timer', run: m.run } : null
    case 'vote':
      return m.target === null || str(m.target) ? { type: 'vote', target: m.target as string | null } : null
    case 'addBot':
    case 'start':
    case 'newWords':
    case 'seen':
    case 'startDiscuss':
    case 'shuffle':
    case 'toVote':
    case 'backToDiscuss':
    case 'continue':
    case 'toLobby':
    case 'claimHost':
    case 'leave':
      return { type: m.type }
    default:
      return null
  }
}
