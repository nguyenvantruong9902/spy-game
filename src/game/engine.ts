import type { GameState, Player, Rng, Round, Settings, WordItem, WordPack } from './types'

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 12

export const DEFAULT_SETTINGS: Settings = {
  lang: 'vi',
  spyCount: 1,
  minutes: 0, // UNLIMITED_MINUTES: no time limit by default
  roomCode: '', // assigned on first load (see useGame)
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
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

export function createPlayer(name: string, id: string = newId()): Player {
  return { id, name: name.trim(), score: 0 }
}

export function canStart(players: Player[]): boolean {
  return players.length >= MIN_PLAYERS && players.length <= MAX_PLAYERS
}

/** How many words a caught spy picks from when guessing the agents' word. */
export const CANDIDATE_COUNT = 12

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
): Round {
  if (!canStart(players)) {
    throw new Error(`Need ${MIN_PLAYERS}-${MAX_PLAYERS} players`)
  }
  const { pack, word } = pickWord(packs, rng, used)
  const groupMates = pack.words.filter((w) => w.group === word.group && w.id !== word.id)
  const freeMates = groupMates.filter((w) => !used.has(wordKey(pack.id, w.id)))
  const spyWord = freeMates[Math.floor(rng() * freeMates.length)]

  // Guess options: the agents' word, its remaining near-meaning siblings (the tricky ones),
  // then random words from the same pack. Never the spy's own word — they know it's not that.
  const siblings = shuffle(
    groupMates.filter((w) => w.id !== spyWord.id),
    rng,
  )
  const others = shuffle(
    pack.words.filter((w) => w.group !== word.group),
    rng,
  )
  const decoys = [...siblings, ...others].slice(0, CANDIDATE_COUNT - 1)

  const spyCount = Math.min(Math.max(1, settings.spyCount), maxSpies(players.length))
  const spyIds = shuffle(players, rng)
    .slice(0, spyCount)
    .map((p) => p.id)

  return {
    packId: pack.id,
    word: word.id,
    spyWord: spyWord.id,
    candidates: shuffle([word, ...decoys], rng).map((w) => w.id),
    spyIds,
    firstAskerId: players[Math.floor(rng() * players.length)].id,
    revealIndex: 0,
    endsAt: null,
    remainingMs: settings.minutes * 60_000,
    untimed: settings.minutes === UNLIMITED_MINUTES,
    accusedId: null,
    spyGuess: null,
    winner: null,
    reason: null,
  }
}

export function isSpy(round: Round, playerId: string): boolean {
  return round.spyIds.includes(playerId)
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

/**
 * The table accuses one player. Accusing an agent ends the round for the spies;
 * accusing a spy hands that spy a last-chance guess.
 */
export function accuse(round: Round, accusedId: string): Round {
  const stopped = { ...round, endsAt: null, accusedId }
  if (isSpy(round, accusedId)) return stopped
  return { ...stopped, winner: 'spies', reason: 'wrong-accusation' }
}

/** `guess` is a WordItem id. */
export function guessWord(round: Round, guess: string): Round {
  const correct = guess === round.word
  return {
    ...round,
    spyGuess: guess,
    winner: correct ? 'spies' : 'agents',
    reason: correct ? 'spy-guessed' : 'spy-missed',
  }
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
