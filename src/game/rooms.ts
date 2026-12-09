/** No 0/O, 1/I/L, so codes are easy to read aloud and type. */
export const ROOM_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
export const ROOM_CODE_LENGTH = 6

/** A random room code like "K7QD2M". getRandomValues also works on plain-http LAN addresses. */
export function newRoomCode(random: (n: number) => Uint32Array = randomValues): string {
  return [...random(ROOM_CODE_LENGTH)].map((v) => ROOM_ALPHABET[v % ROOM_ALPHABET.length]).join('')
}

function randomValues(n: number) {
  return crypto.getRandomValues(new Uint32Array(n))
}

/** Cleans typed input ("k7qd-2m " → "K7QD2M"); null unless it's 4–8 letters/digits. */
export function normalizeRoomCode(input: string | null | undefined): string | null {
  const code = (input ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
  return code.length >= 4 && code.length <= 8 ? code : null
}

/** Link that opens the game straight into a room. */
export function roomLink(code: string, origin = location.origin): string {
  return `${origin}/?room=${encodeURIComponent(code)}`
}
