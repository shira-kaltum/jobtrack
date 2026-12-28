import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import './Notifications.css'

/**
 * The bell: a button with the number of reminders as plain text next to it.
 * A click opens a small list under it; each reminder links to its application.
 * Closes with Escape (focus goes back to the bell), a click outside, or a second click on the bell.
 *
 * Props:
 * - reminders: [{ id, icon, text, meta, to }] (see utils/reminders.js)
 */
export default function Notifications({ reminders }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  useExitAnimation(panelRef, open)
  const count = reminders.length

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (e) => !rootRef.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="notifications" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="notifications-button glass"
        aria-label={count ? `תזכורות, ${count} חדשות` : 'תזכורות'}
        aria-expanded={open}
        aria-controls="notifications-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="bell" strokeWidth={1.8} />
        {count > 0 && (
          <span className="notifications-badge" aria-hidden="true">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div ref={panelRef} id="notifications-panel" className="notifications-panel">
          <h2 className="notifications-title">תזכורות</h2>
          {count === 0 ? (
            <p className="notifications-empty">כשמועמדות תחכה לתשובה יותר מדי זמן, היא תופיע כאן.</p>
          ) : (
            <ul className="notifications-list">
              {reminders.map((r) => (
                <li key={r.id}>
                  <Link to={r.to} className="notifications-item" onClick={() => setOpen(false)}>
                    <span className={`notifications-icon is-${r.icon}`} aria-hidden="true">
                      <Icon name={r.icon} strokeWidth={1.8} />
                    </span>
                    <span className="notifications-text">
                      <span className="notifications-main">{r.text}</span>
                      {r.meta && <span className="notifications-meta">{r.meta}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}