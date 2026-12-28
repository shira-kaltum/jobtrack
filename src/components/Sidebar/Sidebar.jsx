import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import { useSlidingLine } from '../../hooks/useSlidingLine.js'
import Button from '../Button/Button.jsx'
import Kbd from '../Kbd/Kbd.jsx'
import Logo from '../Logo/Logo.jsx'
import MiniCalendar from '../MiniCalendar/MiniCalendar.jsx'
import './Sidebar.css'

/**
 * Desktop side navigation (from 1024px): a plain panel, 260px wide and the full height of the screen,
 * fixed on the right – the same on every app page. Hidden on mobile, where the Footer is used.
 * Logo, "זיהוי ועדכון" (shortcut U), text links (המסלול שלי with a small counter, הוספת מועמדות with
 * shortcut N), a small month calendar, and פרופיל at the bottom. The current page's link is blue,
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
        icon={<Kbd>U</Kbd>}
        iconPosition="end"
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
              {link.shortcut && <Kbd>{link.shortcut}</Kbd>}
              {link.count > 0 && <span className="sidebar-count">{link.count}</span>}
            </Link>
          )
        })}
      </nav>

      <MiniCalendar />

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
