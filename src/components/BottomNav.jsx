import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" end className="nav-item">
        <Icon name="route" size={22} />
        <span>המסלול</span>
      </NavLink>

      <Link to="/applications/new" className="nav-fab" aria-label="מועמדות חדשה">
        <Icon name="plus" size={26} strokeWidth={2} />
      </Link>

      <NavLink to="/update" className="nav-item">
        <Icon name="inbox" size={22} />
        <span>עדכון חדש</span>
      </NavLink>
    </nav>
  )
}
