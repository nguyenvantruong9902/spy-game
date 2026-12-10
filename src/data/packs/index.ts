import type { Lang, PackType, WordPack } from '../../game/types'
import animals1 from './animals/pack-1'
import animals2 from './animals/pack-2'
import animals3 from './animals/pack-3'
import daily1 from './daily/pack-1'
import daily2 from './daily/pack-2'
import daily3 from './daily/pack-3'
import daily4 from './daily/pack-4'
import daily5 from './daily/pack-5'
import daily6 from './daily/pack-6'
import food1 from './food/pack-1'
import food2 from './food/pack-2'
import food3 from './food/pack-3'
import food4 from './food/pack-4'
import jobs1 from './jobs/pack-1'
import jobs2 from './jobs/pack-2'
import jobs3 from './jobs/pack-3'
import nature1 from './nature/pack-1'
import nature2 from './nature/pack-2'
import objects1 from './objects/pack-1'
import objects2 from './objects/pack-2'
import objects3 from './objects/pack-3'
import objects4 from './objects/pack-4'
import people1 from './people/pack-1'
import people2 from './people/pack-2'
import places1 from './places/pack-1'
import places2 from './places/pack-2'
import places3 from './places/pack-3'
import places4 from './places/pack-4'
import sports1 from './sports/pack-1'
import sports2 from './sports/pack-2'
import { TEST_PACK } from './test'

/**
 * Every type and its packs. To add a pack: create e.g. places/pack-4.ts
 * (definePack('places-4', ...), 100 words) and add it to the list below.
 */
export const PACK_TYPES: PackType[] = [
  { id: 'places', emoji: '📍', name: { vi: 'Địa điểm', en: 'Places' }, packs: [places1, places2, places3, places4] },
  { id: 'food', emoji: '🍜', name: { vi: 'Đồ ăn & thức uống', en: 'Food & drink' }, packs: [food1, food2, food3, food4] },
  { id: 'jobs', emoji: '💼', name: { vi: 'Nghề nghiệp', en: 'Jobs' }, packs: [jobs1, jobs2, jobs3] },
  { id: 'animals', emoji: '🐾', name: { vi: 'Động vật', en: 'Animals' }, packs: [animals1, animals2, animals3] },
  { id: 'objects', emoji: '🧸', name: { vi: 'Đồ vật', en: 'Objects' }, packs: [objects1, objects2, objects3, objects4] },
  { id: 'sports', emoji: '⚽', name: { vi: 'Thể thao & sở thích', en: 'Sports & hobbies' }, packs: [sports1, sports2] },
  { id: 'daily', emoji: '🏠', name: { vi: 'Đời sống thường ngày', en: 'Daily life' }, packs: [daily1, daily2, daily3, daily4, daily5, daily6] },
  { id: 'nature', emoji: '🌦️', name: { vi: 'Thiên nhiên & thời tiết', en: 'Nature & weather' }, packs: [nature1, nature2] },
  { id: 'people', emoji: '👪', name: { vi: 'Con người', en: 'People' }, packs: [people1, people2] },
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
