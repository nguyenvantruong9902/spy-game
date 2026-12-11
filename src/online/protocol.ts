/**
 * Online play: every phone connects to its room's server over a WebSocket.
 * The server keeps the one true game and sends each player a personal View
 * (their own word only — never who the spies are until the round ends).
 */
import type { RevealShow } from '../game/reveal'
import type { Ballot, EndReason, Winner } from '../game/types'

export type OnlinePhase = 'lobby' | 'reveal' | 'discuss' | 'vote' | 'out' | 'results'

/** Messages a phone sends. Host-only ones are marked. */
export type ClientMsg =
  // words: when creating, this phone's played-words list code, so the room skips words it played before.
  | { type: 'join'; name: string; create: boolean; words?: string }
  | { type: 'settings'; spyCount?: number; minutes?: number } // host, lobby
  | { type: 'kick'; id: string } // host, lobby
  | { type: 'removeOffline'; id: string } // host, during a round: take an offline player out of it
  | { type: 'addBot' } // host, lobby, only when the server runs with TEST_MODE=true
  | { type: 'start' } // host: lobby or results → new round
  | { type: 'newWords' } // host, before any vote: cancel the round and deal new words (someone knew them)
  | { type: 'seen' } // I've seen my word
  | { type: 'startDiscuss' } // host: stop waiting for everyone to see their word
  | { type: 'spoke'; id: string } // toggle "has described" for a player
  | { type: 'shuffle' } // host
  | { type: 'timer'; run: boolean } // host
  | { type: 'toVote' } // host
  | { type: 'backToDiscuss' } // host
  | { type: 'vote'; target: string | null } // my vote (null takes it back); counted once everyone still in has voted
  | { type: 'continue' } // host: after someone is voted out
  | { type: 'toLobby' } // host
  | { type: 'claimHost' } // anyone, when the host is offline
  | { type: 'leave' }
  | VoiceMsg

/**
 * Voice chat: phones send audio straight to each other (WebRTC). The room only relays the
 * handshake between two phones and lists who is in voice; it never sees the audio.
 */
export type VoiceMsg =
  | { type: 'voice'; on: boolean; muted: boolean } // join / leave voice, mute my mic
  | { type: 'signal'; to: string; signal: Signal } // handshake data for one other phone
  | { type: 'iceServers' } // ask for connection servers (STUN, and the TURN relay if set up)

/** WebRTC handshake data passed between two phones. */
export type Signal =
  | { description: { type: 'offer' | 'answer'; sdp: string } }
  | { candidate: { candidate: string; sdpMid: string | null; sdpMLineIndex: number | null } }

export interface IceServer {
  urls: string | string[]
  username?: string
  credential?: string
}

export type ErrorCode = 'not-found' | 'full' | 'name-taken' | 'bad-name' | 'not-allowed' | 'bad-request'

export type ServerMsg =
  | { type: 'state'; view: View; serverNow: number }
  | { type: 'error'; code: ErrorCode }
  | { type: 'signal'; from: string; signal: Signal }
  | { type: 'iceServers'; iceServers: IceServer[] }

export interface ViewPlayer {
  id: string
  name: string
  score: number
  online: boolean
  /** Dealt into the current round (late joiners wait for the next one). */
  inRound: boolean
  /** Voted out this round. */
  out: boolean
}

export interface ViewRound {
  packId: string
  /** This phone's word (WordItem id); null when not playing this round. */
  myWord: string | null
  spyCount: number
  /** Players who have seen their word (reveal phase). */
  seen: string[]
  speakOrder: string[]
  /** Players who already described their word in this discussion. */
  spoken: string[]
  timer: { endsAt: number | null; remainingMs: number; untimed: boolean }
  /** Who has voted (not for whom). */
  voted: string[]
  myVote: string | null
  /** Players tied on the last count; everyone votes again. */
  tie: string[] | null
  /** The last count, played as a show from `at` (server time). */
  reveal: (RevealShow & { at: number }) | null
  /** Every count's ballots (who voted for whom), only once the round is over. */
  ballots: Ballot[][] | null
  /** Voted out so far, with their roles revealed. */
  eliminations: { id: string; votes: number; spy: boolean; left?: boolean }[]
  spiesLeft: number
  /** Filled in once the round is over. */
  result: { winner: Winner; reason: EndReason; word: string; spyWord: string; spyIds: string[] } | null
}

export interface View {
  code: string
  you: string
  hostId: string | null
  phase: OnlinePhase
  players: ViewPlayer[]
  settings: { spyCount: number; minutes: number }
  round: ViewRound | null
  /** The server runs with TEST_MODE=true: the host may add bot players. */
  testMode: boolean
  /** Players in voice chat right now. */
  voice: { id: string; muted: boolean }[]
}

/** Voted-out players may listen to voice chat but not talk until the round is over. */
export function canTalk(view: View, id: string): boolean {
  const p = view.players.find((x) => x.id === id)
  const midRound = view.phase !== 'lobby' && view.phase !== 'results'
  return !(midRound && p?.inRound && p.out)
}

/** Player ids are random UUIDs kept on each phone. */
export const PLAYER_ID = /^[A-Za-z0-9-]{8,64}$/
export const MAX_NAME_LENGTH = 20

/** Bot players (test mode) have ids starting with this; real phones may not use it. */
export const BOT_PREFIX = 'bot-'
export const isBot = (id: string) => id.startsWith(BOT_PREFIX)
