import type { WordPack } from '../../game/types'

/** [Vietnamese, English] */
export type Pair = readonly [vi: string, en: string]

/**
 * Words close in meaning. The agents get one word of a group and the spy gets
 * another word from the same group, so every group needs at least 2 words.
 */
export type Group = readonly Pair[]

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
