import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { getPack } from '../data/packs'
import { shuffle, UNLIMITED_MINUTES } from './engine'
import { initialState, reducer } from './reducer'
import { diffUsedWords, readRoomWords, writeRoomWords } from './roomApi'
import { newRoomCode, normalizeRoomCode } from './rooms'
import type { GameState } from './types'

const STORAGE_KEY = 'spy-game:v2'

/**
 * Bumped when saved data needs a one-time fix on load.
 * 3: discussion time became unlimited by default.
 */
const SAVE_VERSION = 3

type Saved = Partial<GameState> & { saveVersion?: number }

/**
 * Players, scores, settings (incl. room code) and the current round live in the browser.
 * Played words live online, per room (see worker/).
 */
function load(): GameState {
  let state = initialState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      // `usedWords` holds words played here that hadn't reached the room's online list yet
      // (e.g. played offline, then the app was closed); the first sync adds them to the room.
      const { saveVersion = 0, ...saved } = JSON.parse(raw) as Saved
      // A round saved by an older version (or from a pack that no longer exists) can't be resumed;
      // keep players and scores.
      const staleRound =
        saved.round && (!('eliminations' in saved.round) || !getPack(saved.round.packId))
      const settings = { ...initialState.settings, ...saved.settings }
      if (saveVersion < 3) settings.minutes = UNLIMITED_MINUTES
      state = {
        ...initialState,
        ...saved,
        settings,
        ...(staleRound && { phase: 'setup', round: null }),
      }
      // Rounds saved before the speaking order existed get a random one.
      if (state.round && !Array.isArray(state.round.speakOrder)) {
        state = { ...state, round: { ...state.round, speakOrder: shuffle(state.players.map((p) => p.id)) } }
      }
    }
  } catch {
    state = initialState
  }
  // This phone's own played-words list online (?room= links are for online rooms now).
  const roomCode = normalizeRoomCode(state.settings.roomCode) ?? newRoomCode()
  return { ...state, settings: { ...state.settings, roomCode } }
}

/**
 * Played words live online per room; the browser keeps only those not confirmed online yet
 * (`pending`), so words played while the server is unreachable aren't lost if the app closes.
 */
function saveToBrowser(state: GameState, pending: readonly string[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...state, usedWords: pending, saveVersion: SAVE_VERSION }),
  )
}

/** loading: reading the room's list · saved: online list is up to date · offline: server unreachable */
export type SyncStatus = 'loading' | 'saved' | 'offline'

/** Game state, with played words shared online through the room code. */
export function useGame() {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('loading')
  const room = state.settings.roomCode
  /** Room currently shown, so late replies for a previous room are ignored. */
  const currentRoom = useRef(room)
  /** What the room's online list is known to contain; null until read. */
  const synced = useRef<{ room: string; keys: string[] } | null>(null)
  const latest = useRef(state)

  const save = useCallback(() => {
    const s = latest.current
    const known = synced.current?.room === s.settings.roomCode ? new Set(synced.current.keys) : null
    saveToBrowser(s, known ? s.usedWords.filter((k) => !known.has(k)) : s.usedWords)
  }, [])

  useEffect(() => {
    latest.current = state
    save()
  }, [state, save])

  useEffect(() => {
    currentRoom.current = room
  }, [room])

  // Apply the room's list, keeping words played here that haven't reached it yet.
  const applyRoomWords = useCallback((forRoom: string, keys: string[]) => {
    if (forRoom !== currentRoom.current) return
    const lastSynced = synced.current?.room === forRoom ? synced.current.keys : null
    dispatch({ type: 'syncUsedWords', room: forRoom, file: keys, lastSynced })
    synced.current = { room: forRoom, keys }
    setSyncStatus('saved')
    save()
  }, [save])
  const unreachable = useCallback(() => setSyncStatus('offline'), [])

  // On start, on the setup screen, after switching rooms, and when the app comes back
  // into focus: pick up words other devices in the room have played.
  useEffect(() => {
    if (state.phase === 'setup') readRoomWords(room).then((keys) => applyRoomWords(room, keys), unreachable)
  }, [state.phase, room, applyRoomWords, unreachable])
  useEffect(() => {
    const onFocus = () => {
      const r = currentRoom.current
      readRoomWords(r).then((keys) => applyRoomWords(r, keys), unreachable)
    }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [applyRoomWords, unreachable])

  // Send changes: new words are added, a reset or new cycle replaces the room's list.
  useEffect(() => {
    const known = synced.current
    if (!known || known.room !== room) return
    const after = state.usedWords
    const change = diffUsedWords(known.keys, after)
    if (change.kind === 'none') return
    writeRoomWords(room, change).then(() => {
      if (synced.current?.room === room) synced.current = { room, keys: [...after] }
      setSyncStatus('saved')
      save() // nothing pending any more
    }, unreachable)
  }, [state.usedWords, room, syncStatus, unreachable, save])

  return [state, dispatch, syncStatus] as const
}
