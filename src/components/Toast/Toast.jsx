import { useEffect, useRef } from 'react'
import Icon from '../Icon.jsx'
import './Toast.css'

// How long the message stays on screen
const SHOW_MS = 2600

/**
 * A small message at the bottom of the screen ("עודכן") that hides by itself.
 * The live region is always in the page, so screen readers read the message when it appears.
 *
 * Props:
 * - message: the text to show, or null for nothing
 * - onDone(): called when the time is up
 */
export default function Toast({ message, onDone }) {
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => onDoneRef.current?.(), SHOW_MS)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <div className="toast-region" role="status">
      {message && (
        <p className="toast">
          <span className="toast-check" aria-hidden="true">
            <Icon name="check" strokeWidth={2.4} />
          </span>
          {message}
        </p>
      )}
    </div>
  )
}