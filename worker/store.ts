/** Where each room's played words live. D1 in production and `pnpm dev`; memory in tests. */
export interface Store {
  /** Word keys played in the room, oldest first. */
  list(room: string): Promise<string[]>
  count(room: string): Promise<number>
  /** Add keys (already-present keys are ignored). */
  add(room: string, keys: readonly string[]): Promise<void>
  /** Replace the room's whole list. */
  replace(room: string, keys: readonly string[]): Promise<void>
}

export class MemoryStore implements Store {
  private rooms = new Map<string, string[]>()

  async list(room: string) {
    return [...(this.rooms.get(room) ?? [])]
  }
  async count(room: string) {
    return this.rooms.get(room)?.length ?? 0
  }
  async add(room: string, keys: readonly string[]) {
    const list = this.rooms.get(room) ?? []
    for (const k of keys) if (!list.includes(k)) list.push(k)
    this.rooms.set(room, list)
  }
  async replace(room: string, keys: readonly string[]) {
    this.rooms.set(room, [...new Set(keys)])
  }
}

const SCHEMA = `CREATE TABLE IF NOT EXISTS used_words (
  room TEXT NOT NULL,
  word TEXT NOT NULL,
  played_at INTEGER NOT NULL,
  PRIMARY KEY (room, word)
)`

/** D1 allows 100 bound parameters per query; 3 per row. */
const ROWS_PER_INSERT = 30

export class D1Store implements Store {
  /** Shared by all requests in this Worker instance, so the table is created at most once each. */
  private static schemaReady: Promise<unknown> | null = null

  private db: D1Database

  constructor(db: D1Database) {
    this.db = db
  }

  /** Creates the table on first use, so no migration step is needed locally or on Cloudflare. */
  private ready() {
    D1Store.schemaReady ??= this.db
      .prepare(SCHEMA)
      .run()
      .catch((err: unknown) => {
        D1Store.schemaReady = null
        throw err
      })
    return D1Store.schemaReady
  }

  async list(room: string) {
    await this.ready()
    const { results } = await this.db
      .prepare('SELECT word FROM used_words WHERE room = ? ORDER BY played_at, rowid')
      .bind(room)
      .all<{ word: string }>()
    return results.map((r) => r.word)
  }

  async count(room: string) {
    await this.ready()
    const row = await this.db
      .prepare('SELECT COUNT(*) AS n FROM used_words WHERE room = ?')
      .bind(room)
      .first<{ n: number }>()
    return row?.n ?? 0
  }

  async add(room: string, keys: readonly string[]) {
    await this.ready()
    const inserts = this.inserts(room, keys)
    if (inserts.length) await this.db.batch(inserts)
  }

  async replace(room: string, keys: readonly string[]) {
    await this.ready()
    // One batch = one transaction: the room is never seen half-replaced.
    await this.db.batch([
      this.db.prepare('DELETE FROM used_words WHERE room = ?').bind(room),
      ...this.inserts(room, keys),
    ])
  }

  private inserts(room: string, keys: readonly string[]): D1PreparedStatement[] {
    const now = Date.now()
    const unique = [...new Set(keys)]
    const statements: D1PreparedStatement[] = []
    for (let i = 0; i < unique.length; i += ROWS_PER_INSERT) {
      const chunk = unique.slice(i, i + ROWS_PER_INSERT)
      const placeholders = chunk.map(() => '(?, ?, ?)').join(', ')
      // played_at increases by position so the list keeps its order.
      const values = chunk.flatMap((k, j) => [room, k, now + i + j])
      statements.push(
        this.db
          .prepare(`INSERT OR IGNORE INTO used_words (room, word, played_at) VALUES ${placeholders}`)
          .bind(...values),
      )
    }
    return statements
  }
}
