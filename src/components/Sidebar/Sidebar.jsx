import { Link, useLocation } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import { eventsThisWeek } from '../../utils/calendar.js'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import './Sidebar.css'

/**
 * Desktop side navigation (from 1024px): a plain panel, 260px wide and the full height of the screen,
 * fixed on the right – the same on every app page. Hidden on mobile, where the Footer is used.
 * Logo, "זיהוי ועדכון", links with small counters (from the sample data), and פרופיל at the bottom.
 * The current page's link has a light pink background.
 */
export default function Sidebar() {
  const { pathname } = useLocation()

  const links = [
    {
      to: '/home',
      label: 'המסלול שלי',
      icon: 'home',
      count: applications.filter((app) => app.stage !== 'rejected').length,
    },
    { to: '/calendar', label: 'יומן', icon: 'calendar', count: eventsThisWeek(applications).length },
    { to: '/applications/new', label: 'הוספת מועמדות', icon: 'plus' },
    { to: '/archive', label: 'ארכיון', icon: 'archive' },
  ]

  return (
    <aside className="sidebar">
      <Link to="/home" className="sidebar-logo">
        <span className="sidebar-logo-mark" aria-hidden="true">
          ג
        </span>
        ג'ובטרק
      </Link>

      <Button to="/update" variant="accent" fullWidth icon={<Icon name="clipboard" strokeWidth={2} />}>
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
              <Icon name={link.icon} strokeWidth={1.8} />
              <span className="sidebar-link-label">{link.label}</span>
              {link.count > 0 && <span className="sidebar-count">{link.count}</span>}
            </Link>
          )
        })}
      </nav>

      <Link
        to="/profile"
        className={`sidebar-link sidebar-profile ${pathname === '/profile' ? 'is-active' : ''}`}
        aria-current={pathname === '/profile' ? 'page' : undefined}
      >
        <Icon name="user" strokeWidth={1.8} />
        <span className="sidebar-link-label">פרופיל</span>
      </Link>
    </aside>
  )
}
