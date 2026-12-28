import { useEffect, useRef } from 'react'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import Icon from '../Icon.jsx'
import './Toast.css'

// How long the message stays on screen
const SHOW_MS = 2600

/**
 * A small message at the bottom of the screen ("עודכן") that hides by itself.
 * It slides up from the bottom, its check mark is written in, and it slides down when it goes.
 * The live region is always in the page, so screen readers read the message when it appears.
 *
 * Props:
 * - message: the text to show, or null for nothing
 * - onDone(): called when the time is up
 */
export default function Toast({ message, onDone }) {
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone
  const toastRef = useRef(null)
  useExitAnimation(toastRef, Boolean(message))

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => onDoneRef.current?.(), SHOW_MS)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <div className="toast-region" role="status">
      {message && (
        <p className="toast" ref={toastRef}>
          <span className="toast-check" aria-hidden="true">
            <Icon name="check" strokeWidth={2.4} />
          </span>
          {message}
        </p>
      )}
    </div>
  )
}
