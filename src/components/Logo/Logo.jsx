import { Link } from 'react-router-dom'
import './Logo.css'

/**
 * The ג'ובטרק logo: a small blue square with ג, and the name in the heading font.
 * Used in the sidebar and on the login / register / forgot-password pages.
 *
 * Props: to (where it links), className
 */
export default function Logo({ to, className = '' }) {
  return (
    <Link to={to} className={`logo ${className}`}>
      <span className="logo-mark" aria-hidden="true">
        ג
      </span>
      ג'ובטרק
    </Link>
  )
}
