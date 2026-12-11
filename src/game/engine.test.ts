import { describe, expect, it } from 'vitest'
import { getPack, PACK_TYPES, PACKS, TOTAL_WORDS, wordName } from '../data/packs'
import {
  alivePlayers,
  applyScores,
  availableWords,
  createPlayer,
  DEFAULT_SETTINGS,
  eliminate,
  maxSpies,
  pauseTimer,
  pickSpies,
  recordSpies,
  spyWeights,
  pickWord,
  remainingMs,
  reshuffleOrder,
  shuffle,
  spiesLeft,
  startRound,
  startTimer,
  topVoted,
  totalVotes,
  UNLIMITED_MINUTES,
  wordKey,
} from './engine'
import { initialState, nextVoter, reducer } from './reducer'
import type { GameState, Player } from './types'

/** Deterministic PRNG (mulberry32) for repeatable tests. */
function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const makePlayers = (n: number): Player[] =>
  Array.from({ length: n }, (_, i) => createPlayer(`P${i + 1}`, `p${i + 1}`))


describe('shuffle', () => {
  it('keeps every element and does not mutate input', () => {
    const input = [1, 2, 3, 4, 5, 6]
    const out = shuffle(input, seeded(1))
    expect(out.sort()).toEqual([1, 2, 3, 4, 5, 6])
    expect(input).toEqual([1, 2, 3, 4, 5, 6])
  })
})

describe('maxSpies', () => {
  it('keeps spies a strict minority', () => {
    expect(maxSpies(3)).toBe(1)
    expect(maxSpies(4)).toBe(1)
    expect(maxSpies(5)).toBe(2)
    expect(maxSpies(12)).toBe(5)
  })
})

describe('startRound', () => {
  it('picks a word and the requested number of spies', () => {
    const players = makePlayers(6)
    const round = startRound(players, { ...DEFAULT_SETTINGS, spyCount: 2 }, PACKS, seeded(7))
    expect(getPack(round.packId)!.words.map((w) => w.id)).toContain(round.word)
    expect(round.spyIds).toHaveLength(2)
    expect(new Set(round.spyIds).size).toBe(2)
    expect(round.remainingMs).toBe(DEFAULT_SETTINGS.minutes * 60_000)
  })

  it('gives the spy a different word from the same near-meaning group', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const round = startRound(makePlayers(4), DEFAULT_SETTINGS, PACKS, seeded(seed))
      const words = getPack(round.packId)!.words
      const agent = words.find((w) => w.id === round.word)!
      const spy = words.find((w) => w.id === round.spyWord)!
      expect(spy.id).not.toBe(agent.id)
      expect(spy.group).toBe(agent.group)
    }
  })

  it('draws words from every pack over many rounds', () => {
    const rng = seeded(3)
    const seen = new Set<string>()
    for (let i = 0; i < 300; i++) seen.add(pickWord(PACKS, rng).pack.id)
    expect(seen.size).toBe(PACKS.length)
  })

  it('clamps spy count to a minority', () => {
    const round = startRound(makePlayers(3), { ...DEFAULT_SETTINGS, spyCount: 5 }, PACKS, seeded(2))
    expect(round.spyIds).toHaveLength(1)
  })

  it('rejects too few players', () => {
    expect(() => startRound(makePlayers(2), DEFAULT_SETTINGS, PACKS)).toThrow()
  })

  it('spreads the spy role across players over many rounds', () => {
    const players = makePlayers(4)
    const rng = seeded(42)
    const counts = new Map<string, number>()
    for (let i = 0; i < 400; i++) {
      const id = startRound(players, DEFAULT_SETTINGS, PACKS, rng).spyIds[0]
      counts.set(id, (counts.get(id) ?? 0) + 1)
    }
    for (const p of players) expect(counts.get(p.id)).toBeGreaterThan(60)
  })
})

describe('speaking order', () => {
  const players = makePlayers(5)
  const ids = players.map((p) => p.id)

  it('includes every player exactly once', () => {
    const round = startRound(players, DEFAULT_SETTINGS, PACKS, seeded(3))
    expect([...round.speakOrder].sort()).toEqual([...ids].sort())
  })

  it('is random from round to round', () => {
    const orders = new Set(
      [1, 2, 3, 4, 5, 6].map((seed) => startRound(players, DEFAULT_SETTINGS, PACKS, seeded(seed)).speakOrder.join()),
    )
    expect(orders.size).toBeGreaterThan(1)
  })

  it('reshuffles to a different order with the same players', () => {
    const round = startRound(players, DEFAULT_SETTINGS, PACKS, seeded(4))
    for (let seed = 1; seed <= 20; seed++) {
      const next = reshuffleOrder(round, seeded(seed)).speakOrder
      expect([...next].sort()).toEqual([...ids].sort())
      expect(next).not.toEqual(round.speakOrder)
    }
  })

  it('can only be reshuffled during discussion', () => {
    let s = makePlayers(3).reduce<GameState>(
      (acc, p) => reducer(acc, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )
    s = reducer(s, { type: 'startRound', rng: seeded(8) })
    expect(reducer(s, { type: 'shuffleOrder', rng: seeded(1) })).toBe(s) // still revealing
    for (let i = 0; i < 3; i++) s = reducer(s, { type: 'nextReveal' })
    const next = reducer(s, { type: 'shuffleOrder', rng: seeded(1) })
    expect(next.round!.speakOrder).not.toEqual(s.round!.speakOrder)
    expect(next.round!.word).toBe(s.round!.word)
  })
})

describe('timer', () => {
  it('starts, counts down and pauses', () => {
    const round = startRound(makePlayers(3), { ...DEFAULT_SETTINGS, minutes: 1 }, PACKS, seeded(1))
    const running = startTimer(round, 1_000)
    expect(remainingMs(running, 21_000)).toBe(40_000)
    const paused = pauseTimer(running, 21_000)
    expect(paused.endsAt).toBeNull()
    expect(remainingMs(paused, 999_999)).toBe(40_000)
    expect(remainingMs(startTimer(paused, 100_000), 200_000)).toBe(0)
  })
})

describe('voting out and winning', () => {
  const players = makePlayers(5)
  const round = startRound(players, { ...DEFAULT_SETTINGS, spyCount: 2 }, PACKS, seeded(9))
  const [spy1, spy2] = round.spyIds
  const agents = players.map((p) => p.id).filter((id) => !round.spyIds.includes(id))
  const score = (list: Player[], id: string) => list.find((p) => p.id === id)!.score

  it('keeps going while spies remain and agents outnumber them', () => {
    const r = eliminate(players, round, spy1, 3)
    expect(r.winner).toBeNull()
    expect(r.eliminations).toEqual([{ id: spy1, votes: 3 }])
    expect(alivePlayers(players, r).map((p) => p.id)).not.toContain(spy1)
    expect(spiesLeft(players, r)).toBe(1)
    expect(applyScores(players, r)).toBe(players) // nobody scores mid-round
  })

  it('agents win once every spy is voted out', () => {
    const r = eliminate(players, eliminate(players, round, spy1, 3), spy2, 3)
    expect(r.winner).toBe('agents')
    expect(r.reason).toBe('spies-caught')
    const scored = applyScores(players, r)
    for (const id of agents) expect(score(scored, id)).toBe(1)
    expect(score(scored, spy1)).toBe(0)
  })

  it('spies win once agents left equal spies left', () => {
    // 3 agents vs 2 spies; one agent out leaves 2 vs 2.
    const r = eliminate(players, round, agents[0], 3)
    expect(r.winner).toBe('spies')
    expect(r.reason).toBe('spies-outnumber')
    const scored = applyScores(players, r)
    expect(score(scored, spy1)).toBe(2)
    expect(score(scored, spy2)).toBe(2)
    expect(score(scored, agents[1])).toBe(0)
  })

  it('counts a voted-out spy as gone when comparing sides', () => {
    // Spy out first (3 agents vs 1 spy), then two agents: 2 v 1, then 1 v 1 → spies win.
    let r = eliminate(players, round, spy1, 3)
    r = eliminate(players, r, agents[0], 2)
    expect(r.winner).toBeNull()
    r = eliminate(players, r, agents[1], 2)
    expect(r.winner).toBe('spies')
  })

  it('with 3 players and 1 spy, voting out an agent gives the spy the win', () => {
    const three = makePlayers(3)
    const r = startRound(three, DEFAULT_SETTINGS, PACKS, seeded(4))
    const agent = three.find((p) => !r.spyIds.includes(p.id))!.id
    expect(eliminate(three, r, agent, 2).winner).toBe('spies')
  })
})

describe('reducer flow', () => {
  const withPlayers = (n: number): GameState =>
    makePlayers(n).reduce<GameState>(
      (s, p) => reducer(s, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )

  it('ignores blank and duplicate names', () => {
    let s = reducer(initialState, { type: 'addPlayer', name: '  ' })
    s = reducer(s, { type: 'addPlayer', name: 'An' })
    s = reducer(s, { type: 'addPlayer', name: 'an ' })
    expect(s.players).toHaveLength(1)
  })

  it('will not start with fewer than 3 players', () => {
    expect(reducer(withPlayers(2), { type: 'startRound' }).phase).toBe('setup')
  })

  it('runs a full round: vote someone out, keep discussing, then catch the spy', () => {
    let s = reducer(withPlayers(5), { type: 'updateSettings', settings: { minutes: 2 } })
    s = reducer(s, { type: 'startRound', rng: seeded(5) })
    expect(s.phase).toBe('reveal')
    for (let i = 0; i < 5; i++) s = reducer(s, { type: 'nextReveal' })
    expect(s.phase).toBe('discuss')
    s = reducer(s, { type: 'startTimer', now: 0 })
    s = reducer(s, { type: 'goToVote', now: 10_000 })
    expect(s.phase).toBe('vote')
    expect(s.round!.endsAt).toBeNull()

    const spy = s.round!.spyIds[0]
    const agents = s.players.map((p) => p.id).filter((id) => id !== spy)
    s = reducer(s, { type: 'vote', votes: { [agents[0]]: 3, [spy]: 2 } })
    expect(s.phase).toBe('out')
    expect(s.round!.eliminations).toEqual([{ id: agents[0], votes: 3 }])
    expect(s.round!.winner).toBeNull()

    s = reducer(s, { type: 'continueRound' })
    expect(s.phase).toBe('discuss')
    expect(s.round!.remainingMs).toBe(120_000) // fresh discussion time
    s = reducer(s, { type: 'goToVote', now: 0 })

    // Only the 4 players left vote, and the removed one can't be voted for.
    expect(reducer(s, { type: 'vote', votes: { [spy]: 5 } })).toBe(s)
    expect(reducer(s, { type: 'vote', votes: { [spy]: 3, [agents[0]]: 1 } })).toBe(s)
    s = reducer(s, { type: 'vote', votes: { [spy]: 3, [agents[1]]: 1 } })
    expect(s.phase).toBe('results')
    expect(s.round!.winner).toBe('agents')
    expect(s.players.reduce((sum, p) => sum + p.score, 0)).toBe(4) // 4 agents × 1

    s = reducer(s, { type: 'startRound', rng: seeded(6) })
    expect(s.phase).toBe('reveal')
    expect(s.round!.eliminations).toEqual([])
    expect(s.players.reduce((sum, p) => sum + p.score, 0)).toBe(4) // scores carry over
  })

  it('only continues from the voted-out screen', () => {
    const s = reducer(withPlayers(3), { type: 'startRound', rng: seeded(5) })
    expect(reducer(s, { type: 'continueRound' })).toBe(s)
  })
})

describe('vote counts', () => {
  it('tallies votes and finds the most-voted players', () => {
    expect(totalVotes({ a: 2, b: 1 })).toBe(3)
    expect(topVoted({})).toEqual([])
    expect(topVoted({ a: 0, b: 0 })).toEqual([])
    expect(topVoted({ a: 3, b: 1, c: 0 })).toEqual(['a'])
    expect(topVoted({ a: 2, b: 2, c: 1 }).sort()).toEqual(['a', 'b'])
  })

  /** A 4-player round in the vote phase. */
  function atVote(seed: number): GameState {
    let s = makePlayers(4).reduce<GameState>(
      (acc, p) => reducer(acc, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )
    s = reducer(s, { type: 'startRound', rng: seeded(seed) })
    for (let i = 0; i < 4; i++) s = reducer(s, { type: 'nextReveal' })
    return reducer(s, { type: 'goToVote', now: 0 })
  }

  it('removes the player with the most votes', () => {
    const s = atVote(11)
    const spy = s.round!.spyIds[0]
    const agents = s.players.map((p) => p.id).filter((id) => id !== spy)

    // 1 spy among 4: catching them ends the round for the agents.
    const caught = reducer(s, { type: 'vote', votes: { [spy]: 3, [agents[0]]: 1 } })
    expect(caught.phase).toBe('results')
    expect(caught.round!.eliminations).toEqual([{ id: spy, votes: 3 }])
    expect(caught.round!.winner).toBe('agents')

    // An agent out leaves 2 agents vs 1 spy: play goes on.
    const wrong = reducer(s, { type: 'vote', votes: { [agents[1]]: 2, [spy]: 1, [agents[2]]: 1 } })
    expect(wrong.phase).toBe('out')
    expect(wrong.round!.eliminations).toEqual([{ id: agents[1], votes: 2 }])
    expect(wrong.round!.winner).toBeNull()
  })

  it('removes nobody until all players voted, on a tie, or with more votes than players', () => {
    const s = atVote(12)
    const [a, b, c] = s.players.map((p) => p.id)
    expect(reducer(s, { type: 'vote', votes: { [a]: 2, [b]: 2 } })).toBe(s) // tie
    expect(reducer(s, { type: 'vote', votes: {} })).toBe(s)
    expect(reducer(s, { type: 'vote', votes: { [a]: 3 } })).toBe(s) // 3 of 4 votes
    expect(reducer(s, { type: 'vote', votes: { [a]: 3, [b]: 1 } }).phase).not.toBe('vote') // all 4 in
    expect(reducer(s, { type: 'vote', votes: { [a]: 4, [c]: 1 } })).toBe(s)
    expect(reducer(s, { type: 'vote', votes: { [a]: 2, ghost: 1 } })).toBe(s)
  })
})

describe('word packs', () => {
  it('have unique pack ids', () => {
    const ids = PACKS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  describe.each(PACKS.map((p) => [p.id, p] as const))('%s', (_, pack) => {
    it('has exactly 100 words', () => {
      expect(pack.words).toHaveLength(100)
    })

    it('has unique ids and unique names in each language', () => {
      for (const key of ['id', 'vi', 'en'] as const) {
        const values = pack.words.map((w) => (key === 'id' ? w.id : w.name[key].toLowerCase()))
        const dupes = values.filter((v, i) => values.indexOf(v) !== i)
        expect(dupes, `duplicate ${key}`).toEqual([])
      }
    })

    it('puts every word in a pair of near-meaning words', () => {
      const sizes = new Map<number, number>()
      for (const w of pack.words) sizes.set(w.group, (sizes.get(w.group) ?? 0) + 1)
      const notPairs = pack.words.filter((w) => sizes.get(w.group) !== 2).map((w) => w.id)
      expect(notPairs).toEqual([])
    })

    it('has text in every language', () => {
      for (const w of pack.words) {
        expect(w.id).not.toBe('')
        expect(w.name.vi.trim()).not.toBe('')
        expect(w.name.en.trim()).not.toBe('')
      }
    })
  })

  it('translate a round without changing it', () => {
    const round = startRound(makePlayers(4), DEFAULT_SETTINGS, PACKS, seeded(11))
    const vi = wordName(round.packId, round.word, 'vi')
    const en = wordName(round.packId, round.word, 'en')
    expect(vi).not.toBe(round.word)
    expect(en).not.toBe(round.word)
  })
})

describe('unlimited time', () => {
  it('creates an untimed round whose timer never starts', () => {
    const round = startRound(makePlayers(3), { ...DEFAULT_SETTINGS, minutes: UNLIMITED_MINUTES }, PACKS, seeded(1))
    expect(round.untimed).toBe(true)
    expect(startTimer(round, 1_000)).toBe(round)
  })

  it('still allows voting at any time', () => {
    let s = makePlayers(3).reduce<GameState>(
      (st, p) => reducer(st, { type: 'addPlayer', name: p.name, id: p.id }),
      reducer(initialState, { type: 'updateSettings', settings: { minutes: UNLIMITED_MINUTES } }),
    )
    s = reducer(s, { type: 'startRound', rng: seeded(2) })
    for (let i = 0; i < 3; i++) s = reducer(s, { type: 'nextReveal' })
    s = reducer(s, { type: 'startTimer', now: 0 })
    expect(s.round!.endsAt).toBeNull()
    expect(reducer(s, { type: 'goToVote', now: 999_999_999 }).phase).toBe('vote')
  })

  it('timed rounds are not marked untimed', () => {
    expect(startRound(makePlayers(3), { ...DEFAULT_SETTINGS, minutes: 6 }, PACKS, seeded(1)).untimed).toBe(false)
  })
})

describe('word bank across packs', () => {
  it('has at least 2 packs of each type, each pack id prefixed by its type', () => {
    for (const type of PACK_TYPES) {
      expect(type.packs.length).toBeGreaterThanOrEqual(2)
      for (const p of type.packs) expect(p.id.startsWith(`${type.id}-`)).toBe(true)
    }
    expect(TOTAL_WORDS).toBe(PACKS.length * 100)
  })

  it('never repeats a word anywhere in the bank (either language)', () => {
    for (const lang of ['vi', 'en'] as const) {
      const seen = new Map<string, string>()
      const dupes: string[] = []
      for (const pack of PACKS) {
        for (const w of pack.words) {
          const key = w.name[lang].toLowerCase()
          if (seen.has(key)) dupes.push(`${w.name[lang]} (${seen.get(key)} & ${pack.id})`)
          else seen.set(key, pack.id)
        }
      }
      expect(dupes, lang).toEqual([])
    }
  })
})

describe('used words', () => {
  const players = makePlayers(4)

  it('never deals a word (agents or spy) that was already used', () => {
    const used = new Set<string>()
    const rng = seeded(21)
    for (let i = 0; i < 150; i++) {
      const r = startRound(players, DEFAULT_SETTINGS, PACKS, rng, used)
      expect(used.has(wordKey(r.packId, r.word))).toBe(false)
      expect(used.has(wordKey(r.packId, r.spyWord))).toBe(false)
      used.add(wordKey(r.packId, r.word))
      used.add(wordKey(r.packId, r.spyWord))
    }
  })

  it('reducer remembers words and skips them in later rounds', () => {
    let s = players.reduce<GameState>(
      (st, p) => reducer(st, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )
    const rng = seeded(4)
    const dealt: string[] = []
    for (let i = 0; i < 30; i++) {
      s = reducer(s, { type: 'startRound', rng })
      dealt.push(wordKey(s.round!.packId, s.round!.word), wordKey(s.round!.packId, s.round!.spyWord))
      s = reducer(s, { type: 'backToSetup' })
    }
    expect(new Set(dealt).size).toBe(dealt.length)
    expect(s.usedWords).toHaveLength(60)
    expect(reducer(s, { type: 'resetUsedWords' }).usedWords).toEqual([])
  })

  it('starts a fresh cycle once every word is used', () => {
    const all = PACKS.flatMap((p) => p.words.map((w) => wordKey(p.id, w.id)))
    expect(availableWords(PACKS, new Set(all))).toEqual([])
    let s = players.reduce<GameState>(
      (st, p) => reducer(st, { type: 'addPlayer', name: p.name, id: p.id }),
      { ...initialState, usedWords: all },
    )
    s = reducer(s, { type: 'startRound', rng: seeded(8) })
    expect(s.phase).toBe('reveal')
    expect(s.usedWords).toHaveLength(2)
  })

  it('does not pick a word whose only partners are used up', () => {
    const pack = PACKS[0]
    const word = pack.words[0]
    const mates = pack.words.filter((w) => w.group === word.group && w.id !== word.id)
    const used = new Set(mates.map((m) => wordKey(pack.id, m.id)))
    const ids = availableWords([pack], used).map((p) => p.word.id)
    expect(ids).not.toContain(word.id)
  })
})

describe('defaults', () => {
  it('has no time limit by default', () => {
    expect(DEFAULT_SETTINGS.minutes).toBe(UNLIMITED_MINUTES)
    expect(startRound(makePlayers(3), DEFAULT_SETTINGS, PACKS, seeded(1)).untimed).toBe(true)
  })
})

describe('secret vote (one phone, passed round)', () => {
  /** A 5-player round in the vote phase. */
  function atVote(seed: number): GameState {
    let s = makePlayers(5).reduce<GameState>(
      (acc, p) => reducer(acc, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )
    s = reducer(s, { type: 'startRound', rng: seeded(seed) })
    for (let i = 0; i < 5; i++) s = reducer(s, { type: 'nextReveal' })
    return reducer(s, { type: 'goToVote', now: 0 })
  }
  /** Each player still in votes in turn, for pick(voter). */
  function everyoneVotes(s: GameState, pick: (voter: string) => string, now = 1000): GameState {
    for (let voter = nextVoter(s.players, s.round!); voter; voter = s.phase === 'vote' ? nextVoter(s.players, s.round!) : null) {
      const next = reducer(s, { type: 'castVote', voter: voter.id, target: pick(voter.id), now })
      expect(next).not.toBe(s)
      s = next
      if (s.round!.reveal?.at === now) break // counted
    }
    return s
  }

  it('is the default vote mode', () => {
    expect(initialState.settings.voteMode).toBe('secret')
  })

  it('takes votes in speaking order, and only for someone else still in', () => {
    const s = atVote(21)
    const [first, second] = s.round!.speakOrder
    expect(nextVoter(s.players, s.round!)!.id).toBe(first)
    expect(reducer(s, { type: 'castVote', voter: second, target: first, now: 1 })).toBe(s) // not their turn
    expect(reducer(s, { type: 'castVote', voter: first, target: first, now: 1 })).toBe(s) // self
    expect(reducer(s, { type: 'castVote', voter: first, target: 'ghost', now: 1 })).toBe(s)
    const next = reducer(s, { type: 'castVote', voter: first, target: second, now: 1 })
    expect(next.round!.votes).toEqual({ [first]: second })
    expect(next.phase).toBe('vote')
    expect(nextVoter(next.players, next.round!)!.id).toBe(second)
    // Starting over clears the votes so far.
    const again = reducer(next, { type: 'restartVotes' })
    expect(again.round!.votes).toEqual({})
    expect(nextVoter(again.players, again.round!)!.id).toBe(first)
  })

  it('counts once everyone has voted, keeps the ballots and plays the show', () => {
    const s = atVote(22)
    const spy = s.round!.spyIds[0]
    const scapegoat = s.round!.speakOrder.find((id) => id !== spy)!
    // Everyone votes for the spy; the spy votes for an agent.
    const done = everyoneVotes(s, (voter) => (voter === spy ? scapegoat : spy), 5000)
    expect(done.phase).toBe('results')
    expect(done.round!.winner).toBe('agents')
    expect(done.round!.eliminations).toEqual([{ id: spy, votes: 4, tally: { [spy]: 4, [scapegoat]: 1 }, at: 5000 }])
    expect(done.round!.ballots).toHaveLength(1)
    expect(done.round!.ballots![0]).toContainEqual({ voter: spy, target: scapegoat })
    expect(done.round!.votes).toEqual({})
    const reveal = done.round!.reveal!
    expect(reveal).toMatchObject({ outId: spy, tie: null, at: 5000 })
    expect([...reveal.ballots].sort()).toEqual([spy, spy, spy, spy, scapegoat].sort())
  })

  it('on a tie, everyone votes again and both counts are kept', () => {
    const s = atVote(23)
    const order = s.round!.speakOrder
    const [a, b] = order
    // 2 for a, 2 for b, 1 for someone else → tie.
    const picks: Record<string, string> = { [order[0]]: b, [order[1]]: a, [order[2]]: a, [order[3]]: b, [order[4]]: order[2] }
    const tied = everyoneVotes(s, (v) => picks[v], 2000)
    expect(tied.phase).toBe('vote')
    expect(tied.round!.eliminations).toEqual([])
    expect(tied.round!.reveal).toMatchObject({ outId: null, at: 2000 })
    expect([...tied.round!.reveal!.tie!].sort()).toEqual([a, b].sort())
    expect(tied.round!.votes).toEqual({})
    expect(nextVoter(tied.players, tied.round!)!.id).toBe(order[0])

    const done = everyoneVotes(tied, (v) => (v === a ? b : a), 3000)
    expect(done.phase).not.toBe('vote')
    expect(done.round!.eliminations.map((e) => e.id)).toEqual([a])
    expect(done.round!.ballots).toHaveLength(2)
  })

  it('voted-out players no longer vote; going back to discuss drops the votes', () => {
    let s = atVote(24)
    const spy = s.round!.spyIds[0]
    const agent = s.round!.speakOrder.find((id) => id !== spy)!
    s = everyoneVotes(s, (v) => (v === agent ? spy : agent))
    expect(s.phase).toBe('out')
    s = reducer(s, { type: 'continueRound' })
    expect(s.round!.reveal).toBeNull()
    s = reducer(s, { type: 'goToVote', now: 0 })
    const first = nextVoter(s.players, s.round!)!
    expect(first.id).not.toBe(agent)
    expect(reducer(s, { type: 'castVote', voter: first.id, target: agent, now: 1 })).toBe(s)
    const target = s.round!.speakOrder.find((id) => id !== agent && id !== first.id)!
    s = reducer(s, { type: 'castVote', voter: first.id, target, now: 1 })
    s = reducer(s, { type: 'backToDiscussion' })
    expect(s.phase).toBe('discuss')
    expect(s.round!.votes).toEqual({})
  })
})

describe('spy rotation', () => {
  const withPlayers = (n: number): GameState =>
    makePlayers(n).reduce<GameState>(
      (s, p) => reducer(s, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )

  /** Plays `rounds` rounds of picking; returns how often a spy repeated and each player's spy count. */
  function simulate(n: number, spyCount: number, rounds: number, seed: number) {
    const players = makePlayers(n)
    const rng = seeded(seed)
    let history = recordSpies(undefined, [])
    let repeats = 0
    for (let i = 0; i < rounds; i++) {
      const spies = pickSpies(players, spyCount, rng, history)
      expect(new Set(spies).size).toBe(spyCount)
      if (spies.some((id) => history.last.includes(id))) repeats++
      history = recordSpies(history, spies, players.map((p) => p.id))
    }
    return { repeats, counts: players.map((p) => history.counts[p.id] ?? 0) }
  }

  it('makes last round’s spy less likely, but never impossible', () => {
    const players = makePlayers(5)
    const w = spyWeights(players, { last: ['p1'], counts: { p1: 1, p2: 1, p3: 1, p4: 1, p5: 1 } })
    expect(w).toEqual([0.25, 1, 1, 1, 1])
  })

  it('makes players who were spy more often less likely', () => {
    const w = spyWeights(makePlayers(3), { last: [], counts: { p1: 0, p2: 1, p3: 2 } })
    expect(w).toEqual([1, 0.5, 0.25])
  })

  it('counts a newcomer as the least-picked player, not favoured above everyone', () => {
    const w = spyWeights(makePlayers(3), { last: [], counts: { p1: 2, p2: 3 } })
    expect(w).toEqual([1, 0.5, 1])
  })

  it('favours players who played but were never spy over last round’s spies', () => {
    const players = makePlayers(6)
    const history = recordSpies(undefined, ['p1', 'p2'], players.map((p) => p.id))
    expect(history.counts).toEqual({ p1: 1, p2: 1, p3: 0, p4: 0, p5: 0, p6: 0 })
    // Last round's spies: ¼ for being spy last round, ½ for one more turn than the fewest.
    expect(spyWeights(players, history)).toEqual([0.125, 0.125, 1, 1, 1, 1])
  })

  it('treats everyone the same with no history', () => {
    expect(spyWeights(makePlayers(4))).toEqual([1, 1, 1, 1])
  })

  it('repeats a spy only rarely, yet sometimes', () => {
    const { repeats } = simulate(4, 1, 1000, 13)
    expect(repeats).toBeGreaterThan(0)
    expect(repeats).toBeLessThan(150) // plain random would repeat ~250 times in 1000 rounds
  })

  it('evens out spy turns over a long night', () => {
    for (const [n, spies] of [[3, 1], [5, 1], [6, 2], [12, 5]]) {
      const { counts } = simulate(n, spies, 300, n * 7)
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(3)
    }
  })

  it('offline: records spies each round and keeps them after going back to setup', () => {
    let s = withPlayers(4)
    s = reducer(s, { type: 'startRound', rng: seeded(21) })
    const first = s.round!.spyIds
    s = reducer(s, { type: 'backToSetup' })
    expect(s.spyHistory!.last).toEqual(first)
    s = reducer(s, { type: 'startRound', rng: seeded(22) })
    const total = Object.values(s.spyHistory!.counts).reduce((a, b) => a + b, 0)
    expect(total).toBe(2)
    expect(s.spyHistory!.last).toEqual(s.round!.spyIds)
  })

  it('offline: resetting scores evens out spy turns again but remembers the last spy', () => {
    let s = reducer(withPlayers(4), { type: 'startRound', rng: seeded(3) })
    s = reducer(s, { type: 'resetScores' })
    expect(s.spyHistory).toEqual({ last: s.round!.spyIds, counts: {} })
  })

  it('offline: saves without spy history still deal', () => {
    const s = reducer({ ...withPlayers(3), spyHistory: undefined }, { type: 'startRound', rng: seeded(1) })
    expect(s.round!.spyIds).toHaveLength(1)
    expect(s.spyHistory!.counts[s.round!.spyIds[0]]).toBe(1)
  })
})

describe('new words (someone already knows them)', () => {
  const withPlayers = (n: number): GameState =>
    makePlayers(n).reduce<GameState>(
      (s, p) => reducer(s, { type: 'addPlayer', name: p.name, id: p.id }),
      initialState,
    )

  it('cancels the round and deals unplayed words, undoing its spy pick', () => {
    let s = reducer(withPlayers(4), { type: 'startRound', rng: seeded(4) })
    s = reducer(s, { type: 'nextReveal' })
    const old = s.round!
    s = reducer(s, { type: 'newWords', rng: seeded(9) })
    expect(s.phase).toBe('reveal')
    expect(s.round!.revealIndex).toBe(0)
    // The known words stay played, so they don't come back.
    const oldKeys = [wordKey(old.packId, old.word), wordKey(old.packId, old.spyWord)]
    const newKeys = [wordKey(s.round!.packId, s.round!.word), wordKey(s.round!.packId, s.round!.spyWord)]
    expect(s.usedWords).toEqual(expect.arrayContaining([...oldKeys, ...newKeys]))
    expect(newKeys.some((k) => oldKeys.includes(k))).toBe(false)
    // Spy turns count only the new deal; nobody scores.
    expect(s.round!.spyHistoryBefore).toEqual(old.spyHistoryBefore)
    expect(Object.values(s.spyHistory!.counts).reduce((a, b) => a + b, 0)).toBe(1)
    expect(s.spyHistory!.last).toEqual(s.round!.spyIds)
    expect(s.players.every((p) => p.score === 0)).toBe(true)
  })

  it('works while describing, but not once someone is voted out', () => {
    let s = reducer(withPlayers(4), { type: 'startRound', rng: seeded(4) })
    for (let i = 0; i < 4; i++) s = reducer(s, { type: 'nextReveal' })
    expect(s.phase).toBe('discuss')
    expect(reducer(s, { type: 'newWords', rng: seeded(1) }).phase).toBe('reveal')
    s = reducer(s, { type: 'goToVote', now: 0 })
    expect(reducer(s, { type: 'newWords' })).toBe(s)
    const agent = s.players.find((p) => !s.round!.spyIds.includes(p.id))!
    s = reducer(s, { type: 'backToDiscussion' })
    s = { ...s, round: { ...s.round!, eliminations: [{ id: agent.id, votes: 3 }] } }
    expect(reducer(s, { type: 'newWords' })).toBe(s)
  })
})
