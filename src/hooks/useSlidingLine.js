import { useLayoutEffect, useRef } from 'react'

// Where each line was last drawn, by name – so a line that is drawn again after the page changed
// (and the sidebar was drawn again) starts from its old place and slides to the new one.
const lastPlaces = new Map()

/**
 * A line under the current item that slides to the new item instead of jumping
 * (the stage filter above the table, the current page in the sidebar).
 * containerRef: the element that holds the items and the line (position: relative or fixed).
 * lineRef: the line element. activeSelector: finds the current item's text inside the container.
 * key: anything that changes when the current item changes.
 * The line is 1px wide and stretched to the text with scaleX, so only transform moves (a CSS
 * transition, --motion-slide and the shared curve; off under prefers-reduced-motion).
 */
// Where the line is and how wide: a move and a horizontal stretch of the 1px line
function toTransform({ x, y, width }) {
  return `translate(${x}px, ${y}px) scaleX(${width})`
}

export function useSlidingLine({ name, containerRef, lineRef, activeSelector, key }) {
  const placed = useRef(false)

  useLayoutEffect(() => {
    const container = containerRef.current
    const line = lineRef.current
    if (!container || !line) return undefined

    function place(animate) {
      const target = container.querySelector(activeSelector)
      if (!target) {
        line.style.opacity = '0'
        return
      }
      // The text itself, not the whole button / link
      const range = document.createRange()
      range.selectNodeContents(target)
      const text = range.getBoundingClientRect()
      const box = container.getBoundingClientRect()
      const place = {
        x: text.left - box.left + container.scrollLeft,
        y: text.bottom - box.top + container.scrollTop,
        width: text.width,
      }
      line.style.transition = animate ? '' : 'none'
      line.style.opacity = '1'
      line.style.transform = toTransform(place)
      lastPlaces.set(name, place)
    }

    if (!placed.current) {
      // First time: start where this line was last drawn (if anywhere), then slide
      const last = lastPlaces.get(name)
      if (last) {
        line.style.transition = 'none'
        line.style.opacity = '1'
        line.style.transform = toTransform(last)
        line.getBoundingClientRect() // apply the start place before sliding
        place(true)
      } else {
        place(false)
      }
      placed.current = true
    } else {
      place(true)
    }

    // Sizes change (fonts load, the window is resized): jump to the right place.
    // The observer also calls once right away; that first call is skipped so the slide can play.
    let first = true
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false
        return
      }
      place(false)
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [name, containerRef, lineRef, activeSelector, key])
}
