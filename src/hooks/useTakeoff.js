import { useEffect, useRef, useState } from 'react'
import { cssTime, prefersReducedMotion } from '../utils/motion.js'

/**
 * The paper plane takes off before the next screen opens (after logging in, after saving a new
 * application). Returns [leaving, takeoff]: takeoff(then) sets leaving to true – the plane flies
 * away – and calls then() when it is gone (after `time`, a CSS time variable).
 * Reduced motion: then() is called at once, unless `pause` asks to keep the screen a moment
 * (so a short sentence like "נשלחה לדרך." can still be read).
 */
export function useTakeoff({ time = '--journey-takeoff', pause = false } = {}) {
  const [leaving, setLeaving] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  function takeoff(then) {
    if (leaving) return
    if (prefersReducedMotion() && !pause) {
      then()
      return
    }
    setLeaving(true)
    timer.current = setTimeout(then, cssTime(time))
  }

  return [leaving, takeoff]
}
