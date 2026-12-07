import { useEffect, useState } from 'react'
import { getTimeLeft } from '../lib/countdown.js'

/**
 * Ticks once a second, aligned to the clock. Recomputes from the real time on each
 * tick (and when the tab becomes visible again), so phones that throttle background
 * timers never drift.
 */
export default function useCountdown(target) {
  const [left, setLeft] = useState(() => getTimeLeft(target))

  useEffect(() => {
    let timer
    const tick = () => {
      const next = getTimeLeft(target)
      setLeft(next)
      if (!next.done) timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        clearTimeout(timer)
        tick()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [target])

  return left
}
