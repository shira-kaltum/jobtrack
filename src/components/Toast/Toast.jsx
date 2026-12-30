import { useEffect, useRef } from 'react'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import Icon from '../Icon.jsx'
import Peep from '../Peep/Peep.jsx'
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
 * - moment (optional): { pose, text } – a moment of joy after an update: the woman (Peep, decoration)
 *   stands next to the message in that pose, and the text follows the message (read by screen readers)
 */
export default function Toast({ message, onDone, moment = null }) {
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
        <p className={`toast${moment ? ' has-peep' : ''}`} ref={toastRef}>
          {moment && <Peep className="toast-peep" pose={moment.pose} />}
          <span className="toast-check" aria-hidden="true">
            <Icon name="check" strokeWidth={2.4} />
          </span>
          {message}
          {moment && <span className="toast-note">{moment.text}</span>}
        </p>
      )}
    </div>
  )
}
