import { useLayoutEffect } from 'react'
import { prefersReducedMotion } from '../utils/motion.js'

/**
 * Parts that are revealed while scrolling: every [data-reveal] element inside the container rises a
 * little and fades in when it comes into view (once). Parts already in view at the start come in
 * one after another. Under prefers-reduced-motion (or without IntersectionObserver) everything is
 * simply shown. CSS: .is-revealing / .is-revealed in new-style.css.
 */
export function useReveal(containerRef) {
  useLayoutEffect(() => {
    const root = containerRef.current
    if (!root || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined
    // Before the first paint, so nothing shows and then hides again
    root.classList.add('is-revealing')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15 },
    )
    root.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [containerRef])
}
