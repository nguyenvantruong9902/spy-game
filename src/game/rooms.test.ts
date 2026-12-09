import { describe, expect, it } from 'vitest'
import { initialState, reducer } from './reducer'
import { diffUsedWords, parseRoomWords, roomWordsUrl } from './roomApi'
import { newRoomCode, normalizeRoomCode, ROOM_ALPHABET, ROOM_CODE_LENGTH, roomLink } from './rooms'

describe('room codes', () => {
  it('makes 6-character codes from an easy-to-read alphabet', () => {
    for (let i = 0; i < 200; i++) {
      const code = newRoomCode()
      expect(code).toHaveLength(ROOM_CODE_LENGTH)
      for (const ch of code) expect(ROOM_ALPHABET).toContain(ch)
    }
    expect(ROOM_ALPHABET).not.toMatch(/[01ILO]/)
  })

  it('cleans typed codes', () => {
    expect(normalizeRoomCode(' k7qd-2m ')).toBe('K7QD2M')
    expect(normalizeRoomCode('abc')).toBeNull()
    expect(normalizeRoomCode('ABCDEFGHI')).toBeNull()
    expect(normalizeRoomCode(null)).toBeNull()
  })

  it('builds share links and API urls', () => {
    expect(roomLink('K7QD2M', 'https://spy.example')).toBe('https://spy.example/?room=K7QD2M')
    expect(roomWordsUrl('K7QD2M')).toBe('/api/rooms/K7QD2M/words')
  })
})

describe('room API client', () => {
  it('reads keys from the API response, skipping junk and duplicates', () => {
    const keys = parseRoomWords({
      room: 'K7QD2M',
      words: [{ key: 'food-1/pho', vi: 'Phở' }, 'animals-1/cat', { key: 'food-1/pho' }, 42, null, { nope: 1 }, 'no-slash'],
    })
    expect(keys).toEqual(['food-1/pho', 'animals-1/cat'])
    expect(parseRoomWords(null)).toEqual([])
  })

  it('sends only new words, or the full list after a reset', () => {
    expect(diffUsedWords(['a/1'], ['a/1', 'b/2'])).toEqual({ kind: 'add', keys: ['b/2'] })
    expect(diffUsedWords(['a/1', 'b/2'], ['c/3'])).toEqual({ kind: 'replace', keys: ['c/3'] })
    expect(diffUsedWords(['a/1'], [])).toEqual({ kind: 'replace', keys: [] })
    expect(diffUsedWords(['a/1'], ['a/1'])).toEqual({ kind: 'none' })
  })
})

describe('room state', () => {
  const inRoom = (roomCode: string, usedWords: string[] = []) => ({
    ...initialState,
    settings: { ...initialState.settings, roomCode },
    usedWords,
  })

  it('switching rooms clears this device’s list until the new room loads', () => {
    const s = reducer(inRoom('AAAA', ['a/1']), { type: 'setRoom', code: 'BBBB' })
    expect(s.settings.roomCode).toBe('BBBB')
    expect(s.usedWords).toEqual([])
  })

  it('first sync: the room list plus words played locally (e.g. old browser saves)', () => {
    const s = reducer(inRoom('AAAA', ['local/1']), {
      type: 'syncUsedWords', room: 'AAAA', file: ['room/1'], lastSynced: null,
    })
    expect(s.usedWords).toEqual(['room/1', 'local/1'])
  })

  it('later syncs follow the room, keeping only words played here since', () => {
    // Saw a/1, b/2; another phone then reset the room to c/3; we played d/4 meanwhile.
    const s = reducer(inRoom('AAAA', ['a/1', 'b/2', 'd/4']), {
      type: 'syncUsedWords', room: 'AAAA', file: ['c/3'], lastSynced: ['a/1', 'b/2'],
    })
    expect(s.usedWords).toEqual(['c/3', 'd/4'])
  })

  it('ignores a late reply for a room we already left', () => {
    const before = inRoom('BBBB', ['b/1'])
    expect(reducer(before, { type: 'syncUsedWords', room: 'AAAA', file: ['a/1'], lastSynced: null })).toBe(before)
  })
})
