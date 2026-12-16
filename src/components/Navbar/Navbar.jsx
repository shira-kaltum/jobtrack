import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../Icon.jsx'
import './Navbar.css'

/**
 * Top bar: round back button (start side), screen title in the center,
 * optional round action button (end side), e.g. notifications or favorite.
 *
 * Props:
 * - title: screen title
 * - showBack: show the back button (default true)
 * - backTo: where to go when there is no history to go back to (default /home)
 * - action: { icon, label, onClick, tone } – optional button on the other side;
 *   tone: 'primary' colors the icon raspberry (like the heart on the application screen)
 */
export default function Navbar({ title, showBack = true, backTo = '/home', action }) {
  const navigate = useNavigate()
  const location = useLocation()

  function handleBack() {
    // location.key is 'default' when the user landed directly on this page
    if (location.key !== 'default') navigate(-1)
    else navigate(backTo)
  }

  return (
    <header className="navbar">
      <div className="navbar-slot">
        {showBack && (
          <button type="button" className="navbar-button glass" onClick={handleBack} aria-label="חזרה">
            <Icon name="chevronRight" strokeWidth={2} />
          </button>
        )}
      </div>

      <h1 className="navbar-title">{title}</h1>

      <div className="navbar-slot navbar-slot-end">
        {action && (
          <button
            type="button"
            className={`navbar-button glass ${action.tone === 'primary' ? 'is-primary' : ''}`}
            onClick={action.onClick}
            aria-label={action.label}
          >
            <Icon name={action.icon} strokeWidth={1.8} />
          </button>
        )}
      </div>
    </header>
  )
}
