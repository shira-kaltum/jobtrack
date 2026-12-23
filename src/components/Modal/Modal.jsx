import { useEffect, useRef } from 'react'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import './Modal.css'

/**
 * Glass window over the screen: a bottom sheet on mobile, a dialog in the middle on desktop.
 * Closes with Escape or a click on the dark overlay. Focus moves into the window when it opens
 * and returns to the element that opened it when it closes. Opens and closes with a short slide.
 *
 * Props:
 * - labelledBy: id of the heading inside the window (for screen readers)
 * - onClose: called to close the window
 * - flush: no inner padding (the content brings its own, e.g. a colored header band)
 */
export default function Modal({ labelledBy, onClose, flush = false, children }) {
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  useExitAnimation(overlayRef)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const opener = document.activeElement
    dialogRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus()
    }
  }, [])

  return (
    <div ref={overlayRef} className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className={`modal ${flush ? 'is-flush' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="modal-handle" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
