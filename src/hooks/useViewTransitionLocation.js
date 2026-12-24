import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '../utils/motion.js'

/**
 * Soft page changes. Returns the location to draw: when the address changes, the old page
 * fades out and the new one fades in with the View Transitions API (times and curve in
 * new-style.css). Browsers without it, or with prefers-reduced-motion, change at once;
 * there the new page still fades in with its own CSS animation (page-in).
 */
export function useViewTransitionLocation() {
  const location = useLocation()
  const [shown, setShown] = useState(location)

  useEffect(() => {
    if (location.key === shown.key) return
    if (!document.startViewTransition || prefersReducedMotion()) {
      setShown(location)
      return
    }
    document.startViewTransition(() => {
      flushSync(() => setShown(location))
    })
  }, [location, shown.key])

  return shown
}

// Marks the page when the browser can do view transitions, so CSS does not fade the page twice
export const supportsViewTransitions = typeof document !== 'undefined' && 'startViewTransition' in document
