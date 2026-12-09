export type Phase = 'setup' | 'reveal' | 'discuss' | 'vote' | 'guess' | 'results'

export interface Player {
  id: string
  name: string
  score: number
}

export type Lang = 'vi' | 'en'

/** A piece of text in every supported language. */
export type Text = Record<Lang, string>

export interface Settings {
  lang: Lang
  spyCount: number
  /** Discussion length; UNLIMITED_MINUTES (0) means no time limit. */
  minutes: number
  /** Room whose played-words list this device uses (shared online). Set on first load. */
  roomCode: string
}

export interface WordItem {
  /** Stable id, so a round survives a language switch. */
  id: string
  /** Index of its group of near-meaning words within the pack. */
  group: number
  name: Text
}

/** A themed group of words, one file per pack in src/data/packs. Not shown to players. */
export interface WordPack {
  id: string
  words: WordItem[]
}

/** A theme (places, food…) made of several packs. Shown only as totals, never chosen. */
export interface PackType {
  id: string
  emoji: string
  name: Text
  packs: WordPack[]
}

export type Winner = 'agents' | 'spies'

export type EndReason =
  | 'wrong-accusation' // agents voted out an innocent agent
  | 'spy-guessed' // caught spy guessed the word correctly
  | 'spy-missed' // caught spy guessed wrong

export interface Round {
  /** Pack the secret word was drawn from. */
  packId: string
  /** WordItem id the agents get. */
  word: string
  /** WordItem id the spies get: a different word from the same near-meaning group. */
  spyWord: string
  /** WordItem ids a caught spy chooses from (agents' word + decoys, never the spy's own word). */
  candidates: string[]
  spyIds: string[]
  firstAskerId: string
  revealIndex: number
  /** Timestamp (ms) when discussion ends while running; null when paused or not started. */
  endsAt: number | null
  /** Remaining ms while paused. */
  remainingMs: number
  /** No time limit: the timer never runs and players vote when ready. */
  untimed?: boolean
  accusedId: string | null
  /** WordItem id the caught spy guessed. */
  spyGuess: string | null
  winner: Winner | null
  reason: EndReason | null
}

export interface GameState {
  phase: Phase
  players: Player[]
  settings: Settings
  round: Round | null
  /** Words already dealt in this room (agents' and spy's), as wordKey(packId, wordId). Skipped until all are used. */
  usedWords: string[]
}

/** Returns a float in [0, 1). Injected so the engine stays deterministic in tests. */
export type Rng = () => number
