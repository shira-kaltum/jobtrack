import { useCallback, useEffect, useRef, useState } from 'react'
import { cssTime, prefersReducedMotion } from '../utils/motion.js'

/**
 * A small moment of hope after a form was sent: the woman next to the form (Peep) lifts her head
 * and smiles, and only then the next thing happens (then), after --peep-lift.
 * Without then she simply stays so. Less motion: then happens at once.
 * Returns [lifted, lift(then)].
 */
export function useLift() {
  const [lifted, setLifted] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const lift = useCallback((then) => {
    setLifted(true)
    if (!then || timer.current) return
    timer.current = setTimeout(then, prefersReducedMotion() ? 0 : cssTime('--peep-lift'))
  }, [])

  return [lifted, lift]
}
