import { PACKS } from '../data/packs'
import {
  accuse,
  applyScores,
  availableWords,
  canStart,
  createPlayer,
  guessWord,
  initialState,
  MAX_PLAYERS,
  pauseTimer,
  startRound,
  startTimer,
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
  | { type: 'startTimer'; now: number }
  | { type: 'pauseTimer'; now: number }
  | { type: 'goToVote'; now: number }
  | { type: 'backToDiscussion' }
  | { type: 'accuse'; playerId: string }
  | { type: 'guess'; word: string }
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
    case 'accuse': {
      if (state.phase !== 'vote' || !round) return state
      const next = accuse(round, action.playerId)
      if (next.winner) {
        return { ...state, phase: 'results', round: next, players: applyScores(state.players, next) }
      }
      return { ...state, phase: 'guess', round: next }
    }
    case 'guess': {
      if (state.phase !== 'guess' || !round) return state
      const next = guessWord(round, action.word)
      return { ...state, phase: 'results', round: next, players: applyScores(state.players, next) }
    }
    case 'backToSetup':
      return { ...state, phase: 'setup', round: null }
  }
}

export { initialState }
