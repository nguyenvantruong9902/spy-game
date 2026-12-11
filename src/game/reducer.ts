import { PACKS } from '../data/packs'
import {
  alivePlayers,
  applyScores,
  availableWords,
  canDealNewWords,
  canStart,
  createPlayer,
  eliminate,
  initialState,
  MAX_PLAYERS,
  pauseTimer,
  recordSpies,
  reshuffleOrder,
  startRound,
  startTimer,
  topVoted,
  totalVotes,
  wordKey,
} from './engine'
import { ballotsFromTally, seededShuffle } from './reveal'
import type { Ballot, GameState, Player, Rng, Round, Settings, SpyHistory } from './types'

export type Action =
  | { type: 'addPlayer'; name: string; id?: string }
  | { type: 'removePlayer'; id: string }
  | { type: 'updateSettings'; settings: Partial<Settings> }
  | { type: 'resetScores' }
  | { type: 'startRound'; rng?: Rng }
  /** Someone already knows the words: cancel the round before any vote and deal new ones. */
  | { type: 'newWords'; rng?: Rng }
  | { type: 'resetUsedWords' }
  | { type: 'syncUsedWords'; room: string; file: string[]; lastSynced: string[] | null }
  | { type: 'setRoom'; code: string }
  | { type: 'nextReveal' }
  | { type: 'shuffleOrder'; rng?: Rng }
  | { type: 'startTimer'; now: number }
  | { type: 'pauseTimer'; now: number }
  | { type: 'goToVote'; now: number }
  | { type: 'backToDiscussion' }
  /** Players still in vote; the single most-voted one is out. Ignored until everyone has voted, or on a tie. */
  | { type: 'vote'; votes: Record<string, number>; /** When counted (starts the reveal show). */ now?: number }
  /**
   * Secret vote: the next voter (in speaking order) picks someone else still in. Once
   * everyone has voted it's counted: a single leader is out, a tie means voting again.
   */
  | { type: 'castVote'; voter: string; target: string; now: number }
  /** Secret vote: throw away this vote's ballots and start again from the first voter. */
  | { type: 'restartVotes' }
  /** After someone is voted out (and nobody has won yet): discuss again with the players left. */
  | { type: 'continueRound' }
  | { type: 'backToSetup' }

export function reducer(state: GameState, action: Action): GameState {
  const { round } = state
  switch (action.type) {
    case 'addPlayer': {
      const name = action.name.trim()
      if (!name || state.players.length >= MAX_PLAYERS) return state
      if (state.players.some((p) => p.name.toLowerCase() === name.toLowerCase())) return state
      return { ...state, players: [...state.players, createPlayer(name, action.id)] }
    }
    case 'removePlayer':
      return { ...state, players: state.players.filter((p) => p.id !== action.id) }
    case 'updateSettings':
      return { ...state, settings: { ...state.settings, ...action.settings } }
    case 'resetScores':
      // A new game night: spy turns start even again (last round's spy is still remembered).
      return {
        ...state,
        players: state.players.map((p) => ({ ...p, score: 0 })),
        spyHistory: state.spyHistory && { last: state.spyHistory.last, counts: {} },
      }
    case 'startRound':
      return deal(state, state.spyHistory, action.rng)
    case 'newWords':
      // Cancel the round (no points) and deal again: its words stay played, its spy pick is undone.
      if (!canDealNewWords(state.phase, round)) return state
      return deal(state, round.spyHistoryBefore, action.rng)
    case 'resetUsedWords':
      return { ...state, usedWords: [] }
    case 'syncUsedWords': {
      // A reply for a room we've since left.
      if (action.room !== state.settings.roomCode) return state
      // The room's list is the shared truth; keep only words played here since the last sync
      // (all local words on the first sync, e.g. ones carried over from older browser saves).
      const synced = new Set(action.lastSynced ?? [])
      const unsynced = state.usedWords.filter((k) => !synced.has(k))
      const next = [...new Set([...action.file, ...unsynced])]
      const same = next.length === state.usedWords.length && next.every((k, i) => k === state.usedWords[i])
      return same ? state : { ...state, usedWords: next }
    }
    case 'setRoom':
      if (action.code === state.settings.roomCode) return state
      // The new room's list is loaded by useGame.
      return { ...state, settings: { ...state.settings, roomCode: action.code }, usedWords: [] }
    case 'nextReveal': {
      if (state.phase !== 'reveal' || !round) return state
      const revealIndex = round.revealIndex + 1
      if (revealIndex >= state.players.length) {
        return { ...state, phase: 'discuss', round: { ...round, revealIndex } }
      }
      return { ...state, round: { ...round, revealIndex } }
    }
    case 'shuffleOrder':
      if (state.phase !== 'discuss' || !round) return state
      return { ...state, round: reshuffleOrder(round, action.rng) }
    case 'startTimer':
      if (state.phase !== 'discuss' || !round) return state
      return { ...state, round: startTimer(round, action.now) }
    case 'pauseTimer':
      if (state.phase !== 'discuss' || !round) return state
      return { ...state, round: pauseTimer(round, action.now) }
    case 'goToVote':
      if (state.phase !== 'discuss' || !round) return state
      return { ...state, phase: 'vote', round: { ...pauseTimer(round, action.now), votes: {}, reveal: null } }
    case 'backToDiscussion':
      if (state.phase !== 'vote' || !round) return state
      return { ...state, phase: 'discuss', round: { ...round, votes: {}, reveal: null } }
    case 'castVote': {
      if (state.phase !== 'vote' || !round) return state
      const alive = alivePlayers(state.players, round)
      const votes = round.votes ?? {}
      if (action.voter !== nextVoter(state.players, round)?.id) return state
      if (action.target === action.voter || !alive.some((p) => p.id === action.target)) return state
      const cast = { ...votes, [action.voter]: action.target }
      if (alive.some((p) => !(p.id in cast))) return { ...state, round: { ...round, votes: cast } }
      return count(state, round, alive, cast, action.now)
    }
    case 'restartVotes':
      if (state.phase !== 'vote' || !round) return state
      return { ...state, round: { ...round, votes: {} } }
    case 'vote': {
      if (state.phase !== 'vote' || !round) return state
      const alive = alivePlayers(state.players, round)
      const ids = new Set(alive.map((p) => p.id))
      const valid = Object.entries(action.votes).every(
        ([id, n]) => ids.has(id) && Number.isInteger(n) && n >= 0,
      )
      const leaders = topVoted(action.votes)
      // Only once every player still in has voted, and only with a single leader.
      if (!valid || totalVotes(action.votes) !== alive.length || leaders.length !== 1) return state
      const counted = eliminate(state.players, round, leaders[0], action.votes[leaders[0]])
      // Keep the count, so the result can be revealed as a show (and for the awards).
      const eliminations = counted.eliminations.map((e, i, all) =>
        i === all.length - 1 && action.now !== undefined ? { ...e, tally: { ...action.votes }, at: action.now } : e,
      )
      const shown = action.now === undefined ? null : { ballots: ballotsFromTally(action.votes, action.now), outId: leaders[0], tie: null, at: action.now }
      const next = { ...counted, eliminations, reveal: shown }
      if (next.winner) {
        return { ...state, phase: 'results', round: next, players: applyScores(state.players, next) }
      }
      return { ...state, phase: 'out', round: next }
    }
    case 'continueRound': {
      if (state.phase !== 'out' || !round) return state
      // Each discussion after a vote gets the full time again.
      const fresh = { ...round, endsAt: null, remainingMs: state.settings.minutes * 60_000, reveal: null }
      return { ...state, phase: 'discuss', round: fresh }
    }
    case 'backToSetup':
      return { ...state, phase: 'setup', round: null }
  }
}

/** Deals a new round with words not played yet, picking spies from `spyHistory`. */
function deal(state: GameState, spyHistory: SpyHistory | undefined, rng?: Rng): GameState {
  if (!canStart(state.players)) return state
  // Skip words already played; once (nearly) everything is used, start a fresh cycle.
  let used = new Set(state.usedWords)
  if (availableWords(PACKS, used).length === 0) used = new Set()
  const next = startRound(state.players, state.settings, PACKS, rng, used, spyHistory)
  return {
    ...state,
    phase: 'reveal',
    round: { ...next, spyHistoryBefore: spyHistory },
    spyHistory: recordSpies(spyHistory, next.spyIds, state.players.map((p) => p.id)),
    usedWords: [...used, wordKey(next.packId, next.word), wordKey(next.packId, next.spyWord)],
  }
}

/** Secret vote: who votes next (players still in, in speaking order), or null once all have. */
export function nextVoter(players: readonly Player[], round: Round): Player | null {
  const alive = new Map(alivePlayers(players, round).map((p) => [p.id, p]))
  const votes = round.votes ?? {}
  const id = round.speakOrder.find((id) => alive.has(id) && !(id in votes))
  return id === undefined ? null : alive.get(id)!
}

/** Counts a finished secret vote and starts its reveal show. */
function count(state: GameState, round: Round, alive: Player[], cast: Record<string, string>, now: number): GameState {
  const ballots: Ballot[] = alive.map((p) => ({ voter: p.id, target: cast[p.id] }))
  const tally: Record<string, number> = {}
  for (const b of ballots) tally[b.target] = (tally[b.target] ?? 0) + 1
  const leaders = topVoted(tally)
  // Shown without voters, in a mixed order so nobody can tell whose ballot is whose.
  const shown = seededShuffle(
    ballots.map((b) => b.target),
    now,
  )
  const history = [...(round.ballots ?? []), ballots]
  if (leaders.length > 1) {
    const reveal = { ballots: shown, outId: null, tie: leaders, at: now }
    return { ...state, round: { ...round, votes: {}, ballots: history, reveal } }
  }
  const out = leaders[0]
  const counted = eliminate(state.players, round, out, tally[out])
  const eliminations = counted.eliminations.map((e, i, all) => (i === all.length - 1 ? { ...e, tally, at: now } : e))
  const reveal = { ballots: shown, outId: out, tie: null, at: now }
  const next: Round = { ...counted, eliminations, votes: {}, ballots: history, reveal }
  if (next.winner) return { ...state, phase: 'results', round: next, players: applyScores(state.players, next) }
  return { ...state, phase: 'out', round: next }
}

export { initialState }
