import type { Lang, PackType, WordPack } from '../../game/types'
import animals1 from './animals/pack-1'
import animals2 from './animals/pack-2'
import animals3 from './animals/pack-3'
import food1 from './food/pack-1'
import food2 from './food/pack-2'
import food3 from './food/pack-3'
import jobs1 from './jobs/pack-1'
import jobs2 from './jobs/pack-2'
import jobs3 from './jobs/pack-3'
import objects1 from './objects/pack-1'
import objects2 from './objects/pack-2'
import objects3 from './objects/pack-3'
import places1 from './places/pack-1'
import places2 from './places/pack-2'
import places3 from './places/pack-3'
import { TEST_PACK } from './test'

/**
 * Every type and its packs. To add a pack: create e.g. places/pack-4.ts
 * (definePack('places-4', ...), 100 words) and add it to the list below.
 */
export const PACK_TYPES: PackType[] = [
  { id: 'places', emoji: '📍', name: { vi: 'Địa điểm', en: 'Places' }, packs: [places1, places2, places3] },
  { id: 'food', emoji: '🍜', name: { vi: 'Đồ ăn & thức uống', en: 'Food & drink' }, packs: [food1, food2, food3] },
  { id: 'jobs', emoji: '💼', name: { vi: 'Nghề nghiệp', en: 'Jobs' }, packs: [jobs1, jobs2, jobs3] },
  { id: 'animals', emoji: '🐾', name: { vi: 'Động vật', en: 'Animals' }, packs: [animals1, animals2, animals3] },
  { id: 'objects', emoji: '🧸', name: { vi: 'Đồ vật', en: 'Objects' }, packs: [objects1, objects2, objects3] },
]

export const PACKS: WordPack[] = PACK_TYPES.flatMap((t) => t.packs)

export const TOTAL_WORDS = PACKS.reduce((n, p) => n + p.words.length, 0)

export { TEST_PACK }

/** Any pack by id, including the test pack (rooms in test mode deal from it). */
export function getPack(id: string): WordPack | undefined {
  return id === TEST_PACK.id ? TEST_PACK : PACKS.find((p) => p.id === id)
}

/** Display name of a word in the given language. */
export function wordName(packId: string, wordId: string, lang: Lang): string {
  return getPack(packId)?.words.find((w) => w.id === wordId)?.name[lang] ?? wordId
}
