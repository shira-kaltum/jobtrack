import { useEffect, useRef, useState } from 'react'
import './Recorder.css'

// DUMMY: what the "transcript" of every recording says (no real speech to text yet)
const SAMPLE_TRANSCRIPT = 'דיברתי עם איתי ממאנדיי. הזמינו אותי לראיון במשרד ביום חמישי ב-11:00.'

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

/**
 * "להקליט": a big microphone button. The browser asks for the microphone only on this click.
 * Recording: "מקליט...", a timer and moving sound waves; a second click stops. Then a sample text
 * appears, as if the recording became text (onTranscript), and it goes on to detection as usual.
 * If the microphone is not allowed: a plain message. DUMMY: nothing is kept or sent anywhere.
 * state is reported to the page (onState: 'idle' | 'recording' | 'done' | 'denied').
 */
export default function Recorder({ onTranscript, onState, disabled = false }) {
  const [state, setState] = useState('idle')
  const [seconds, setSeconds] = useState(0)
  const stream = useRef(null)
  const timer = useRef(null)

  const change = (next) => {
    setState(next)
    onState?.(next)
  }

  // Leaving the page: the microphone is let go
  useEffect(
    () => () => {
      clearInterval(timer.current)
      stream.current?.getTracks().forEach((t) => t.stop())
    },
    [],
  )

  async function start() {
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      change('denied')
      return
    }
    setSeconds(0)
    change('recording')
    timer.current = setInterval(() => setSeconds((s) => s + 1), 1000)
  }

  function stop() {
    clearInterval(timer.current)
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    change('done')
    onTranscript(SAMPLE_TRANSCRIPT)
  }

  const recording = state === 'recording'
  return (
    <div className={`recorder is-${state}`}>
      <button
        type="button"
        className="recorder-button"
        onClick={recording ? stop : start}
        disabled={disabled}
        aria-pressed={recording}
      >
        <svg className="recorder-mic" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <rect x="11" y="4" width="10" height="16" rx="5" />
          <path d="M7 15 C7 21 11 24 16 24 C21 24 25 21 25 15 M16 24 V29 M11 29 H21" />
        </svg>
        <span>{recording ? 'מקליט... לעצירה' : state === 'done' ? 'להקליט שוב' : 'להקליט'}</span>
      </button>
      {recording && (
        <p className="recorder-live">
          <span className="recorder-time" aria-live="off">
            {clock(seconds)}
          </span>
          <span className="recorder-waves" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
        </p>
      )}
      {state === 'idle' && <p className="recorder-hint">ספרי בקול מה היה בשיחה. לחיצה נוספת עוצרת.</p>}
      {state === 'denied' && (
        <p className="recorder-error" role="alert">
          אין גישה למיקרופון. אפשר לאשר אותה בהגדרות הדפדפן, או לכתוב את סיכום השיחה בלשונית להדביק.
        </p>
      )}
    </div>
  )
}
