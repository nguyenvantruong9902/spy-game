/**
 * Fun awards for the results screen, worked out from the round's votes.
 * Quick (hand-counted) one-phone votes only know vote counts, so they get the awards
 * that need nothing more.
 */
import type { Ballot } from './types'

export type AwardId = 'detective' | 'firstShot' | 'wronged' | 'hidden'

export interface Award {
  id: AwardId
  /** Everyone sharing the award. */
  players: string[]
  /** The number behind it (spy votes, votes received…). */
  count: number
}

export interface AwardInput {
  spyIds: readonly string[]
  /** Players dealt into the round. */
  dealt: readonly string[]
  /** Votes each player received, one entry per count (ties included). */
  tallies: readonly Readonly<Record<string, number>>[]
  /** Who voted for whom, per count (online games and secret one-phone votes). */
  ballots?: readonly (readonly Ballot[])[]
}

/** Players with the highest (or lowest) score; nobody if the best is below `min`. */
function best(scores: Map<string, number>, pick: 'max' | 'min', min = 1): { players: string[]; count: number } | null {
  if (scores.size === 0) return null
  const values = [...scores.values()]
  const target = pick === 'max' ? Math.max(...values) : Math.min(...values)
  if (pick === 'max' && target < min) return null
  return { players: [...scores].filter(([, n]) => n === target).map(([id]) => id), count: target }
}

export function roundAwards({ spyIds, dealt, tallies, ballots }: AwardInput): Award[] {
  const spies = new Set(spyIds)
  const awards: Award[] = []
  const add = (id: AwardId, result: { players: string[]; count: number } | null) => {
    if (result && result.players.length > 0) awards.push({ id, ...result })
  }

  if (ballots && ballots.length > 0) {
    // 🔍 Voted for a spy the most times.
    const hits = new Map<string, number>()
    for (const count of ballots) {
      for (const { voter, target } of count) hits.set(voter, (hits.get(voter) ?? 0) + (spies.has(target) ? 1 : 0))
    }
    add('detective', best(hits, 'max'))
    // 🎯 Picked a spy in the very first vote.
    const first = ballots[0].filter((b) => spies.has(b.target)).map((b) => b.voter)
    if (first.length > 0) awards.push({ id: 'firstShot', players: first, count: first.length })
  }

  const received = new Map<string, number>(dealt.map((id) => [id, 0]))
  for (const tally of tallies) {
    for (const [id, n] of Object.entries(tally)) if (received.has(id)) received.set(id, received.get(id)! + n)
  }
  // 😇 The agent everyone suspected.
  add('wronged', best(new Map([...received].filter(([id]) => !spies.has(id))), 'max'))
  // 🥷 The spy nobody (or hardly anybody) suspected.
  add('hidden', best(new Map([...received].filter(([id]) => spies.has(id))), 'min'))
  return awards
}
