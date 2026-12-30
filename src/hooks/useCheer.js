import { useCallback, useEffect, useRef, useState } from 'react'
import { cssTime, prefersReducedMotion } from '../utils/motion.js'

/**
 * A short moment of joy after a form was sent: the woman next to the form (Peep) changes to her
 * happy pose, and only then the next thing happens (then), after --peep-cheer.
 * Without then she simply stays happy. Less motion: then happens at once.
 * Returns [cheering, cheer(then)].
 */
export function useCheer() {
  const [cheering, setCheering] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const cheer = useCallback((then) => {
    setCheering(true)
    if (!then || timer.current) return
    timer.current = setTimeout(then, prefersReducedMotion() ? 0 : cssTime('--peep-cheer'))
  }, [])

  return [cheering, cheer]
}
