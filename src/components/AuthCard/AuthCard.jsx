import { Link } from 'react-router-dom'
import FeatureList from '../FeatureList/FeatureList.jsx'
import './AuthCard.css'

/**
 * Glass card in the middle of the screen for the login, register and forgot-password pages:
 * the ג'ובטרק logo, a title, a subtitle, the form (children) and links to the other pages below.
 * Desktop: a glass panel next to the card says what JobTrack does, so the screen is not empty around the card.
 *
 * Props: title, subtitle, footer (links under the card), children
 */
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <main className="auth">
      <div className="auth-column">
        <div className="auth-card glass">
          <Link to="/" className="auth-logo">
            ג'ובטרק
          </Link>
          <h1 className="auth-title">{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          {children}
        </div>
        {footer && <div className="auth-footer">{footer}</div>}
      </div>

      <aside className="auth-side" aria-labelledby="auth-side-title">
        <h2 id="auth-side-title" className="auth-side-title">
          כל החיפוש. מקום אחד.
        </h2>
        <FeatureList />
      </aside>
    </main>
  )
}
