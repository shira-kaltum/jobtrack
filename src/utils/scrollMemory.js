// Where each page was scrolled to, so "back" returns to the same place (used by hooks/useViewTransitionLocation.js).
// Keyed by the router's location.key: every visit of a page has its own key, also after back / forward.

const positions = new Map()

// The browser should not restore by itself: it would do it at the wrong moment (before the new page is drawn)
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

// Areas that scroll on their own besides the window (none of the pages has one now; a new one gets the attribute)
const regions = () => document.querySelectorAll('[data-scroll-region]')

// Called just before the page changes, while the old page is still on the screen
export function rememberScroll(key) {
  positions.set(key, {
    y: window.scrollY,
    regions: [...regions()].map((el) => el.scrollTop),
  })
}

// Called right after the new page is drawn and before the page-change animation takes its picture.
// back / forward (POP) → the place remembered for that visit; a new page → the top, or the #anchor.
export function restoreScroll(key, { isPop, hash }) {
  const saved = isPop ? positions.get(key) : null
  const anchor = !saved && hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

  regions().forEach((el, i) => {
    el.scrollTop = saved?.regions[i] ?? 0
  })
  if (anchor) anchor.scrollIntoView({ block: 'start', behavior: 'instant' })
  else window.scrollTo({ top: saved?.y ?? 0, left: 0, behavior: 'instant' })
}
