import { Link, useLocation } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import Button from '../Button/Button.jsx'
import Logo from '../Logo/Logo.jsx'
import MiniCalendar from '../MiniCalendar/MiniCalendar.jsx'
import './Sidebar.css'

/**
 * Desktop side navigation (from 1024px): a plain panel, 260px wide and the full height of the screen,
 * fixed on the right – the same on every app page. Hidden on mobile, where the Footer is used.
 * Logo, "זיהוי ועדכון", text links (המסלול שלי with a small counter), a small month calendar,
 * and פרופיל at the bottom. The current page's link is pink with a line under it.
 */
export default function Sidebar() {
  const { pathname } = useLocation()

  const links = [
    {
      to: '/home',
      label: 'המסלול שלי',
      count: applications.filter((app) => app.stage !== 'rejected').length,
    },
    { to: '/applications/new', label: 'הוספת מועמדות' },
    { to: '/archive', label: 'ארכיון' },
  ]

  return (
    <aside className="sidebar">
      <Logo to="/home" className="sidebar-logo" />

      <Button to="/update" variant="accent" fullWidth>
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
            >
              <span className="sidebar-link-label">{link.label}</span>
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
        <span className="sidebar-link-label">פרופיל</span>
      </Link>
    </aside>
  )
}
