import { PACKS } from '../data/packs'
import {
  alivePlayers,
  applyScores,
  availableWords,
  canStart,
  createPlayer,
  eliminate,
  initialState,
  MAX_PLAYERS,
  pauseTimer,
  reshuffleOrder,
  startRound,
  startTimer,
  topVoted,
  totalVotes,
  wordKey,
} from './engine'
import type { GameState, Rng, Settings } from './types'

export type Action =
  | { type: 'addPlayer'; name: string; id?: string }
  | { type: 'removePlayer'; id: string }
  | { type: 'updateSettings'; settings: Partial<Settings> }
  | { type: 'resetScores' }
  | { type: 'startRound'; rng?: Rng }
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
  | { type: 'vote'; votes: Record<string, number> }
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
      return { ...state, players: state.players.map((p) => ({ ...p, score: 0 })) }
    case 'startRound': {
      if (!canStart(state.players)) return state
      // Skip words already played; once (nearly) everything is used, start a fresh cycle.
      let used = new Set(state.usedWords)
      if (availableWords(PACKS, used).length === 0) used = new Set()
      const next = startRound(state.players, state.settings, PACKS, action.rng, used)
      return {
        ...state,
        phase: 'reveal',
        round: next,
        usedWords: [...used, wordKey(next.packId, next.word), wordKey(next.packId, next.spyWord)],
      }
    }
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
      return { ...state, phase: 'vote', round: pauseTimer(round, action.now) }
    case 'backToDiscussion':
      if (state.phase !== 'vote') return state
      return { ...state, phase: 'discuss' }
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
      const next = eliminate(state.players, round, leaders[0], action.votes[leaders[0]])
      if (next.winner) {
        return { ...state, phase: 'results', round: next, players: applyScores(state.players, next) }
      }
      return { ...state, phase: 'out', round: next }
    }
    case 'continueRound': {
      if (state.phase !== 'out' || !round) return state
      // Each discussion after a vote gets the full time again.
      const fresh = { ...round, endsAt: null, remainingMs: state.settings.minutes * 60_000 }
      return { ...state, phase: 'discuss', round: fresh }
    }
    case 'backToSetup':
      return { ...state, phase: 'setup', round: null }
  }
}

export { initialState }
