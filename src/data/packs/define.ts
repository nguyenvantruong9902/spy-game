import type { WordPack } from '../../game/types'

/** [Vietnamese, English] */
export type Pair = readonly [vi: string, en: string]

/**
 * Two words close in meaning: the same kind of thing with one clear difference
 * (Đi làm / Đi học). The agents get one and the spy gets the other.
 */
export type Group = readonly [Pair, Pair]

/** Stable id from the English name, e.g. "Hot pot" → "hot-pot". */
export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function definePack(id: string, groups: readonly Group[]): WordPack {
  return {
    id,
    words: groups.flatMap((pairs, group) =>
      pairs.map(([vi, en]) => ({ id: slug(en), group, name: { vi, en } })),
    ),
  }
}
