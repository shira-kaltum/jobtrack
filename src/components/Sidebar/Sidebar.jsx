import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import { useSlidingLine } from '../../hooks/useSlidingLine.js'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import Logo from '../Logo/Logo.jsx'
import MiniCalendar from '../MiniCalendar/MiniCalendar.jsx'
import './Sidebar.css'

/**
 * Desktop side navigation (from 1024px): a plain panel, 260px wide and the full height of the screen,
 * fixed on the right – the same on every app page. Hidden on mobile, where the Footer is used.
 * Logo, "זיהוי ועדכון", text links (המסלול שלי with a small counter, הוספת מועמדות; the keys U and N
 * still work, without labels), a small calendar button that opens the month in a small window, and
 * פרופיל at the bottom. The current page's link is blue,
 * with a blue line under it that slides to the new page when the page changes.
 */
export default function Sidebar() {
  const { pathname } = useLocation()
  const sidebarRef = useRef(null)
  const lineRef = useRef(null)

  useSlidingLine({
    name: 'sidebar',
    containerRef: sidebarRef,
    lineRef,
    activeSelector: '.sidebar-link.is-active .sidebar-link-text',
    key: pathname,
  })

  const links = [
    {
      to: '/home',
      label: 'המסלול שלי',
      count: applications.filter((app) => app.stage !== 'rejected').length,
    },
    { to: '/applications/new', label: 'הוספת מועמדות', shortcut: 'N' },
    { to: '/archive', label: 'ארכיון' },
  ]

  return (
    <aside className="sidebar" ref={sidebarRef}>
      <Logo to="/home" className="sidebar-logo" />

      <Button
        to="/update"
        variant="accent"
        fullWidth
        aria-keyshortcuts="U"
      >
        זיהוי ועדכון
      </Button>

      <nav className="sidebar-nav" aria-label="ניווט ראשי">
        {links.map((link) => {
          const active = pathname === link.to
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`sidebar-link ${active ? 'is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              aria-keyshortcuts={link.shortcut}
            >
              <span className="sidebar-link-label">
                <span className="sidebar-link-text">{link.label}</span>
                <span className="sidebar-link-arrow" aria-hidden="true">
                  ←
                </span>
              </span>
              {link.count > 0 && <span className="sidebar-count">{link.count}</span>}
            </Link>
          )
        })}
      </nav>

      <CalendarButton />

      <Link
        to="/profile"
        className={`sidebar-link sidebar-profile ${pathname === '/profile' ? 'is-active' : ''}`}
        aria-current={pathname === '/profile' ? 'page' : undefined}
      >
        <span className="sidebar-link-label">
          <span className="sidebar-link-text">פרופיל</span>
          <span className="sidebar-link-arrow" aria-hidden="true">
            ←
          </span>
        </span>
      </Link>

      {/* The line under the current page (placed by useSlidingLine) */}
      <span ref={lineRef} className="sidebar-line" aria-hidden="true" />
    </aside>
  )
}

/**
 * "יומן": a small calendar icon next to the links. A click opens the month calendar (MiniCalendar)
 * in a small window next to the sidebar, level with the button; it closes with X, Escape, a click
 * outside it or a second click on the button, and the focus goes back to the button.
 */
function CalendarButton() {
  const [top, setTop] = useState(null) // where the window opens; null: closed
  const buttonRef = useRef(null)
  const windowRef = useRef(null)
  const open = top !== null
  useExitAnimation(windowRef, open)

  function close({ restoreFocus = true } = {}) {
    setTop(null)
    if (restoreFocus) buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined
    windowRef.current?.querySelector('.sidebar-cal-close')?.focus()
    const onPointer = (e) => {
      if (windowRef.current?.contains(e.target) || buttonRef.current?.contains(e.target)) return
      close({ restoreFocus: false })
    }
    const onKey = (e) => {
      // A day's own window inside the calendar closes first
      if (e.key === 'Escape' && !windowRef.current?.querySelector('.mini-cal-popover')) close()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`sidebar-link sidebar-cal-button${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => (open ? close() : setTop(buttonRef.current.getBoundingClientRect().top))}
      >
        <Icon name="calendar" strokeWidth={1.8} />
        <span className="sidebar-link-text">יומן</span>
      </button>
      {open && (
        <div ref={windowRef} className="sidebar-cal-window" role="dialog" aria-label="יומן" style={{ top }}>
          <button type="button" className="sidebar-cal-close" onClick={() => close()} aria-label="סגירת היומן">
            <Icon name="close" strokeWidth={2} />
          </button>
          <MiniCalendar />
        </div>
      )}
    </>
  )
}
