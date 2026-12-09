import { createContext } from 'react'

/** Names of everyone at the table, in order, so each player gets a different avatar. */
export const PlayerNames = createContext<readonly string[]>([])
