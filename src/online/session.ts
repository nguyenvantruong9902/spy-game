import { normalizeRoomCode } from '../game/rooms'

const PLAYER_KEY = 'spy-game:player-id'
const SESSION_KEY = 'spy-game:online'
const NAME_KEY = 'spy-game:name'

/** This phone's player id: random, kept so reloading or reconnecting rejoins as the same player. */
export function playerId(): string {
  let id = localStorage.getItem(PLAYER_KEY)
  if (!id) {
    const bytes = crypto.getRandomValues(new Uint8Array(16))
    id = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
    localStorage.setItem(PLAYER_KEY, id)
  }
  return id
}

export interface Session {
  code: string
  name: string
  /** Create the room if it doesn't exist yet (only for the phone that made it). */
  create: boolean
  /** When creating: this phone's played-words list code, which the room then deals around. */
  words?: string
}

export function loadSession(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as Session | null
    const code = normalizeRoomCode(s?.code)
    return s && code && typeof s.name === 'string' ? { code, name: s.name, create: false } : null
  } catch {
    return null
  }
}

export function saveSession(s: Session | null) {
  if (s) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    localStorage.setItem(NAME_KEY, s.name)
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

/** The name used last time, to fill in the join form. */
export function lastName(): string {
  return localStorage.getItem(NAME_KEY) ?? ''
}

/** Room code from a shared link like /?room=K7QD2M; the address bar is tidied afterwards. */
export function takeLinkedRoom(): string | null {
  const code = normalizeRoomCode(new URLSearchParams(location.search).get('room'))
  if (location.search.includes('room=')) history.replaceState(null, '', location.pathname)
  return code
}
