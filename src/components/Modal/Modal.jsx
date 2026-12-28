import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import { cssEase, cssTime, prefersReducedMotion } from '../../utils/motion.js'
import './Modal.css'

// The last button or link the user pressed (mouse, touch or keyboard): the window grows out of it
let lastPressed = null
if (typeof document !== 'undefined') {
  const remember = (e) => {
    lastPressed = e.target.closest?.('button, a, [role="button"]') ?? null
  }
  document.addEventListener('pointerdown', remember, true)
  document.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && remember(e), true)
}

// The move between the button and the window: from the button's middle, at about the button's width
function fromOrigin(dialog, origin) {
  const a = dialog.getBoundingClientRect()
  const b = origin.getBoundingClientRect()
  const x = b.left + b.width / 2 - (a.left + a.width / 2)
  const y = b.top + b.height / 2 - (a.top + a.height / 2)
  const scale = Math.min(1, Math.max(b.width / a.width, 0.2))
  return `translate(${x}px, ${y}px) scale(${scale})`
}

function growKeyframes(dialog, origin) {
  return [
    { transform: fromOrigin(dialog, origin), opacity: 0 },
    { opacity: 1, offset: 0.5 },
    { transform: 'none', opacity: 1 },
  ]
}

/**
 * Window over the screen: a bottom sheet on mobile, a dialog in the middle on desktop.
 * Closes with Escape or a click on the dark overlay. Focus moves into the window when it opens
 * and returns to the element that opened it when it closes.
 * It grows out of the button that opened it, and shrinks back into it when it closes
 * (--motion-grow); without such a button it opens with the usual small pop-up motion.
 *
 * Props:
 * - labelledBy: id of the heading inside the window (for screen readers)
 * - onClose: called to close the window
 * - flush: no inner padding (the content brings its own, e.g. a colored header band)
 */
export default function Modal({ labelledBy, onClose, flush = false, children }) {
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  // The button it grows out of (chosen once, when the window opens)
  const [origin] = useState(() => (lastPressed?.isConnected && !prefersReducedMotion() ? lastPressed : null))
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useExitAnimation(overlayRef, true, (copy) => {
    const dialog = copy.querySelector('.modal')
    if (!origin?.isConnected || !dialog) return null
    return dialog.animate(growKeyframes(dialog, origin).reverse(), {
      duration: cssTime('--motion-grow'),
      easing: cssEase(),
      fill: 'forwards',
    })
  })

  useLayoutEffect(() => {
    if (!origin || !dialogRef.current) return
    dialogRef.current.animate(growKeyframes(dialogRef.current, origin), {
      duration: cssTime('--motion-grow'),
      easing: cssEase(),
    })
  }, [origin])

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
        className={`modal ${flush ? 'is-flush' : ''} ${origin ? 'is-grown' : ''}`}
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
