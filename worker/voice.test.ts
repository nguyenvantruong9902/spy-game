import { describe, expect, it, vi } from 'vitest'
import { fetchIceServers, parseVoiceMsg, STUN_ONLY } from './voice'

describe('voice messages', () => {
  it('accepts joining, muting, and handshake data', () => {
    expect(parseVoiceMsg({ type: 'voice', on: true, muted: false })).toEqual({ type: 'voice', on: true, muted: false })
    expect(parseVoiceMsg({ type: 'iceServers' })).toEqual({ type: 'iceServers' })
    const offer = { type: 'signal', to: 'player-2', signal: { description: { type: 'offer', sdp: 'v=0…' } } }
    expect(parseVoiceMsg(offer)).toEqual(offer)
    const candidate = { candidate: { candidate: 'candidate:1 1 udp 1 1.2.3.4 5 typ host', sdpMid: '0', sdpMLineIndex: 0 } }
    expect(parseVoiceMsg({ type: 'signal', to: 'player-2', signal: candidate })).toEqual({
      type: 'signal',
      to: 'player-2',
      signal: candidate,
    })
  })

  it('drops anything malformed or oversized', () => {
    expect(parseVoiceMsg({ type: 'voice', on: 'yes', muted: false })).toBeNull()
    expect(parseVoiceMsg({ type: 'signal', to: 'p', signal: { description: { type: 'pranswer', sdp: '' } } })).toBeNull()
    expect(parseVoiceMsg({ type: 'signal', to: 'p', signal: { description: { type: 'offer', sdp: 'x'.repeat(30_000) } } })).toBeNull()
    expect(parseVoiceMsg({ type: 'signal', to: 'p', signal: { candidate: { candidate: 1 } } })).toBeNull()
    expect(parseVoiceMsg({ type: 'signal', signal: { description: { type: 'offer', sdp: '' } } })).toBeNull()
    expect(parseVoiceMsg({ type: 'start' })).toBeNull()
  })
})

describe('connection servers', () => {
  it('uses free STUN when no TURN key is set up', async () => {
    const fetchFn = vi.fn()
    expect(await fetchIceServers({}, fetchFn)).toBe(STUN_ONLY)
    expect(fetchFn).not.toHaveBeenCalled()
  })

  it('asks Cloudflare for relay passwords and drops port 53 addresses', async () => {
    const fetchFn = vi.fn(async () =>
      Response.json({
        iceServers: [
          { urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.cloudflare.com:53'] },
          {
            urls: ['turn:turn.cloudflare.com:3478?transport=udp', 'turn:turn.cloudflare.com:53?transport=udp'],
            username: 'u',
            credential: 'c',
          },
        ],
      }),
    )
    const servers = await fetchIceServers({ TURN_KEY_ID: 'key', TURN_KEY_API_TOKEN: 'token' }, fetchFn as typeof fetch)
    expect(servers).toEqual([
      { urls: ['stun:stun.cloudflare.com:3478'] },
      { urls: ['turn:turn.cloudflare.com:3478?transport=udp'], username: 'u', credential: 'c' },
    ])
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://rtc.live.cloudflare.com/v1/turn/keys/key/credentials/generate-ice-servers')
    expect(init.headers).toMatchObject({ Authorization: 'Bearer token' })
  })

  it('falls back to STUN when Cloudflare refuses or is unreachable', async () => {
    const env = { TURN_KEY_ID: 'key', TURN_KEY_API_TOKEN: 'token' }
    expect(await fetchIceServers(env, (async () => new Response('no', { status: 401 })) as typeof fetch)).toBe(STUN_ONLY)
    expect(await fetchIceServers(env, (async () => Promise.reject(new Error('offline'))) as typeof fetch)).toBe(STUN_ONLY)
  })
})
