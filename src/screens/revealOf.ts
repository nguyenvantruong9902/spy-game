import { useMemo } from 'react'
import { revealDuration, type RevealShow } from '../game/reveal'
import type { Round } from '../game/types'

/** The one-phone game's reveal show for the latest count, if there is one. */
export function useRevealOf(round: Round): { show: RevealShow; start: number; duration: number } | null {
  const reveal = round.reveal
  return useMemo(() => {
    if (!reveal) return null
    const show: RevealShow = { ballots: reveal.ballots, outId: reveal.outId, tie: reveal.tie }
    return { show, start: reveal.at, duration: revealDuration(show) }
  }, [reveal])
}
