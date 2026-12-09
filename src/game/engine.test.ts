import { describe, expect, it } from 'vitest'
import { getPack, PACK_TYPES, PACKS, TOTAL_WORDS, wordName } from '../data/packs'
import {
  accuse,
  applyScores,
  availableWords,
  CANDIDATE_COUNT,
  createPlayer,
  DEFAULT_SETTINGS,
  guessWord,
  maxSpies,
  pauseTimer,
  pickWord,
  remainingMs,
  shuffle,
  startRound,
  startTimer,
  UNLIMITED_MINUTES,
  wordKey,
} from './engine'
import { initialState, reducer } from './reducer'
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

  it('offers distinct guess options from the same pack: agents’ word in, spy’s own word out', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const round = startRound(makePlayers(4), DEFAULT_SETTINGS, PACKS, seeded(seed))
      const packIds = new Set(getPack(round.packId)!.words.map((w) => w.id))
      expect(round.candidates).toHaveLength(CANDIDATE_COUNT)
      expect(new Set(round.candidates).size).toBe(CANDIDATE_COUNT)
      expect(round.candidates).toContain(round.word)
      expect(round.candidates).not.toContain(round.spyWord)
      for (const id of round.candidates) expect(packIds.has(id)).toBe(true)
    }
  })

  it('includes the remaining near-meaning words as tricky guess options', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const round = startRound(makePlayers(4), DEFAULT_SETTINGS, PACKS, seeded(seed))
      const words = getPack(round.packId)!.words
      const group = words.find((w) => w.id === round.word)!.group
      const siblings = words.filter((w) => w.group === group && w.id !== round.word && w.id !== round.spyWord)
      for (const s of siblings) expect(round.candidates).toContain(s.id)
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

describe('accuse / guess / scores', () => {
  const players = makePlayers(4)
  const round = startRound(players, DEFAULT_SETTINGS, PACKS, seeded(9))
  const spyId = round.spyIds[0]
  const agentId = players.find((p) => p.id !== spyId)!.id

  it('accusing an agent lets the spies win', () => {
    const r = accuse(round, agentId)
    expect(r.winner).toBe('spies')
    expect(r.reason).toBe('wrong-accusation')
    const scored = applyScores(players, r)
    expect(scored.find((p) => p.id === spyId)!.score).toBe(2)
    expect(scored.find((p) => p.id === agentId)!.score).toBe(0)
  })

  it('caught spy who guesses right wins', () => {
    const r = guessWord(accuse(round, spyId), round.word)
    expect(r.winner).toBe('spies')
    expect(r.reason).toBe('spy-guessed')
  })

  it('caught spy who guesses wrong loses; agents score', () => {
    const wrong = round.candidates.find((w) => w !== round.word)!
    const caught = accuse(round, spyId)
    expect(caught.winner).toBeNull()
    const r = guessWord(caught, wrong)
    expect(r.winner).toBe('agents')
    const scored = applyScores(players, r)
    expect(scored.filter((p) => p.score === 1)).toHaveLength(3)
    expect(scored.find((p) => p.id === spyId)!.score).toBe(0)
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

  it('runs a full round: setup → reveal → discuss → vote → guess → results', () => {
    let s = reducer(withPlayers(3), { type: 'startRound', rng: seeded(5) })
    expect(s.phase).toBe('reveal')
    for (let i = 0; i < 3; i++) s = reducer(s, { type: 'nextReveal' })
    expect(s.phase).toBe('discuss')
    s = reducer(s, { type: 'startTimer', now: 0 })
    s = reducer(s, { type: 'goToVote', now: 10_000 })
    expect(s.phase).toBe('vote')
    expect(s.round!.endsAt).toBeNull()
    s = reducer(s, { type: 'accuse', playerId: s.round!.spyIds[0] })
    expect(s.phase).toBe('guess')
    s = reducer(s, { type: 'guess', word: s.round!.word })
    expect(s.phase).toBe('results')
    expect(s.round!.winner).toBe('spies')
    expect(s.players.reduce((sum, p) => sum + p.score, 0)).toBe(2)

    s = reducer(s, { type: 'startRound', rng: seeded(6) })
    expect(s.phase).toBe('reveal')
    expect(s.players.reduce((sum, p) => sum + p.score, 0)).toBe(2) // scores carry over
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

    it('puts every word in a group of 2+ near-meaning words', () => {
      const sizes = new Map<number, number>()
      for (const w of pack.words) sizes.set(w.group, (sizes.get(w.group) ?? 0) + 1)
      const lonely = pack.words.filter((w) => sizes.get(w.group)! < 2).map((w) => w.id)
      expect(lonely).toEqual([])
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
