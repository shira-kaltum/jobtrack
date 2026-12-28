import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// Keyboard shortcuts inside the app. The physical key is used (event.code), so they also work
// when the keyboard is set to Hebrew. Shown next to their links as a small grey letter (Kbd).
export const SHORTCUTS = {
  KeyN: '/applications/new', // N – הוספת מועמדות
  KeyU: '/update', // U – זיהוי ועדכון
}

// Typing in a field, or a key with Ctrl / Cmd / Alt, is never a shortcut
function isTyping(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

export function useShortcuts() {
  const navigate = useNavigate()

  useEffect(() => {
    function onKeyDown(event) {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      if (isTyping(event.target)) return
      // Not while a window is open: it has its own keys (Escape, Tab)
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      const to = SHORTCUTS[event.code]
      if (!to) return
      event.preventDefault()
      navigate(to)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate])
}
