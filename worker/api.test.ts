import { beforeEach, describe, expect, it } from 'vitest'
import { handleApi, MAX_WORDS_PER_ROOM } from './api'
import { MemoryStore } from './store'

let store: MemoryStore
const url = (path: string) => `https://spy.example${path}`
const call = (method: string, path: string, body?: unknown) =>
  handleApi(
    new Request(url(path), {
      method,
      ...(body !== undefined && {
        headers: { 'Content-Type': 'application/json' },
        body: typeof body === 'string' ? body : JSON.stringify(body),
      }),
    }),
    store,
  )
const words = async (room: string) => ((await (await call('GET', `/api/rooms/${room}/words`)).json()) as {
  room: string
  count: number
  words: { key: string; vi: string; en: string }[]
})

beforeEach(() => {
  store = new MemoryStore()
})

describe('room API', () => {
  it('starts empty', async () => {
    expect(await words('K7QD2M')).toEqual({ room: 'K7QD2M', count: 0, words: [] })
  })

  it('adds words with readable names, ignoring duplicates', async () => {
    expect((await call('POST', '/api/rooms/K7QD2M/words', { keys: ['food-1/pho'] })).status).toBe(204)
    await call('POST', '/api/rooms/K7QD2M/words', { keys: ['animals-1/cat', 'food-1/pho'] })
    const res = await words('K7QD2M')
    expect(res.count).toBe(2)
    expect(res.words).toEqual([
      { key: 'food-1/pho', vi: 'Phở', en: 'Pho' },
      { key: 'animals-1/cat', vi: 'Con mèo', en: 'Cat' },
    ])
  })

  it('replaces the whole list with PUT', async () => {
    await call('POST', '/api/rooms/K7QD2M/words', { keys: ['food-1/pho', 'animals-1/cat'] })
    await call('PUT', '/api/rooms/K7QD2M/words', { keys: ['jobs-1/chef'] })
    expect((await words('K7QD2M')).words.map((w) => w.key)).toEqual(['jobs-1/chef'])
    await call('PUT', '/api/rooms/K7QD2M/words', { keys: [] })
    expect((await words('K7QD2M')).count).toBe(0)
  })

  it('keeps rooms separate, and treats codes case-insensitively', async () => {
    await call('POST', '/api/rooms/aaaa/words', { keys: ['food-1/pho'] })
    await call('POST', '/api/rooms/BBBB/words', { keys: ['animals-1/cat'] })
    expect((await words('AAAA')).words.map((w) => w.key)).toEqual(['food-1/pho'])
    expect((await words('bbbb')).words.map((w) => w.key)).toEqual(['animals-1/cat'])
  })

  it('rejects bad input and leaves the list alone', async () => {
    await call('POST', '/api/rooms/K7QD2M/words', { keys: ['food-1/pho'] })
    for (const body of [{ keys: 'nope' }, { keys: [5] }, { keys: ['../etc'] }, { keys: ['UPPER/case'] }, { words: [] }, '{broken']) {
      expect((await call('POST', '/api/rooms/K7QD2M/words', body)).status).toBe(400)
    }
    expect((await call('PUT', '/api/rooms/K7QD2M/words', { keys: [''] })).status).toBe(400)
    expect((await words('K7QD2M')).words.map((w) => w.key)).toEqual(['food-1/pho'])
  })

  it('caps how many words a room can hold', async () => {
    const many = Array.from({ length: MAX_WORDS_PER_ROOM }, (_, i) => `p/w${i}`)
    expect((await call('PUT', '/api/rooms/K7QD2M/words', { keys: many })).status).toBe(204)
    expect((await call('POST', '/api/rooms/K7QD2M/words', { keys: ['p/one-more'] })).status).toBe(413)
  })

  it('answers unknown paths and methods properly', async () => {
    expect((await call('GET', '/api/rooms/ab/words')).status).toBe(404) // code too short
    expect((await call('GET', '/api/rooms/ABCD/other')).status).toBe(404)
    expect((await call('GET', '/api/nothing')).status).toBe(404)
    const del = await call('DELETE', '/api/rooms/ABCD/words')
    expect(del.status).toBe(405)
    expect(del.headers.get('Allow')).toBe('GET, POST, PUT')
  })
})
