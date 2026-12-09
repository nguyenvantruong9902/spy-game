import { useEffect, useState } from 'react'

/**
 * Milliseconds since `start` (this phone's clock) while under `duration`, ticking ~10×/s;
 * null when there's nothing running (no start, or it already finished).
 */
export function useElapsed(start: number | null, duration: number): number | null {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (start === null) return
    const tick = () => {
      const n = Date.now()
      setNow(n)
      if (n - start >= duration) clearInterval(id)
    }
    const id = setInterval(tick, 100)
    tick()
    return () => clearInterval(id)
  }, [start, duration])
  if (start === null) return null
  const elapsed = now - start
  return elapsed < duration ? Math.max(0, elapsed) : null
}
