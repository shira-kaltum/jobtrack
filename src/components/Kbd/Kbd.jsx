import './Kbd.css'

/**
 * A small grey key letter next to a link or button, showing its keyboard shortcut (N, U).
 * Hidden from screen readers: the link itself says it with aria-keyshortcuts.
 */
export default function Kbd({ children }) {
  return (
    <kbd className="kbd" aria-hidden="true">
      {children}
    </kbd>
  )
}
