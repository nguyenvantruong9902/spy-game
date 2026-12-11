import type { RevealShow } from './reveal'

export type Phase ='setup' | 'reveal' | 'discuss' | 'vote' | 'out' | 'results'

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
  /**
   * One-phone voting: 'secret' passes the phone so each player votes alone;
   * 'quick' counts raised hands on one screen.
   */
  voteMode: VoteMode
}

export type VoteMode = 'secret' | 'quick'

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
  | 'spies-caught' // every spy was voted out
  | 'spies-outnumber' // agents left are no more than spies left

/** One vote's result: the player removed and how many votes they got. */
/** One player's vote in an online count. */
export interface Ballot {
  voter: string
  target: string
}

export interface Elimination {
  id: string
  votes: number
  /** Votes each player got in the count that removed them (one-phone game, for the reveal show). */
  tally?: Record<string, number>
  /** When that count happened (one-phone game: the reveal show starts then). */
  at?: number
  /** Removed by the host for being offline (online play), not voted out. */
  left?: boolean
}

export interface Round {
  /** Pack the secret word was drawn from. */
  packId: string
  /** WordItem id the agents get. */
  word: string
  /** WordItem id the spies get: a different word from the same near-meaning group. */
  spyWord: string
  spyIds: string[]
  /** Player ids in the order they describe their word; reshuffled each round. */
  speakOrder: string[]
  revealIndex: number
  /** Timestamp (ms) when discussion ends while running; null when paused or not started. */
  endsAt: number | null
  /** Remaining ms while paused. */
  remainingMs: number
  /** No time limit: the timer never runs and players vote when ready. */
  untimed?: boolean
  /** Players voted out so far, in order. They no longer speak or vote. */
  eliminations: Elimination[]
  winner: Winner | null
  reason: EndReason | null
  /** Secret vote in progress: each voter's pick so far (voter id → target id). */
  votes?: Record<string, string>
  /** Every counted secret vote this round, ties included, in order (shown at the end). */
  ballots?: Ballot[][]
  /** Spy history before this round was dealt, so dealing new words can undo this round's spy pick. */
  spyHistoryBefore?: SpyHistory
  /** The latest count, played as a show from `at` (after a tie the round stays in the vote). */
  reveal?: (RevealShow & { at: number }) | null
}

export interface GameState {
  phase: Phase
  players: Player[]
  settings: Settings
  round: Round | null
  /** Words already dealt in this room (agents' and spy's), as wordKey(packId, wordId). Skipped until all are used. */
  usedWords: string[]
  /** Who has been spy, so the next round rarely repeats a spy and turns even out (missing in older saves). */
  spyHistory?: SpyHistory
}

/** Who was spy last round, and how many rounds each player has been spy. */
export interface SpyHistory {
  last: string[]
  counts: Record<string, number>
}

/** Returns a float in [0, 1). Injected so the engine stays deterministic in tests. */
export type Rng = () => number
