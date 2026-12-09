/**
 * Little sound effects for the vote reveal, made with Web Audio (no sound files).
 * Off by default (phones are often on silent); the choice is remembered on this phone.
 */
const KEY = 'spy-game:sound'
let ctx: AudioContext | null = null

export function soundEnabled(): boolean {
  try {
    return localStorage.getItem(KEY) === 'on'
  } catch {
    return false
  }
}

/** Call from a tap: phones only allow sound after the player touched the page. */
export function setSoundEnabled(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // Private mode: just don't remember.
  }
  if (on) audio()
}

function audio(): AudioContext | null {
  if (!soundEnabled()) return null
  const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null
  ctx ??= new AudioCtx()
  void ctx.resume()
  return ctx
}

function tone(freq: number, start: number, length: number, type: OscillatorType = 'triangle', volume = 0.12, slideTo?: number) {
  const a = audio()
  if (!a) return
  const t = a.currentTime + start
  const osc = a.createOscillator()
  const gain = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.linearRampToValueAtTime(slideTo, t + length)
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  osc.connect(gain).connect(a.destination)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

export const sfx = {
  /** A snare drumroll for `ms` milliseconds. */
  drumroll(ms: number) {
    const a = audio()
    if (!a) return
    const noise = a.createBuffer(1, Math.floor(a.sampleRate * 0.05), a.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
    for (let t = 0; t < ms / 1000; t += 0.065) {
      const src = a.createBufferSource()
      const gain = a.createGain()
      src.buffer = noise
      gain.gain.value = 0.05 + 0.1 * (t / (ms / 1000))
      src.connect(gain).connect(a.destination)
      src.start(a.currentTime + t)
    }
  },
  flip: () => tone(880, 0, 0.07, 'square', 0.05),
  beep: () => tone(660, 0, 0.18, 'sine', 0.14),
  tada() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, i === 3 ? 0.6 : 0.2, 'triangle', 0.14))
  },
  sad() {
    ;[392, 370, 349].forEach((f, i) => tone(f, i * 0.35, 0.33, 'sawtooth', 0.07))
    tone(330, 1.05, 0.9, 'sawtooth', 0.07, 300)
  },
  clash() {
    tone(196, 0, 0.35, 'square', 0.08)
    tone(185, 0.18, 0.45, 'square', 0.08)
  },
}
