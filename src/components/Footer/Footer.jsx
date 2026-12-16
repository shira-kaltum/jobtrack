import { NavLink } from 'react-router-dom'
import Icon from '../Icon.jsx'
import './Footer.css'

/**
 * Bottom navigation: בית (start side), פרופיל (end side),
 * and a big round raspberry button in the middle for "זיהוי ועדכון" (/update).
 */
export default function Footer() {
  return (
    <nav className="footer glass" aria-label="ניווט ראשי">
      <div className="footer-inner">
        <NavLink to="/home" className="footer-item">
          <Icon name="home" strokeWidth={1.8} />
          <span>בית</span>
        </NavLink>

        <NavLink to="/update" className="footer-fab" aria-label="זיהוי ועדכון">
          <Icon name="clipboard" strokeWidth={2} />
        </NavLink>

        <NavLink to="/profile" className="footer-item">
          <Icon name="user" strokeWidth={1.8} />
          <span>פרופיל</span>
        </NavLink>
      </div>
    </nav>
  )
}
