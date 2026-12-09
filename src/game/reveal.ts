/**
 * The vote reveal show: counting → ballots flip one by one → spotlight → "X is… 3 2 1" →
 * role (or a tie face-off). Pure timing, so every phone plays the same moment from one
 * shared start time.
 */

/** One count's result, as shown on screen. Ballots name only who was voted against. */
export interface RevealShow {
  /** Target of each ballot, in the order they flip. */
  ballots: string[]
  /** Player voted out, or null for a tie. */
  outId: string | null
  /** Players tied for the most votes (everyone votes again). */
  tie: string[] | null
}

export const REVEAL_MS = {
  counting: 1500,
  flip: 800,
  /** Extra suspense before the last ballot. */
  lastPause: 700,
  afterBallots: 900,
  tie: 2600,
  spotlight: 1600,
  countdown: 3000,
  role: 2400,
} as const

export type RevealStage =
  | { stage: 'counting'; flipped: 0 }
  | { stage: 'ballots'; flipped: number }
  | { stage: 'tie'; flipped: number }
  | { stage: 'spotlight'; flipped: number }
  | { stage: 'countdown'; flipped: number; n: 3 | 2 | 1 }
  | { stage: 'role'; flipped: number }
  | { stage: 'done'; flipped: number }

/** When ballot i (of n) turns over, from the start of the show. */
export function flipAt(i: number, n: number): number {
  const lastPause = i === n - 1 && n > 1 ? REVEAL_MS.lastPause : 0
  return REVEAL_MS.counting + i * REVEAL_MS.flip + lastPause
}

function ballotsEnd(n: number): number {
  return n === 0 ? REVEAL_MS.counting : flipAt(n - 1, n) + REVEAL_MS.afterBallots
}

/** How long the whole show lasts. */
export function revealDuration(show: RevealShow): number {
  const end = ballotsEnd(show.ballots.length)
  if (!show.outId) return end + REVEAL_MS.tie
  return end + REVEAL_MS.spotlight + REVEAL_MS.countdown + REVEAL_MS.role
}

/** What to show `elapsed` ms after the start. */
export function revealStage(show: RevealShow, elapsed: number): RevealStage {
  const n = show.ballots.length
  if (elapsed < REVEAL_MS.counting) return { stage: 'counting', flipped: 0 }
  let flipped = 0
  while (flipped < n && elapsed >= flipAt(flipped, n)) flipped++
  let t = ballotsEnd(n)
  if (elapsed < t) return { stage: 'ballots', flipped }
  if (!show.outId) return elapsed < t + REVEAL_MS.tie ? { stage: 'tie', flipped } : { stage: 'done', flipped }
  t += REVEAL_MS.spotlight
  if (elapsed < t) return { stage: 'spotlight', flipped }
  const countdownStart = t
  t += REVEAL_MS.countdown
  if (elapsed < t) {
    const n = (3 - Math.floor(((elapsed - countdownStart) / REVEAL_MS.countdown) * 3)) as 3 | 2 | 1
    return { stage: 'countdown', flipped, n }
  }
  t += REVEAL_MS.role
  return elapsed < t ? { stage: 'role', flipped } : { stage: 'done', flipped }
}

/** Votes counted so far for each target, from the first `flipped` ballots. */
export function tallyOf(ballots: readonly string[], flipped = ballots.length): Map<string, number> {
  const tally = new Map<string, number>()
  for (const target of ballots.slice(0, flipped)) tally.set(target, (tally.get(target) ?? 0) + 1)
  return tally
}

/** A mixed but repeatable order of `items` (same seed, same order). */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = [...items]
  let s = seed | 0
  const rng = () => {
    s = (s + 0x6d2b79f5) | 0
    let x = Math.imul(s ^ (s >>> 15), 1 | s)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** A number from some text, to seed seededShuffle. */
export function hashSeed(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h | 0
}

/**
 * Ballots for a vote counted by hand (one-phone quick vote: we only know how many votes
 * each player got), in a mixed but repeatable order.
 */
export function ballotsFromTally(tally: Readonly<Record<string, number>>, seed: number): string[] {
  return seededShuffle(
    Object.entries(tally).flatMap(([id, n]) => Array<string>(n).fill(id)),
    seed,
  )
}
