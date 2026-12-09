import { wordName } from '../src/data/packs'
import type { Store } from './store'

/**
 * Room API: each room (group) has its own list of played words.
 *
 *   GET  /api/rooms/:code/words              → { room, count, words: [{ key, vi, en }] }  (readable in a browser)
 *   POST /api/rooms/:code/words  { keys }    → adds keys, so devices never overwrite each other
 *   PUT  /api/rooms/:code/words  { keys }    → replaces the list (reset, or a new cycle once all words are used)
 */

const ROUTE = /^\/api\/rooms\/([A-Za-z0-9]{4,8})\/words\/?$/
/** "packId/wordId", e.g. "food-1/pho" or "objects-2/rubik-s-cube". */
const KEY = /^[a-z0-9-]{1,40}\/[a-z0-9-]{1,80}$/
const MAX_BODY_BYTES = 200_000
/** Far above the word bank's size; stops one room from filling the database. */
export const MAX_WORDS_PER_ROOM = 5_000

export async function handleApi(request: Request, store: Store): Promise<Response> {
  const match = ROUTE.exec(new URL(request.url).pathname)
  if (!match) return json({ error: 'Not found' }, 404)
  const room = match[1].toUpperCase()

  try {
    if (request.method === 'GET') return json(await describe(store, room))

    if (request.method === 'POST' || request.method === 'PUT') {
      const keys = await readKeys(request)
      if (!keys) return json({ error: 'Expected {"keys": ["packId/wordId", ...]}' }, 400)

      if (request.method === 'PUT') {
        if (keys.length > MAX_WORDS_PER_ROOM) return json({ error: 'Too many words' }, 413)
        await store.replace(room, keys)
      } else {
        if ((await store.count(room)) + keys.length > MAX_WORDS_PER_ROOM) {
          return json({ error: 'Too many words' }, 413)
        }
        await store.add(room, keys)
      }
      return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
    }

    return json({ error: 'Method not allowed' }, 405, { Allow: 'GET, POST, PUT' })
  } catch (err) {
    console.error('room api error', err)
    return json({ error: 'Server error' }, 500)
  }
}

async function describe(store: Store, room: string) {
  const keys = await store.list(room)
  return {
    room,
    count: keys.length,
    words: keys.map((key) => {
      const [packId, wordId = ''] = key.split('/')
      return { key, vi: wordName(packId, wordId, 'vi'), en: wordName(packId, wordId, 'en') }
    }),
  }
}

/** The request's keys, or null if the body isn't {"keys": [valid keys]}. */
async function readKeys(request: Request): Promise<string[] | null> {
  const length = Number(request.headers.get('Content-Length') ?? 0)
  if (length > MAX_BODY_BYTES) return null
  const text = await request.text()
  if (text.length > MAX_BODY_BYTES) return null
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return null
  }
  const keys = (body as { keys?: unknown } | null)?.keys
  if (!Array.isArray(keys) || keys.length > MAX_WORDS_PER_ROOM) return null
  if (!keys.every((k) => typeof k === 'string' && KEY.test(k))) return null
  return [...new Set(keys as string[])]
}

function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  })
}
