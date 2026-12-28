import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '../utils/motion.js'
import { clearShared, directionFor, nameShared, sharedIdFor } from '../utils/pageMotion.js'

// Counts the changes, so the end of an old change does not clean up after a newer one
let changeCount = 0

/**
 * Page changes with the View Transitions API. Returns the location to draw.
 * - A row of the home table (or a card on the phone) opens into the application's page: the company
 *   square, the name and the row move to the page's heading and details, and back again.
 * - Between the pages of the menu the old content leaves a little to one side and the new one comes
 *   in from the other side, by the order in the menu (html[data-page-motion] = forward | back).
 * - Other changes fade. Times and curve in new-style.css.
 * Browsers without the API, or with prefers-reduced-motion, change at once; there the new page
 * still fades in with its own CSS animation.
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

    const root = document.documentElement
    const id = ++changeCount
    const sharedId = sharedIdFor(shown.pathname, location.pathname)
    root.dataset.pageMotion = sharedId ? 'shared' : directionFor(shown.pathname, location.pathname)
    if (sharedId) nameShared(sharedId) // the old page: the row (or the application page's heading)

    const transition = document.startViewTransition(() => {
      clearShared()
      flushSync(() => setShown(location))
      if (sharedId) nameShared(sharedId) // the new page
    })
    transition.finished.finally(() => {
      if (id !== changeCount) return
      clearShared()
      delete root.dataset.pageMotion
    })
  }, [location, shown.key, shown.pathname])

  return shown
}

// Marks the page when the browser can do view transitions, so CSS does not fade the page twice
export const supportsViewTransitions = typeof document !== 'undefined' && 'startViewTransition' in document
