// How one page hands over to the next (used by hooks/useViewTransitionLocation.js).
//
// 1. Shared elements: a row in the home table (or a card on the phone) "opens" into the application
//    page. Its company square, its company name and the row itself carry the same
//    view-transition-name as the square, the name and the details part on the application page,
//    so the browser moves them from one place to the other. Back to the home screen, they return
//    to their row. The names are set only for the moment of the change, so they never clash.
//    Mark the elements in JSX: data-shared-id="<application id>" on the row / the details part,
//    and data-shared="card" | "logo" | "name" on it and inside it.
//
// 2. Direction: between the pages of the menu the old content leaves a little to one side and the
//    new one comes in from the other, by the order of the pages in the menu.

const MENU_ORDER = ['/update', '/home', '/applications/new', '/archive', '/profile']
const DETAIL = /^\/applications\/(?!new$)([^/]+)$/

// The application the user just opened from a row or a card (so another link to the same
// application, like "כדאי לבדוק", does not take the row along)
let source = null

export function rememberSharedSource(event) {
  const element = event.target.closest?.('[data-shared-id]')
  source = element ? element.dataset.sharedId : null
}

// The application whose row and page are shared between these two pages, or null
export function sharedIdFor(from, to) {
  const toApp = to.match(DETAIL)?.[1]
  const fromApp = from.match(DETAIL)?.[1]
  if (from === '/home' && toApp && toApp === source) return toApp
  if (fromApp && to === '/home') return fromApp
  return null
}

// 'forward' | 'back' | 'fade': forward = further down the menu, or into an application's page
export function directionFor(from, to) {
  const a = MENU_ORDER.indexOf(from)
  const b = MENU_ORDER.indexOf(to)
  if (a !== -1 && b !== -1) return b > a ? 'forward' : 'back'
  if (DETAIL.test(to) && !DETAIL.test(from)) return 'forward'
  if (DETAIL.test(from) && !DETAIL.test(to)) return 'back'
  if (DETAIL.test(from) && DETAIL.test(to)) return 'forward'
  return 'fade'
}

// Gives the elements of one application their shared names (on the page that is on screen now)
export function nameShared(id) {
  const holder = document.querySelector(`[data-shared-id="${CSS.escape(id)}"]`)
  if (!holder) return
  const parts = [holder, ...holder.querySelectorAll('[data-shared]')].filter((el) => el.dataset.shared)
  for (const el of parts) {
    el.style.viewTransitionName = `shared-${el.dataset.shared}`
    // Its own entrance animation would fight the move, so it is skipped (for good: see new-style.css)
    el.classList.add('is-shared')
  }
}

export function clearShared() {
  document.querySelectorAll('[data-shared], [data-shared-id]').forEach((el) => {
    el.style.viewTransitionName = ''
  })
}
