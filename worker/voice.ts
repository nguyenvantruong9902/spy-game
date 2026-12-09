/**
 * Voice chat helpers for the room (room.ts): checking voice messages, and getting the
 * servers phones need to connect to each other. The audio itself goes phone to phone.
 */
import type { IceServer, Signal, VoiceMsg } from '../src/online/protocol'

/** Free public STUN: enough when phones can reach each other directly (same Wi-Fi, most home networks). */
export const STUN_ONLY: IceServer[] = [{ urls: 'stun:stun.cloudflare.com:3478' }]

/** How long relay passwords last (Cloudflare allows up to 48 hours). */
export const TURN_TTL_SECONDS = 24 * 60 * 60

export interface TurnEnv {
  /** Cloudflare Realtime TURN key id and its API token (secrets; see README). */
  TURN_KEY_ID?: string
  TURN_KEY_API_TOKEN?: string
}

const MAX_SDP = 20_000
const MAX_CANDIDATE = 2_000

const isStr = (v: unknown, max: number): v is string => typeof v === 'string' && v.length <= max

function parseSignal(raw: unknown): Signal | null {
  if (!raw || typeof raw !== 'object') return null
  const s = raw as Record<string, unknown>
  const d = s.description as Record<string, unknown> | undefined
  if (d && typeof d === 'object') {
    if ((d.type !== 'offer' && d.type !== 'answer') || !isStr(d.sdp, MAX_SDP)) return null
    return { description: { type: d.type, sdp: d.sdp } }
  }
  const c = s.candidate as Record<string, unknown> | undefined
  if (c && typeof c === 'object') {
    if (!isStr(c.candidate, MAX_CANDIDATE)) return null
    const sdpMid = c.sdpMid === null || c.sdpMid === undefined ? null : isStr(c.sdpMid, 64) ? c.sdpMid : undefined
    const index = c.sdpMLineIndex
    const sdpMLineIndex = index === null || index === undefined ? null : Number.isInteger(index) ? (index as number) : undefined
    if (sdpMid === undefined || sdpMLineIndex === undefined) return null
    return { candidate: { candidate: c.candidate, sdpMid, sdpMLineIndex } }
  }
  return null
}

/** A voice message with a valid shape, or null (then it may be a game message). */
export function parseVoiceMsg(raw: unknown): VoiceMsg | null {
  if (!raw || typeof raw !== 'object') return null
  const m = raw as Record<string, unknown>
  switch (m.type) {
    case 'voice':
      return typeof m.on === 'boolean' && typeof m.muted === 'boolean' ? { type: 'voice', on: m.on, muted: m.muted } : null
    case 'signal': {
      const signal = parseSignal(m.signal)
      return isStr(m.to, 64) && signal ? { type: 'signal', to: m.to, signal } : null
    }
    case 'iceServers':
      return { type: 'iceServers' }
    default:
      return null
  }
}

export const isVoiceType = (type: unknown) => type === 'voice' || type === 'signal' || type === 'iceServers'

/**
 * STUN plus Cloudflare's TURN relay (for phones on mobile data that can't connect directly),
 * or STUN alone when no TURN key is set up or the request fails.
 */
export async function fetchIceServers(env: TurnEnv, fetchFn: typeof fetch = fetch): Promise<IceServer[]> {
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return STUN_ONLY
  try {
    const res = await fetchFn(
      `https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ttl: TURN_TTL_SECONDS }),
      },
    )
    if (!res.ok) return STUN_ONLY
    const body = (await res.json()) as { iceServers?: IceServer[] }
    const servers = (body.iceServers ?? [])
      .map((s) => ({ ...s, urls: withoutPort53(s.urls) }))
      .filter((s) => s.urls.length > 0)
    return servers.length > 0 ? servers : STUN_ONLY
  } catch {
    return STUN_ONLY
  }
}

/** Browsers block port 53, so those addresses only slow connecting down (Cloudflare's advice). */
function withoutPort53(urls: string | string[]): string[] {
  return (Array.isArray(urls) ? urls : [urls]).filter((u) => !/:53(\?|$)/.test(u))
}
