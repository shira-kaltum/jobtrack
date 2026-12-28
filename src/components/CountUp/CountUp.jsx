import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../../hooks/useCountUp.js'
import './CountUp.css'

/**
 * A number that counts up from 0 when it first appears (see useCountUp). When it changes later
 * (e.g. after filtering, or a ticked item), the old number slides out and the new one slides in:
 * up when it grows, down when it shrinks.
 * Screen readers get only the real number; the moving digits are hidden from them.
 * Props: value (number), suffix (optional text after it, e.g. "%").
 */
export default function CountUp({ value, suffix = '' }) {
  const shown = useCountUp(value)
  const previous = useRef(value)
  const [change, setChange] = useState(null) // { from, up, n }

  useEffect(() => {
    if (value === previous.current) return
    const from = previous.current
    previous.current = value
    setChange((c) => ({ from, up: value > from, n: (c?.n ?? 0) + 1 }))
  }, [value])

  return (
    <>
      <span className="count" aria-hidden="true">
        {change ? (
          <span className={`count-roll ${change.up ? 'is-up' : 'is-down'}`}>
            <span key={`old-${change.n}`} className="count-old">
              {change.from}
              {suffix}
            </span>
            <span key={`new-${change.n}`} className="count-new">
              {value}
              {suffix}
            </span>
          </span>
        ) : (
          <>
            {shown}
            {suffix}
          </>
        )}
      </span>
      <span className="visually-hidden">
        {value}
        {suffix}
      </span>
    </>
  )
}
