// Motion helpers for the few animations that run in JavaScript (counting numbers, table rows
// moving to their new place). Times and the curve come from the CSS variables in globals.css,
// so JavaScript and CSS always move the same way.

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// A CSS time variable in milliseconds, e.g. cssTime('--motion-slide') → 300
export function cssTime(name) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const number = parseFloat(value) || 0
  return value.endsWith('ms') ? number : number * 1000
}

// A plain number variable, e.g. cssNumber('--parallax-strength') → 0.08
export function cssNumber(name) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0
}

// Calls update() at most once per frame while the page scrolls (and once right away).
// Returns the function that stops listening.
export function onScrollFrame(update) {
  let frame = 0
  const onScroll = () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      update(window.scrollY)
    })
  }
  update(window.scrollY)
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  }
}

// The curve as text, for element.animate(): "cubic-bezier(0.2, 0.8, 0.2, 1)"
export function cssEase() {
  return getComputedStyle(document.documentElement).getPropertyValue('--motion-ease').trim() || 'ease-out'
}

// The same curve as a function of progress (0–1 → 0–1), for requestAnimationFrame loops
export function easeFunction() {
  const match = cssEase().match(/cubic-bezier\(([^)]+)\)/)
  if (!match) return (t) => 1 - (1 - t) ** 3
  const [x1, y1, x2, y2] = match[1].split(',').map(Number)
  const bezier = (a, b, t) => 3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3
  return (x) => {
    // Find t for this x (bisection is enough for a few dozen frames), then return y
    let low = 0
    let high = 1
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2
      if (bezier(x1, x2, mid) < x) low = mid
      else high = mid
    }
    return bezier(y1, y2, (low + high) / 2)
  }
}
