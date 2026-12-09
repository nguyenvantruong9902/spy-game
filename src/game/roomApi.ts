/** Client for the room API in worker/api.ts. */

export function roomWordsUrl(room: string): string {
  return `/api/rooms/${encodeURIComponent(room)}/words`
}

/** Keys from a GET response ({ words: [{ key, vi, en }] }); ignores anything malformed. */
export function parseRoomWords(data: unknown): string[] {
  const words = (data as { words?: unknown } | null)?.words
  if (!Array.isArray(words)) return []
  const keys = words
    .map((w) => (typeof w === 'string' ? w : (w as { key?: unknown } | null)?.key))
    .filter((k): k is string => typeof k === 'string' && k.includes('/'))
  return [...new Set(keys)]
}

export type Change =
  | { kind: 'none' }
  | { kind: 'add'; keys: string[] } // only new words: merged into the room's list
  | { kind: 'replace'; keys: string[] } // words were removed (reset / new cycle): rewrite the list

/** How the room's list must change to go from `before` to `after`. */
export function diffUsedWords(before: readonly string[], after: readonly string[]): Change {
  const prev = new Set(before)
  const next = new Set(after)
  if ([...prev].some((k) => !next.has(k))) return { kind: 'replace', keys: [...next] }
  const added = [...next].filter((k) => !prev.has(k))
  return added.length ? { kind: 'add', keys: added } : { kind: 'none' }
}

/** The room's played words; rejects when the API isn't reachable. */
export async function readRoomWords(room: string): Promise<string[]> {
  const res = await fetch(roomWordsUrl(room), { cache: 'no-store' })
  if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error(String(res.status))
  return parseRoomWords(await res.json())
}

export async function writeRoomWords(room: string, change: Exclude<Change, { kind: 'none' }>): Promise<void> {
  const res = await fetch(roomWordsUrl(room), {
    method: change.kind === 'add' ? 'POST' : 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ keys: change.keys }),
  })
  if (!res.ok) throw new Error(String(res.status))
}
