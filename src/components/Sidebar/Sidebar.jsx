import { Link, NavLink } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import './Sidebar.css'

const LINKS = [
  { to: '/home', label: 'המסלול שלי', icon: 'home' },
  { to: '/applications/new', label: 'הוספת מועמדות', icon: 'plus' },
  { to: '/profile', label: 'פרופיל', icon: 'user' },
]

/**
 * Desktop side navigation (from 1024px), fixed on the right.
 * Replaces the Footer on wide screens; hidden on mobile.
 */
export default function Sidebar() {
  return (
    <aside className="sidebar glass">
      <Link to="/home" className="sidebar-logo">
        ג'ובטרק
      </Link>

      <Button to="/update" variant="accent" fullWidth icon={<Icon name="clipboard" strokeWidth={2} />}>
        זיהוי ועדכון
      </Button>

      <nav className="sidebar-nav" aria-label="ניווט ראשי">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end className="sidebar-link">
            <Icon name={link.icon} strokeWidth={1.8} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
