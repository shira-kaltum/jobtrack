import { Link } from 'react-router-dom'
import './AuthCard.css'

/**
 * Glass card in the middle of the screen for the login, register and forgot-password pages:
 * the ג'ובטרק logo, a title, a subtitle, the form (children) and links to the other pages below.
 *
 * Props: title, subtitle, footer (links under the card), children
 */
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <main className="auth">
      <div className="auth-card glass">
        <Link to="/" className="auth-logo">
          ג'ובטרק
        </Link>
        <h1 className="auth-title">{title}</h1>
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        {children}
      </div>
      {footer && <div className="auth-footer">{footer}</div>}
    </main>
  )
}
