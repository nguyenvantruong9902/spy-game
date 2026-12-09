import { describe, expect, it } from 'vitest'
import { roundAwards } from './awards'
import { ballotsFromTally, flipAt, REVEAL_MS, revealDuration, revealStage, tallyOf, type RevealShow } from './reveal'

describe('vote reveal show', () => {
  const show: RevealShow = { ballots: ['b', 'c', 'b', 'b'], outId: 'b', tie: null }

  it('counts, flips each ballot, spotlights, counts down, then shows the role', () => {
    expect(revealStage(show, 0).stage).toBe('counting')
    expect(revealStage(show, flipAt(0, 4)).flipped).toBe(1)
    expect(revealStage(show, flipAt(2, 4) + 10)).toEqual({ stage: 'ballots', flipped: 3 })
    // The last ballot waits a little longer.
    expect(flipAt(3, 4) - flipAt(2, 4)).toBe(REVEAL_MS.flip + REVEAL_MS.lastPause)
    const afterBallots = flipAt(3, 4) + REVEAL_MS.afterBallots
    expect(revealStage(show, afterBallots).stage).toBe('spotlight')
    const countdown = afterBallots + REVEAL_MS.spotlight
    expect(revealStage(show, countdown)).toMatchObject({ stage: 'countdown', n: 3 })
    expect(revealStage(show, countdown + REVEAL_MS.countdown - 1)).toMatchObject({ stage: 'countdown', n: 1 })
    expect(revealStage(show, countdown + REVEAL_MS.countdown).stage).toBe('role')
    expect(revealStage(show, revealDuration(show)).stage).toBe('done')
  })

  it('ends a tie with a face-off instead of a role', () => {
    const tie: RevealShow = { ballots: ['a', 'b'], outId: null, tie: ['a', 'b'] }
    const end = flipAt(1, 2) + REVEAL_MS.afterBallots
    expect(revealStage(tie, end).stage).toBe('tie')
    expect(revealDuration(tie)).toBe(end + REVEAL_MS.tie)
    expect(revealStage(tie, revealDuration(tie)).stage).toBe('done')
  })

  it('tallies the flipped ballots', () => {
    expect([...tallyOf(show.ballots, 3)]).toEqual([
      ['b', 2],
      ['c', 1],
    ])
  })

  it('turns hand-counted votes into a mixed, repeatable pile of ballots', () => {
    const ballots = ballotsFromTally({ a: 3, b: 1, c: 0 }, 42)
    expect([...ballots].sort()).toEqual(['a', 'a', 'a', 'b'])
    expect(ballotsFromTally({ a: 3, b: 1, c: 0 }, 42)).toEqual(ballots)
  })
})

describe('round awards', () => {
  const dealt = ['an', 'binh', 'chi', 'dung']
  const spyIds = ['dung']

  it('finds the detective, the first shot, the wronged agent and the hidden spy', () => {
    const ballots = [
      [
        { voter: 'an', target: 'dung' },
        { voter: 'binh', target: 'chi' },
        { voter: 'chi', target: 'binh' },
        { voter: 'dung', target: 'chi' },
      ],
      [
        { voter: 'an', target: 'dung' },
        { voter: 'binh', target: 'dung' },
        { voter: 'dung', target: 'binh' },
      ],
    ]
    const tallies = ballots.map((count) => {
      const t: Record<string, number> = {}
      for (const b of count) t[b.target] = (t[b.target] ?? 0) + 1
      return t
    })
    expect(roundAwards({ spyIds, dealt, tallies, ballots })).toEqual([
      { id: 'detective', players: ['an'], count: 2 },
      { id: 'firstShot', players: ['an'], count: 1 },
      { id: 'wronged', players: ['binh', 'chi'], count: 2 },
      { id: 'hidden', players: ['dung'], count: 3 },
    ])
  })

  it('gives the one-phone game the awards vote counts allow, and skips empty ones', () => {
    const awards = roundAwards({ spyIds, dealt, tallies: [{ dung: 0, an: 3, binh: 1 }] })
    expect(awards).toEqual([
      { id: 'wronged', players: ['an'], count: 3 },
      { id: 'hidden', players: ['dung'], count: 0 },
    ])
    // Nobody voted a spy: no detective.
    const none = roundAwards({ spyIds, dealt, tallies: [{ an: 3 }], ballots: [[{ voter: 'binh', target: 'an' }]] })
    expect(none.map((a) => a.id)).toEqual(['wronged', 'hidden'])
  })
})
