import { useEffect, useRef, useState } from 'react'
import Peep from '../Peep/Peep.jsx'
import './WritingDesk.css'

// How long her pen keeps moving after the last letter
const PAUSE_MS = 700

/**
 * Adding an application: she sits at her desk and writes in a notebook. Each field that is filled
 * shows up in it as a short handwritten line (lines: [{ key, text }], only the filled ones).
 * saved: the notebook closes, she smiles, and her bubble says "נשמר. עוד צעד בדרך."
 * The drawing is decoration (aria-hidden); the notebook's lines and her sentence are plain text.
 */
export default function WritingDesk({ lines, saved = false, className = '' }) {
  const [writing, setWriting] = useState(false)
  const timer = useRef(null)
  const written = lines.map((l) => l.text).join('|')
  const first = useRef(true)

  // A field changed: her pen moves for a moment
  useEffect(() => {
    if (first.current) {
      first.current = false
      return undefined
    }
    setWriting(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setWriting(false), PAUSE_MS)
    return () => clearTimeout(timer.current)
  }, [written])

  return (
    <div className={`writing-desk ${saved ? 'is-saved' : ''} ${className}`}>
      <p className="writing-says" role="status">
        {saved && 'נשמר. עוד צעד בדרך.'}
      </p>
      <div className="writing-stage">
        <Peep
          className={`writing-peep ${writing && !saved ? 'is-scribbling' : ''}`}
          pose={saved ? 'done' : 'write'}
          poses={['write', 'done']}
          desk
        />
        <div className="writing-notebook">
          <ul className="writing-page" aria-label="המחברת שלה">
            {lines.map((l) => (
              <li key={l.key} className="writing-line">
                {l.text}
              </li>
            ))}
          </ul>
          {/* Closed: a yellow cover with a small label – the first line, the company she just added */}
          <span className="writing-cover" aria-hidden="true">
            {lines[0] && <span className="writing-label">{lines[0].text}</span>}
          </span>
        </div>
      </div>
    </div>
  )
}
