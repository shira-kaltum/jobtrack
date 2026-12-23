import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { applications, needsFollowUp } from '../../data/applications.js'
import { eventsThisWeek } from '../../utils/calendar.js'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import './Sidebar.css'

// "מחכות לבירור" opens the home screen at its "כדאי לבדוק" card
const CHECK_HASH = '#check-card-title'

/**
 * Desktop side navigation (from 1024px): a plain panel, 260px wide and the full height of the screen,
 * fixed on the right – the same on every app page. Hidden on mobile, where the Footer is used.
 * Logo, "זיהוי ועדכון", links with small counters (from the sample data), and פרופיל at the bottom.
 * The current page's link has a light pink background.
 */
export default function Sidebar() {
  const { pathname, hash } = useLocation()

  // After "מחכות לבירור": scroll to the card (React Router does not scroll to a #hash by itself)
  useEffect(() => {
    if (hash === CHECK_HASH) document.getElementById(CHECK_HASH.slice(1))?.scrollIntoView({ block: 'start' })
  }, [pathname, hash])

  const links = [
    {
      to: '/home',
      label: 'המסלול שלי',
      icon: 'home',
      count: applications.filter((app) => app.stage !== 'rejected').length,
      active: pathname === '/home' && hash !== CHECK_HASH,
    },
    {
      to: `/home${CHECK_HASH}`,
      label: 'מחכות לבירור',
      icon: 'bell',
      count: applications.filter((app) => needsFollowUp(app)).length,
      highlight: true,
      active: pathname === '/home' && hash === CHECK_HASH,
    },
    {
      to: '/calendar',
      label: 'יומן',
      icon: 'calendar',
      count: eventsThisWeek(applications).length,
      active: pathname === '/calendar',
    },
    { to: '/applications/new', label: 'הוספת מועמדות', icon: 'plus', active: pathname === '/applications/new' },
    { to: '/archive', label: 'ארכיון', icon: 'archive', active: pathname === '/archive' },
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
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`sidebar-link ${link.active ? 'is-active' : ''}`}
            aria-current={link.active ? 'page' : undefined}
          >
            <Icon name={link.icon} strokeWidth={1.8} />
            <span className="sidebar-link-label">{link.label}</span>
            {link.count > 0 && (
              <span className={`sidebar-count ${link.highlight ? 'is-highlight' : ''}`}>{link.count}</span>
            )}
          </Link>
        ))}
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