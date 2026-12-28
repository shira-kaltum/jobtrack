import { useEffect, useRef, useState } from 'react'
import { cssTime, easeFunction, prefersReducedMotion } from '../utils/motion.js'

/**
 * A number that counts up from 0 to `target` when it first appears (--motion-count, with the shared
 * curve). Later changes are not counted again: the number is returned at once and CountUp slides
 * the new one in. Under prefers-reduced-motion the final number is shown at once.
 * Show the result with aria-hidden and keep the real number for screen readers (see CountUp).
 */
export function useCountUp(target) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))
  const counted = useRef(false)

  useEffect(() => {
    if (counted.current || prefersReducedMotion() || !target) {
      counted.current = counted.current || Boolean(target)
      setValue(target)
      return undefined
    }
    counted.current = true
    const duration = cssTime('--motion-count')
    const ease = easeFunction()
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * ease(progress)))
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}
