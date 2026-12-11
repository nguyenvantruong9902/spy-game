import { describe, expect, it } from 'vitest'
import { canTalk, type ClientMsg } from '../src/online/protocol'
import { applyMessage, botsAct, newGame, parseClientMsg, roundPlayers, viewFor, wordsListOf, type OnlineGame } from './onlineGame'

/** Deterministic PRNG (mulberry32). */
function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hoa']
const ids = (n: number) => NAMES.slice(0, n).map((_, i) => `player-${i + 1}`)

/** Sends a message and expects it to succeed. */
function send(game: OnlineGame, from: string, msg: ClientMsg, online: string[] = [], used: string[] = []) {
  const out = applyMessage(game, msg, { from, now: 1_000, online: new Set(online), used, rng: seeded(7) })
  if (!out.ok) throw new Error(`${msg.type} from ${from} failed: ${out.error}`)
  return out
}
function error(game: OnlineGame, from: string, msg: ClientMsg) {
  const out = applyMessage(game, msg, { from, now: 1_000, online: new Set(), used: [] })
  return out.ok ? null : out.error
}

/** A room with n players; the first one created it and is host. */
function lobby(n: number): OnlineGame {
  let g = newGame('ROOM1')
  ids(n).forEach((id, i) => {
    g = send(g, id, { type: 'join', name: NAMES[i], create: i === 0 }).game
  })
  return g
}

/** n players dealt into a round and done revealing. */
function discussing(n: number): OnlineGame {
  let g = send(lobby(n), 'player-1', { type: 'start' }).game
  for (const id of ids(n)) g = send(g, id, { type: 'seen' }).game
  return g
}

describe('joining', () => {
  it('makes the creator host and lets others join by code', () => {
    const g = lobby(3)
    expect(g.hostId).toBe('player-1')
    expect(g.players.map((p) => p.name)).toEqual(['An', 'Bình', 'Chi'])
  })

  it("deals around the creator's own played-words list, which later joiners can't change", () => {
    let g = send(newGame('ROOM1'), 'player-1', { type: 'join', name: 'An', create: true, words: 'MYLIST' }).game
    expect(wordsListOf(g)).toBe('MYLIST')
    g = send(g, 'player-2', { type: 'join', name: 'Bình', create: false, words: 'OTHER1' }).game
    g = send(g, 'player-1', { type: 'join', name: 'An Nguyễn', create: false, words: 'OTHER2' }).game
    expect(wordsListOf(g)).toBe('MYLIST')
  })

  it('falls back to the room code without a valid list code', () => {
    expect(wordsListOf(lobby(1))).toBe('ROOM1')
    const bad = send(newGame('ROOM1'), 'player-1', { type: 'join', name: 'An', create: true, words: '../x' }).game
    expect(wordsListOf(bad)).toBe('ROOM1')
    expect(parseClientMsg({ type: 'join', name: 'An', create: true, words: 'MYLIST' })).toEqual({
      type: 'join', name: 'An', create: true, words: 'MYLIST',
    })
  })

  it('never deals words the list has already played', () => {
    const g = lobby(3)
    const first = send(g, 'player-1', { type: 'start' })
    const used = first.used!
    for (let i = 0; i < 20; i++) {
      const next = send(g, 'player-1', { type: 'start' }, [], used)
      const round = next.game.round!
      expect(used).not.toContain(`${round.packId}/${round.word}`)
      expect(used).not.toContain(`${round.packId}/${round.spyWord}`)
      used.push(`${round.packId}/${round.word}`, `${round.packId}/${round.spyWord}`)
    }
  })

  it('refuses a missing room, a taken name and a bad name', () => {
    expect(error(newGame('X'), 'p1-aaaaa', { type: 'join', name: 'An', create: false })).toBe('not-found')
    expect(error(lobby(1), 'other-id', { type: 'join', name: ' an ', create: false })).toBe('name-taken')
    expect(error(lobby(1), 'other-id', { type: 'join', name: '   ', create: false })).toBe('bad-name')
  })

  it('lets a returning phone rejoin under the same id (and rename)', () => {
    const g = send(lobby(2), 'player-2', { type: 'join', name: 'Bé Bình', create: false }).game
    expect(g.players).toHaveLength(2)
    expect(g.players[1].name).toBe('Bé Bình')
  })

  it('adds players who join mid-round, dealt in from the next round', () => {
    const g = send(discussing(3), 'late-player', { type: 'join', name: 'Hoa', create: false }).game
    expect(g.players).toHaveLength(4)
    expect(roundPlayers(g)).toHaveLength(3)
    expect(viewFor(g, 'late-player', new Set()).round!.myWord).toBeNull()
  })
})

describe('host controls', () => {
  it('only the host changes settings, kicks and starts', () => {
    const g = lobby(3)
    expect(error(g, 'player-2', { type: 'settings', spyCount: 1 })).toBe('not-allowed')
    expect(error(g, 'player-2', { type: 'start' })).toBe('not-allowed')
    expect(error(g, 'player-2', { type: 'kick', id: 'player-3' })).toBe('not-allowed')
    const kicked = send(g, 'player-1', { type: 'kick', id: 'player-3' }).game
    expect(kicked.players).toHaveLength(2)
  })

  it('clamps settings to what the table allows', () => {
    const g = send(lobby(3), 'player-1', { type: 'settings', spyCount: 9, minutes: 99 }).game
    expect(g.settings).toEqual({ spyCount: 1, minutes: 15 })
  })

  it('needs 3 players to start', () => {
    expect(error(lobby(2), 'player-1', { type: 'start' })).toBe('not-allowed')
  })

  it('passes hosting on when the host leaves, or when the host is offline', () => {
    const left = send(lobby(3), 'player-1', { type: 'leave' }, ['player-3']).game
    expect(left.hostId).toBe('player-3')
    expect(left.players).toHaveLength(2)
    const claimed = send(lobby(3), 'player-2', { type: 'claimHost' }, ['player-2']).game
    expect(claimed.hostId).toBe('player-2')
    const refused = applyMessage(lobby(3), { type: 'claimHost' }, {
      from: 'player-2',
      now: 0,
      online: new Set(['player-1', 'player-2']),
      used: [],
    })
    expect(refused.ok).toBe(false) // not while the host is online
  })
})

describe('a round', () => {
  it('shows each phone only its own word, and nobody the spies', () => {
    const g = send(lobby(4), 'player-1', { type: 'start' }).game
    const spy = g.round!.spyIds[0]
    for (const id of ids(4)) {
      const view = viewFor(g, id, new Set())
      expect(view.round!.myWord).toBe(id === spy ? g.round!.spyWord : g.round!.word)
      expect(view.round!.result).toBeNull()
      expect(JSON.stringify(view)).not.toContain('spyIds')
    }
  })

  it('records the two dealt words as played', () => {
    const out = send(lobby(3), 'player-1', { type: 'start' }, [], ['food-1/pho'])
    expect(out.used).toHaveLength(3)
    expect(out.used![0]).toBe('food-1/pho')
  })

  it('moves to discussion once everyone has seen their word', () => {
    let g = send(lobby(3), 'player-1', { type: 'start' }).game
    g = send(g, 'player-1', { type: 'seen' }).game
    g = send(g, 'player-2', { type: 'seen' }).game
    expect(g.phase).toBe('reveal')
    g = send(g, 'player-3', { type: 'seen' }).game
    expect(g.phase).toBe('discuss')
  })

  it('lets anyone mark who has spoken; the host shuffles and opens the vote', () => {
    let g = discussing(3)
    g = send(g, 'player-2', { type: 'spoke', id: 'player-1' }).game
    expect(g.spoken).toEqual(['player-1'])
    g = send(g, 'player-1', { type: 'shuffle' }).game
    expect(g.spoken).toEqual([])
    expect(error(g, 'player-2', { type: 'toVote' })).toBe('not-allowed')
    g = send(g, 'player-1', { type: 'toVote' }).game
    expect(g.phase).toBe('vote')
  })
})

describe('voting', () => {
  /** 5 players, 1 spy, in the vote phase. */
  function atVote(): { g: OnlineGame; spy: string; agents: string[] } {
    const g = send(discussing(5), 'player-1', { type: 'toVote' }).game
    const spy = g.round!.spyIds[0]
    return { g, spy, agents: ids(5).filter((id) => id !== spy) }
  }

  it('keeps votes secret until everyone has voted, then removes the leader', () => {
    let { g } = atVote()
    const { spy, agents } = atVote()
    g = send(g, agents[0], { type: 'vote', target: agents[1] }).game
    const view = viewFor(g, agents[2], new Set())
    expect(view.round!.voted).toEqual([agents[0]])
    expect(view.round!.myVote).toBeNull()
    expect(JSON.stringify(view)).not.toContain(`"${agents[1]}":`) // no tally sent
    // Everyone else votes for agents[1]: 4 votes, an agent is out → 3 agents vs 1 spy, play on.
    for (const id of [agents[2], agents[3], spy, agents[1]]) {
      g = send(g, id, { type: 'vote', target: id === agents[1] ? agents[0] : agents[1] }).game
    }
    expect(g.phase).toBe('out')
    expect(g.round!.eliminations).toEqual([{ id: agents[1], votes: 4 }])
    expect(viewFor(g, spy, new Set()).round!.eliminations[0].spy).toBe(false)
  })

  it('refuses votes for yourself, for players out, and from players out', () => {
    const { g, agents } = atVote()
    expect(error(g, agents[0], { type: 'vote', target: agents[0] })).toBe('not-allowed')
    expect(error(g, agents[0], { type: 'vote', target: 'nobody' })).toBe('not-allowed')
  })

  it('makes everyone vote again on a tie', () => {
    const { g: start, spy, agents } = atVote()
    let g = start
    // 2–2 between agents[0] and agents[1], 1 for the spy.
    const plan: [string, string][] = [
      [agents[2], agents[0]],
      [agents[3], agents[0]],
      [agents[0], agents[1]],
      [spy, agents[1]],
      [agents[1], spy],
    ]
    for (const [from, target] of plan) g = send(g, from, { type: 'vote', target }).game
    expect(g.phase).toBe('vote')
    expect([...g.tie!].sort()).toEqual([agents[0], agents[1]].sort())
    expect(g.votes).toEqual({})
  })

  it('agents win and score when the last spy is voted out; players who sat out score nothing', () => {
    const { g: start, spy, agents } = atVote()
    let g = send(start, 'late-player', { type: 'join', name: 'Late', create: false }).game
    for (const id of agents) g = send(g, id, { type: 'vote', target: spy }).game
    g = send(g, spy, { type: 'vote', target: agents[0] }).game
    expect(g.phase).toBe('results')
    expect(g.round!.winner).toBe('agents')
    const score = (id: string) => g.players.find((p) => p.id === id)!.score
    for (const id of agents) expect(score(id)).toBe(1)
    expect(score(spy)).toBe(0)
    expect(score('late-player')).toBe(0)
    const result = viewFor(g, agents[0], new Set()).round!.result!
    expect(result.spyIds).toEqual([spy])
  })

  it('removes nobody until every player still in has voted (no early count)', () => {
    const { g: start, spy, agents } = atVote()
    let g = start
    for (const id of agents) g = send(g, id, { type: 'vote', target: spy }).game
    // Everyone but the spy has voted: still voting, nobody out.
    expect(g.phase).toBe('vote')
    expect(g.round!.eliminations).toEqual([])
    expect(parseClientMsg({ type: 'closeVote' })).toBeNull()
    g = send(g, spy, { type: 'vote', target: agents[0] }).game
    expect(g.phase).toBe('results')
  })

  it('locks a voted-out player out of the discussion (the host can still mark speakers)', () => {
    let { g } = atVote()
    const { spy, agents } = atVote()
    const out = agents.find((id) => id !== 'player-1')!
    for (const id of ids(5).filter((id) => id !== out)) g = send(g, id, { type: 'vote', target: out }).game
    g = send(g, out, { type: 'vote', target: spy }).game
    expect(g.phase).toBe('out')
    g = send(g, 'player-1', { type: 'continue' }).game
    const someone = ids(5).find((id) => id !== out)!
    expect(error(g, out, { type: 'spoke', id: someone })).toBe('not-allowed')
    expect(error(g, out, { type: 'vote', target: someone })).toBe('not-allowed')
    expect(send(g, 'player-1', { type: 'spoke', id: someone }).game.spoken).toEqual([someone])
  })

  it('continues with a fresh discussion after someone is out', () => {
    let { g } = atVote()
    const { spy, agents } = atVote()
    for (const id of [agents[0], agents[1], agents[2], spy]) g = send(g, id, { type: 'vote', target: agents[3] }).game
    g = send(g, agents[3], { type: 'vote', target: agents[0] }).game
    expect(g.phase).toBe('out')
    g = send(g, 'player-1', { type: 'continue' }).game
    expect(g.phase).toBe('discuss')
    expect(g.spoken).toEqual([])
    // The player who is out can't vote any more.
    g = send(g, 'player-1', { type: 'toVote' }).game
    expect(error(g, agents[3], { type: 'vote', target: spy })).toBe('not-allowed')
  })
})

describe('messages from the network', () => {
  it('accepts well-formed messages and drops anything else', () => {
    expect(parseClientMsg({ type: 'vote', target: 'abc' })).toEqual({ type: 'vote', target: 'abc' })
    expect(parseClientMsg({ type: 'vote', target: 5 })).toBeNull()
    expect(parseClientMsg({ type: 'join', name: 'x' })).toBeNull()
    expect(parseClientMsg({ type: 'hack' })).toBeNull()
    expect(parseClientMsg(null)).toBeNull()
    expect(parseClientMsg({ type: 'start', extra: 1 })).toEqual({ type: 'start' })
  })
})

describe('bots (test mode)', () => {
  const ctx = (from: string, testMode = true) => ({ from, now: 1_000, online: new Set<string>(), used: [], rng: seeded(3), testMode })
  /** Host alone plus n bots. */
  function withBots(n: number): OnlineGame {
    let g = lobby(1)
    for (let i = 0; i < n; i++) {
      const out = applyMessage(g, { type: 'addBot' }, ctx('player-1'))
      if (!out.ok) throw new Error(out.error)
      g = out.game
    }
    return g
  }

  it('lets only the host add bots, and only in test mode', () => {
    expect(withBots(2).players.map((p) => p.name)).toEqual(['An', 'Bot 1', 'Bot 2'])
    expect(applyMessage(lobby(1), { type: 'addBot' }, ctx('player-1', false))).toEqual({ ok: false, error: 'not-allowed' })
    expect(applyMessage(lobby(2), { type: 'addBot' }, ctx('player-2'))).toEqual({ ok: false, error: 'not-allowed' })
  })

  it('shows bots online and reuses a removed bot number', () => {
    let g = withBots(2)
    g = send(g, 'player-1', { type: 'kick', id: 'bot-1' }).game
    const out = applyMessage(g, { type: 'addBot' }, ctx('player-1'))
    expect(out.ok && out.game.players.map((p) => p.id)).toEqual(['player-1', 'bot-2', 'bot-1'])
    expect(viewFor(g, 'player-1', new Set(), true).players.find((p) => p.id === 'bot-2')!.online).toBe(true)
  })

  it('see their word and vote by themselves, so one person can play a round', () => {
    let g = send(withBots(3), 'player-1', { type: 'start' }).game
    g = botsAct(g, ctx('player-1'))
    expect(g.seen).toHaveLength(3)
    g = send(g, 'player-1', { type: 'seen' }).game
    expect(g.phase).toBe('discuss')
    g = botsAct(send(g, 'player-1', { type: 'toVote' }).game, ctx('player-1'))
    expect(Object.keys(g.votes).sort()).toEqual(['bot-1', 'bot-2', 'bot-3'])
    const target = g.players.find((p) => p.id !== 'player-1')!.id
    g = send(g, 'player-1', { type: 'vote', target }).game
    // Either someone is out, or a tie cleared the votes for a revote.
    expect(g.phase === 'vote' ? g.tie : g.round!.eliminations).toBeTruthy()
  })

  it('never hands the host role to a bot', () => {
    const g = send(withBots(2), 'player-1', { type: 'leave' }).game
    expect(g.hostId).toBeNull()
  })
})

describe('test words (test mode)', () => {
  const start = (used: string[], testMode: boolean) => {
    const out = applyMessage(lobby(3), { type: 'start' }, { from: 'player-1', now: 1_000, online: new Set(), used, rng: seeded(5), testMode })
    if (!out.ok) throw new Error(out.error)
    return out
  }

  it('deals only from the small test pack', () => {
    for (let i = 0; i < 5; i++) expect(start([], true).game.round!.packId).toBe('test')
    expect(start([], false).game.round!.packId).not.toBe('test')
  })

  it('runs out after a few rounds and starts over without forgetting real words', () => {
    let used = ['food-1/pho']
    const rounds = new Set<number>()
    for (let i = 0; i < 10; i++) {
      used = start(used, true).used!
      rounds.add(used.filter((k) => k.startsWith('test/')).length)
    }
    expect(used).toContain('food-1/pho')
    // Test words were cleared at least once (the count went back down to 2).
    expect([...rounds]).toContain(2)
    expect(Math.max(...rounds)).toBeLessThanOrEqual(8)
  })
})

describe('removing offline players during a round', () => {
  const online = (ids: string[]) => ({ now: 1_000, online: new Set(ids), used: [], rng: seeded(3) })
  const discussingWithSpy = () => {
    const g = discussing(5)
    const spy = g.round!.spyIds[0]
    return { g, spy, agents: ids(5).filter((id) => id !== spy && id !== 'player-1') }
  }

  it('lets only the host remove a player who is offline', () => {
    const { g, agents } = discussingWithSpy()
    const away = agents[0]
    const everyoneElse = ids(5).filter((id) => id !== away)
    const msg = { type: 'removeOffline', id: away } as const
    // Not the host, or the player is still online → refused.
    expect(applyMessage(g, msg, { from: agents[1], ...online(everyoneElse) }).ok).toBe(false)
    expect(applyMessage(g, msg, { from: 'player-1', ...online(ids(5)) }).ok).toBe(false)
    const out = applyMessage(g, msg, { from: 'player-1', ...online(everyoneElse) })
    expect(out.ok && out.game.phase).toBe('out')
    expect(out.ok && out.game.round!.eliminations).toEqual([{ id: away, votes: 0, left: true }])
  })

  it('ends the round when the offline player was the last spy', () => {
    const { g, spy } = discussingWithSpy()
    expect(spy).not.toBe('player-1') // the host can't remove themselves (fixed seed)
    const out = applyMessage(g, { type: 'removeOffline', id: spy }, { from: 'player-1', ...online(['player-1']) })
    expect(out.ok && out.game.phase).toBe('results')
    expect(out.ok && out.game.round!.reason).toBe('spies-caught')
  })

  it('lets the vote finish without them', () => {
    let { g } = discussingWithSpy()
    const { spy, agents } = discussingWithSpy()
    g = send(g, 'player-1', { type: 'toVote' }).game
    const away = agents[0]
    // Everyone but the offline player votes for another agent: nobody is counted yet.
    const target = agents[1]
    for (const id of ids(5).filter((id) => id !== away)) {
      g = send(g, id, { type: 'vote', target: id === target ? spy : target }).game
    }
    expect(g.phase).toBe('vote')
    const out = applyMessage(g, { type: 'removeOffline', id: away }, { from: 'player-1', ...online(['player-1']) })
    expect(out.ok && out.game.phase).toBe('out')
  })
})

describe('voice chat', () => {
  it('lists who is in voice, and lets voted-out players only listen until the round ends', () => {
    let g = discussing(5)
    const spy = g.round!.spyIds[0]
    const out = ids(5).find((id) => id !== spy && id !== 'player-1')!
    const voice = [{ id: out, muted: false }, { id: 'gone', muted: true }]
    expect(viewFor(g, 'player-1', new Set(), false, voice).voice).toEqual([{ id: out, muted: false }])
    expect(canTalk(viewFor(g, out, new Set()), out)).toBe(true)
    g = send(g, 'player-1', { type: 'toVote' }).game
    for (const id of ids(5)) g = send(g, id, { type: 'vote', target: id === out ? spy : out }).game
    expect(canTalk(viewFor(g, out, new Set()), out)).toBe(false)
    expect(canTalk(viewFor(g, out, new Set()), 'player-1')).toBe(true)
    g = send(g, 'player-1', { type: 'toLobby' }).game
    expect(canTalk(viewFor(g, out, new Set()), out)).toBe(true)
  })
})

describe('vote reveal', () => {
  it('sends a show for each count: anonymous ballots now, who voted for whom only at the end', () => {
    let { g } = (() => {
      const start = send(discussing(5), 'player-1', { type: 'toVote' }).game
      return { g: start }
    })()
    const spy = g.round!.spyIds[0]
    const agents = ids(5).filter((id) => id !== spy)
    for (const id of agents) g = send(g, id, { type: 'vote', target: spy }).game
    g = send(g, spy, { type: 'vote', target: agents[0] }).game
    expect(g.phase).toBe('results')
    const view = viewFor(g, agents[1], new Set()).round!
    expect(view.reveal).toMatchObject({ at: 1_000, outId: spy, tie: null })
    expect([...view.reveal!.ballots].sort()).toEqual([...agents.map(() => spy), agents[0]].sort())
    expect(JSON.stringify(view.reveal)).not.toContain('voter')
    expect(view.ballots![0]).toContainEqual({ voter: spy, target: agents[0] })
  })

  it('shows a tie as a face-off and keeps ballots secret mid-round', () => {
    let g = send(discussing(4), 'player-1', { type: 'toVote' }).game
    const [a, b, c, d] = ids(4)
    g = send(g, a, { type: 'vote', target: b }).game
    g = send(g, b, { type: 'vote', target: a }).game
    g = send(g, c, { type: 'vote', target: b }).game
    g = send(g, d, { type: 'vote', target: a }).game
    const view = viewFor(g, c, new Set()).round!
    expect(view.reveal).toMatchObject({ outId: null })
    expect([...view.reveal!.tie!].sort()).toEqual([a, b].sort())
    expect(view.ballots).toBeNull()
    expect(g.ballots).toHaveLength(1)
  })
})

describe('spy rotation', () => {
  it('keeps the room’s spy history across rounds and the lobby', () => {
    let g = send(lobby(4), 'player-1', { type: 'start' }).game
    const first = g.round!.spyIds
    // Everyone who played is recorded: 1 for the spy, 0 for the others.
    expect(g.spyHistory).toEqual({ last: first, counts: { ...Object.fromEntries(ids(4).map((id) => [id, 0])), [first[0]]: 1 } })
    g = send(g, 'player-1', { type: 'toLobby' }).game
    expect(g.spyHistory!.last).toEqual(first)
    g = send(g, 'player-1', { type: 'start' }).game
    expect(Object.values(g.spyHistory!.counts).reduce((a, b) => a + b, 0)).toBe(2)
  })

  it('rooms saved without spy history still deal, and phones never see it', () => {
    const old: OnlineGame = { ...lobby(3), spyHistory: undefined }
    const g = send(old, 'player-1', { type: 'start' }).game
    expect(g.spyHistory!.last).toEqual(g.round!.spyIds)
    for (const id of ids(3)) {
      expect(JSON.stringify(viewFor(g, id, new Set()))).not.toContain('spyHistory')
    }
  })
})

describe('new words (someone already knows them)', () => {
  it('host deals new unplayed words before any vote; the old ones stay played', () => {
    const first = send(lobby(4), 'player-1', { type: 'start' })
    const old = first.game.round!
    const out = send(discussing(4), 'player-1', { type: 'newWords' }, [], first.used)
    expect(out.game.phase).toBe('reveal')
    expect(out.game.seen).toEqual([])
    expect(out.used).toEqual(expect.arrayContaining(first.used!))
    expect(out.game.round!.word).not.toBe(old.word)
    // Only the new deal counts as a spy turn.
    expect(Object.values(out.game.spyHistory!.counts).reduce((a, b) => a + b, 0)).toBe(1)
    for (const id of ids(4)) {
      expect(JSON.stringify(viewFor(out.game, id, new Set()))).not.toContain('spyHistory')
    }
  })

  it('only the host, and not after voting starts', () => {
    const g = discussing(4)
    expect(error(g, 'player-2', { type: 'newWords' })).toBe('not-allowed')
    const voting = send(g, 'player-1', { type: 'toVote' }).game
    expect(error(voting, 'player-1', { type: 'newWords' })).toBe('not-allowed')
    expect(parseClientMsg({ type: 'newWords' })).toEqual({ type: 'newWords' })
  })
})
