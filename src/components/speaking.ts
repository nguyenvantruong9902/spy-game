import { createContext } from 'react'

/** Names of players talking in voice chat right now (their avatars get a glowing ring). */
export const Speaking = createContext<ReadonlySet<string>>(new Set())
