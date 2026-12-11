import type { GameState, Player, Rng, Round, Settings, WordItem, WordPack } from './types'

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 12

export const DEFAULT_SETTINGS: Settings = {
  lang: 'vi',
  spyCount: 1,
  minutes: 0, // UNLIMITED_MINUTES: no time limit by default
  roomCode: '', // assigned on first load (see useGame)
  voteMode: 'secret',
}

/** `settings.minutes` value meaning "no time limit". */
export const UNLIMITED_MINUTES = 0
export const MAX_MINUTES = 15

export const initialState: GameState = {
  phase: 'setup',
  players: [],
  settings: DEFAULT_SETTINGS,
  round: null,
  usedWords: [],
}

/** Fisher–Yates shuffle; returns a new array. */
export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Spies must always be a strict minority of the table. */
export function maxSpies(playerCount: number): number {
  return Math.max(1, Math.floor((playerCount - 1) / 2))
}

/** crypto.randomUUID only exists in secure contexts; phones on a LAN IP over http aren't one. */
function newId(): string {
  const { crypto } = globalThis as { crypto?: { randomUUID?: () => string } }
  return crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

export function createPlayer(name: string, id: string = newId()): Player {
  return { id, name: name.trim(), score: 0 }
}

export function canStart(players: Player[]): boolean {
  return players.length >= MIN_PLAYERS && players.length <= MAX_PLAYERS
}

/** Key identifying a word across all packs, as stored in GameState.usedWords. */
export function wordKey(packId: string, wordId: string): string {
  return `${packId}/${wordId}`
}

interface Pick {
  pack: WordPack
  word: WordItem
}

/**
 * Words that can still be dealt: not used yet, and with at least one unused
 * near-meaning partner left for the spy.
 */
export function availableWords(packs: readonly WordPack[], used: ReadonlySet<string> = new Set()): Pick[] {
  const isFree = (pack: WordPack, w: WordItem) => !used.has(wordKey(pack.id, w.id))
  return packs.flatMap((pack) =>
    pack.words
      .filter((w) => isFree(pack, w))
      .filter((w) => pack.words.some((m) => m.group === w.group && m.id !== w.id && isFree(pack, m)))
      .map((word) => ({ pack, word })),
  )
}

/**
 * Picks one unused word uniformly from all packs (bigger packs come up proportionally more often).
 * Throws if nothing is left; callers reset the used list first (see reducer).
 */
export function pickWord(
  packs: readonly WordPack[],
  rng: Rng = Math.random,
  used: ReadonlySet<string> = new Set(),
): Pick {
  const pool = availableWords(packs, used)
  if (pool.length === 0) throw new Error('No unused words left')
  return pool[Math.floor(rng() * pool.length)]
}

export function startRound(
  players: Player[],
  settings: Settings,
  packs: readonly WordPack[],
  rng: Rng = Math.random,
  used: ReadonlySet<string> = new Set(),
  lastSpies: readonly string[] = [],
): Round {
  if (!canStart(players)) {
    throw new Error(`Need ${MIN_PLAYERS}-${MAX_PLAYERS} players`)
  }
  const { pack, word } = pickWord(packs, rng, used)
  const freeMates = pack.words.filter(
    (w) => w.group === word.group && w.id !== word.id && !used.has(wordKey(pack.id, w.id)),
  )
  const spyWord = freeMates[Math.floor(rng() * freeMates.length)]

  const spyCount = Math.min(Math.max(1, settings.spyCount), maxSpies(players.length))
  const spyIds = pickSpies(players, spyCount, rng, lastSpies)

  return {
    packId: pack.id,
    word: word.id,
    spyWord: spyWord.id,
    spyIds,
    speakOrder: shuffle(players, rng).map((p) => p.id),
    revealIndex: 0,
    endsAt: null,
    remainingMs: settings.minutes * 60_000,
    untimed: settings.minutes === UNLIMITED_MINUTES,
    eliminations: [],
    winner: null,
    reason: null,
  }
}

/**
 * Picks the spies, avoiding last round's spies: they're only chosen again when there
 * aren't enough other players to fill every spy seat.
 */
export function pickSpies(
  players: readonly Player[],
  spyCount: number,
  rng: Rng = Math.random,
  lastSpies: readonly string[] = [],
): string[] {
  const wasSpy = new Set(lastSpies)
  const fresh = shuffle(players.filter((p) => !wasSpy.has(p.id)), rng)
  const repeat = shuffle(players.filter((p) => wasSpy.has(p.id)), rng)
  return [...fresh, ...repeat].slice(0, spyCount).map((p) => p.id)
}

export function isSpy(round: Round, playerId: string): boolean {
  return round.spyIds.includes(playerId)
}

/** A new random speaking order, different from the current one whenever possible. */
export function reshuffleOrder(round: Round, rng: Rng = Math.random): Round {
  const current = round.speakOrder
  let next = shuffle(current, rng)
  for (let i = 0; i < 10 && current.length > 1 && next.every((id, k) => id === current[k]); i++) {
    next = shuffle(current, rng)
  }
  return { ...round, speakOrder: next }
}

/** Remaining discussion time in ms at `now`. */
export function remainingMs(round: Round, now: number): number {
  return round.endsAt === null ? round.remainingMs : Math.max(0, round.endsAt - now)
}

export function startTimer(round: Round, now: number): Round {
  if (round.untimed) return round
  if (round.endsAt !== null) return round
  return { ...round, endsAt: now + round.remainingMs }
}

export function pauseTimer(round: Round, now: number): Round {
  if (round.endsAt === null) return round
  return { ...round, endsAt: null, remainingMs: remainingMs(round, now) }
}

/** Votes in total; each player has one. */
export function totalVotes(votes: Readonly<Record<string, number>>): number {
  return Object.values(votes).reduce((sum, n) => sum + n, 0)
}

/** Player ids with the most votes (several on a tie, none before anyone votes). */
export function topVoted(votes: Readonly<Record<string, number>>): string[] {
  const max = Math.max(0, ...Object.values(votes))
  if (max === 0) return []
  return Object.keys(votes).filter((id) => votes[id] === max)
}

/** Players still in the round (not voted out). */
export function alivePlayers(players: readonly Player[], round: Round): Player[] {
  const out = new Set(round.eliminations.map((e) => e.id))
  return players.filter((p) => !out.has(p.id))
}

/** Spies not yet voted out. */
export function spiesLeft(players: readonly Player[], round: Round): number {
  return alivePlayers(players, round).filter((p) => isSpy(round, p.id)).length
}

/**
 * Votes a player out. Agents win once every spy is out; spies win as soon as the agents left
 * are no more than the spies left. Otherwise the round goes on.
 */
export function eliminate(players: readonly Player[], round: Round, id: string, votes: number): Round {
  const next: Round = { ...round, endsAt: null, eliminations: [...round.eliminations, { id, votes }] }
  const spies = spiesLeft(players, next)
  const agents = alivePlayers(players, next).length - spies
  if (spies === 0) return { ...next, winner: 'agents', reason: 'spies-caught' }
  if (agents <= spies) return { ...next, winner: 'spies', reason: 'spies-outnumber' }
  return next
}

export const POINTS = { agentWin: 1, spyWin: 2 } as const

/** Award points to the winning side. Returns players unchanged if the round is unfinished. */
export function applyScores(players: Player[], round: Round): Player[] {
  if (!round.winner) return players
  return players.map((p) => {
    const spy = isSpy(round, p.id)
    if (round.winner === 'spies' && spy) return { ...p, score: p.score + POINTS.spyWin }
    if (round.winner === 'agents' && !spy) return { ...p, score: p.score + POINTS.agentWin }
    return p
  })
}
