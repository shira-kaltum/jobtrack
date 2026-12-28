import { useLayoutEffect, useRef } from 'react'
import { cssEase, cssTime, prefersReducedMotion } from '../utils/motion.js'

/**
 * Smooth reordering ("FLIP"): when the list inside `containerRef` changes (e.g. a stage filter),
 * every element with a data-flip="id" attribute slides from its old place to its new one,
 * and elements that were not there before fade in. Uses --motion-slide and the shared curve.
 * `key` is anything that changes when the list changes (e.g. the visible ids joined).
 */
export function useFlip(containerRef, key) {
  const positions = useRef(new Map())

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    const top = container.getBoundingClientRect().top
    const items = [...container.querySelectorAll('[data-flip]')]
    const next = new Map(items.map((el) => [el.dataset.flip, el.getBoundingClientRect().top - top]))

    const before = positions.current
    if (before.size > 0 && !prefersReducedMotion()) {
      const options = { duration: cssTime('--motion-slide'), easing: cssEase() }
      for (const el of items) {
        const old = before.get(el.dataset.flip)
        const now = next.get(el.dataset.flip)
        if (old === undefined) {
          el.animate([{ opacity: 0 }, { opacity: 1 }], options)
        } else if (Math.abs(old - now) > 0.5) {
          el.animate([{ transform: `translateY(${old - now}px)` }, { transform: 'none' }], options)
        }
      }
    }
    positions.current = next
  }, [containerRef, key])
}
