/**
 * Voice chat on this phone: one WebRTC connection to every other phone in voice (a mesh;
 * audio is light, so 12 players is fine). The room server only relays the handshake.
 *
 * Uses the "perfect negotiation" pattern: both phones may start negotiating at once, and the
 * "polite" one (lower id) gives way. Kept framework-free; useVoice.ts connects it to React.
 */
import type { ClientMsg, IceServer, Signal } from './protocol'

export type VoiceError = 'insecure' | 'denied' | 'failed'

/** How the voice connection to one other phone is doing. */
export type PeerState = 'connecting' | 'connected' | 'failed'

export interface VoiceUi {
  on: boolean
  joining: boolean
  muted: boolean
  /** Voted out mid-round: may listen, not talk. */
  listenOnly: boolean
  /** Player ids talking right now (this phone included). */
  speaking: string[]
  /** Players this phone has muted for itself. */
  mutedPeers: string[]
  /** The browser blocked playing sound until the next tap. */
  needsTap: boolean
  /** Connection to each other phone in voice. */
  peerStates: Record<string, PeerState>
  error: VoiceError | null
}

interface Meter {
  analyser: AnalyserNode
  data: Uint8Array<ArrayBuffer>
}

interface Peer {
  pc: RTCPeerConnection
  polite: boolean
  makingOffer: boolean
  ignoreOffer: boolean
  audio: HTMLAudioElement
  meter?: Meter
  /** Signals are handled one at a time, in order. */
  queue: Promise<void>
  /** Gives up waiting (shows failed) if not connected in time; a late success still shows. */
  giveUp?: ReturnType<typeof setTimeout>
}

const FALLBACK_ICE: IceServer[] = [{ urls: 'stun:stun.cloudflare.com:3478' }]
/** Loudness (0–1) that counts as talking, and how long the ring stays after a word. */
const TALK_LEVEL = 0.035
const TALK_HOLD_MS = 450
/** Browsers can take ~30 s to report a failed connection; tell the player sooner. */
const CONNECT_TIMEOUT_MS = 15_000

export class VoiceChat {
  private ui: VoiceUi = {
    on: false,
    joining: false,
    muted: false,
    listenOnly: false,
    speaking: [],
    mutedPeers: [],
    needsTap: false,
    error: null,
    peerStates: {},
  }
  private readonly listeners = new Set<() => void>()
  private readonly peers = new Map<string, Peer>()
  private stream: MediaStream | null = null
  private ctx: AudioContext | null = null
  private ownMeter: Meter | undefined
  private ice: IceServer[] = FALLBACK_ICE
  private iceWaiter: ((servers: IceServer[]) => void) | null = null
  private ticker: ReturnType<typeof setInterval> | undefined
  private lastLoud = new Map<string, number>()
  private silenced: (id: string) => boolean = () => false

  private readonly me: string
  private readonly send: (msg: ClientMsg) => void

  constructor(me: string, send: (msg: ClientMsg) => void) {
    this.me = me
    this.send = send
  }

  // ---- for React (useSyncExternalStore)
  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => void this.listeners.delete(listener)
  }
  getSnapshot = () => this.ui
  private update(patch: Partial<VoiceUi>) {
    this.ui = { ...this.ui, ...patch }
    for (const listener of this.listeners) listener()
  }

  /** Must be called from a tap: asks for the mic, then joins voice. */
  async join(): Promise<void> {
    if (this.ui.on || this.ui.joining) return
    // Sound needs a user gesture on phones: make the audio context right away, before any await.
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (AudioCtx && !this.ctx) this.ctx = new AudioCtx()
    void this.ctx?.resume()
    if (!navigator.mediaDevices?.getUserMedia) {
      this.update({ error: 'insecure' })
      return
    }
    this.update({ joining: true, error: null })
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      })
    } catch (err) {
      const name = err instanceof DOMException ? err.name : ''
      this.update({ joining: false, error: name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'failed' })
      return
    }
    this.ice = await this.requestIce()
    this.ownMeter = this.meterFor(this.stream)
    this.applyMic()
    this.update({ on: true, joining: false })
    this.sendState()
    this.ticker = setInterval(() => this.measure(), 150)
  }

  /** Leave voice: hang up everyone and release the mic. */
  leave(tell = true): void {
    for (const id of [...this.peers.keys()]) this.close(id)
    this.stream?.getTracks().forEach((t) => t.stop())
    this.stream = null
    this.ownMeter = undefined
    clearInterval(this.ticker)
    void this.ctx?.close().catch(() => {})
    this.ctx = null
    const wasOn = this.ui.on
    this.update({ on: false, joining: false, speaking: [], needsTap: false, peerStates: {} })
    if (tell && wasOn) this.send({ type: 'voice', on: false, muted: false })
  }

  setMuted(muted: boolean): void {
    this.update({ muted })
    this.applyMic()
    if (this.ui.on) this.sendState()
  }

  /** Voted-out players' mics are switched off until the round ends. */
  setCanTalk(canTalk: boolean): void {
    if (this.ui.listenOnly === !canTalk) return
    this.update({ listenOnly: !canTalk })
    this.applyMic()
  }

  /** Mute or unmute one player, on this phone only. */
  togglePeer(id: string): void {
    const muted = this.ui.mutedPeers.includes(id)
    this.update({ mutedPeers: muted ? this.ui.mutedPeers.filter((x) => x !== id) : [...this.ui.mutedPeers, id] })
    this.applyPeerAudio()
  }

  /** Retry playing sound after the browser blocked it (call from a tap). */
  unlockAudio(): void {
    void this.ctx?.resume()
    for (const peer of this.peers.values()) void peer.audio.play().catch(() => {})
    this.update({ needsTap: false })
  }

  /**
   * Called with every room update: connect to everyone in voice, hang up on those who left.
   * `silenced` tells whose audio not to play (voted-out players mid-round).
   */
  sync(members: readonly { id: string }[], silenced: (id: string) => boolean): void {
    this.silenced = silenced
    if (!this.ui.on) return
    const ids = new Set(members.map((m) => m.id).filter((id) => id !== this.me))
    for (const id of [...this.peers.keys()]) if (!ids.has(id)) this.close(id)
    for (const id of ids) this.peer(id)
    this.applyPeerAudio()
  }

  /** After the room connection comes back: start fresh with everyone. */
  reconnected(): void {
    if (!this.ui.on) return
    for (const id of [...this.peers.keys()]) this.close(id)
    this.sendState()
  }

  onIceServers(servers: IceServer[]): void {
    this.iceWaiter?.(servers.length > 0 ? servers : FALLBACK_ICE)
    this.iceWaiter = null
  }

  onSignal(from: string, signal: Signal): void {
    if (!this.ui.on || !this.stream) return
    const peer = this.peer(from)
    peer.queue = peer.queue.then(() => this.handle(from, peer, signal)).catch(() => {})
  }

  // ---- internals

  private requestIce(): Promise<IceServer[]> {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.iceWaiter = null
        resolve(FALLBACK_ICE)
      }, 4000)
      this.iceWaiter = (servers) => {
        clearTimeout(timer)
        resolve(servers)
      }
      this.send({ type: 'iceServers' })
    })
  }

  private sendState() {
    this.send({ type: 'voice', on: true, muted: this.ui.muted })
  }

  private applyMic() {
    const live = !this.ui.muted && !this.ui.listenOnly
    this.stream?.getAudioTracks().forEach((t) => (t.enabled = live))
  }

  private applyPeerAudio() {
    for (const [id, peer] of this.peers) peer.audio.muted = this.ui.mutedPeers.includes(id) || this.silenced(id)
  }

  private signal(to: string, signal: Signal) {
    this.send({ type: 'signal', to, signal })
  }

  private peer(id: string): Peer {
    const existing = this.peers.get(id)
    if (existing) return existing
    const pc = new RTCPeerConnection({ iceServers: this.ice })
    const audio = document.createElement('audio')
    audio.autoplay = true
    audio.setAttribute('playsinline', '')
    audio.dataset.voicePeer = id
    document.body.appendChild(audio)
    const peer: Peer = { pc, polite: this.me < id, makingOffer: false, ignoreOffer: false, audio, queue: Promise.resolve() }
    this.peers.set(id, peer)

    for (const track of this.stream?.getTracks() ?? []) pc.addTrack(track, this.stream!)
    pc.onnegotiationneeded = async () => {
      try {
        peer.makingOffer = true
        await pc.setLocalDescription()
        if (pc.localDescription) this.signal(id, { description: describe(pc.localDescription) })
      } catch {
        // The other side's offer won; nothing to do.
      } finally {
        peer.makingOffer = false
      }
    }
    pc.onicecandidate = ({ candidate }) => {
      if (candidate) {
        this.signal(id, {
          candidate: { candidate: candidate.candidate, sdpMid: candidate.sdpMid, sdpMLineIndex: candidate.sdpMLineIndex },
        })
      }
    }
    pc.ontrack = ({ streams, track }) => {
      const stream = streams[0] ?? new MediaStream([track])
      if (audio.srcObject === stream) return
      audio.srcObject = stream
      audio.play().catch(() => this.update({ needsTap: true }))
      peer.meter = this.meterFor(stream)
    }
    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === 'failed') pc.restartIce()
      this.trackState(id, peer)
    }
    pc.onconnectionstatechange = () => this.trackState(id, peer)
    peer.giveUp = setTimeout(() => {
      if (this.peerState(peer) !== 'connected') this.setPeerState(id, 'failed')
    }, CONNECT_TIMEOUT_MS)
    this.setPeerState(id, 'connecting')
    this.applyPeerAudio()
    return peer
  }

  /** Connected, failed, or still trying (also while reconnecting after a drop). */
  private peerState({ pc }: Peer): PeerState {
    // connectionState is the better summary; older Safari only has iceConnectionState.
    const state = pc.connectionState ?? pc.iceConnectionState
    if (state === 'connected' || pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') return 'connected'
    if (state === 'failed') return 'failed'
    return 'connecting'
  }

  private trackState(id: string, peer: Peer) {
    if (this.peers.get(id) !== peer) return
    const state = this.peerState(peer)
    // After the give-up timeout, "still trying" keeps showing as failed until it connects.
    if (state === 'connecting' && this.ui.peerStates[id] === 'failed') return
    this.setPeerState(id, state)
  }

  private setPeerState(id: string, state: PeerState) {
    if (this.ui.peerStates[id] === state) return
    this.update({ peerStates: { ...this.ui.peerStates, [id]: state } })
  }

  private async handle(from: string, peer: Peer, signal: Signal): Promise<void> {
    const { pc } = peer
    if ('description' in signal) {
      const description = signal.description
      const collision = description.type === 'offer' && (peer.makingOffer || pc.signalingState !== 'stable')
      peer.ignoreOffer = !peer.polite && collision
      if (peer.ignoreOffer) return
      try {
        await pc.setRemoteDescription(description)
      } catch {
        // A stale connection (the other phone started over): start over too, once.
        if (description.type !== 'offer') return
        this.close(from)
        const fresh = this.peer(from)
        await fresh.pc.setRemoteDescription(description)
        await fresh.pc.setLocalDescription()
        if (fresh.pc.localDescription) this.signal(from, { description: describe(fresh.pc.localDescription) })
        return
      }
      if (description.type === 'offer') {
        await pc.setLocalDescription()
        if (pc.localDescription) this.signal(from, { description: describe(pc.localDescription) })
      }
    } else {
      try {
        await pc.addIceCandidate(signal.candidate)
      } catch {
        // Candidates for an offer we ignored, or one that arrived late: harmless.
      }
    }
  }

  private close(id: string) {
    const peer = this.peers.get(id)
    if (!peer) return
    peer.pc.onnegotiationneeded = peer.pc.onicecandidate = peer.pc.ontrack = null
    peer.pc.oniceconnectionstatechange = peer.pc.onconnectionstatechange = null
    clearTimeout(peer.giveUp)
    peer.pc.close()
    peer.audio.srcObject = null
    peer.audio.remove()
    this.peers.delete(id)
    this.lastLoud.delete(id)
    if (id in this.ui.peerStates) {
      const peerStates = { ...this.ui.peerStates }
      delete peerStates[id]
      this.update({ peerStates })
    }
  }

  private meterFor(stream: MediaStream): Meter | undefined {
    if (!this.ctx) return undefined
    try {
      const source = this.ctx.createMediaStreamSource(stream)
      const analyser = this.ctx.createAnalyser()
      analyser.fftSize = 512
      source.connect(analyser)
      return { analyser, data: new Uint8Array(analyser.fftSize) }
    } catch {
      return undefined
    }
  }

  /** Who is talking: loudness of each voice, held briefly so the ring doesn't flicker. */
  private measure() {
    const now = Date.now()
    const loud = (id: string, meter: Meter | undefined, audible: boolean) => {
      if (meter && audible && level(meter) > TALK_LEVEL) this.lastLoud.set(id, now)
    }
    loud(this.me, this.ownMeter, !this.ui.muted && !this.ui.listenOnly)
    for (const [id, peer] of this.peers) loud(id, peer.meter, !peer.audio.muted)
    const speaking = [...this.lastLoud].filter(([, at]) => now - at < TALK_HOLD_MS).map(([id]) => id).sort()
    if (speaking.join() !== this.ui.speaking.join()) this.update({ speaking })
  }
}

function describe(d: RTCSessionDescription): { type: 'offer' | 'answer'; sdp: string } {
  return { type: d.type === 'offer' ? 'offer' : 'answer', sdp: d.sdp }
}

/** Root-mean-square loudness, 0–1. */
function level({ analyser, data }: Meter): number {
  analyser.getByteTimeDomainData(data)
  let sum = 0
  for (const v of data) sum += ((v - 128) / 128) ** 2
  return Math.sqrt(sum / data.length)
}
