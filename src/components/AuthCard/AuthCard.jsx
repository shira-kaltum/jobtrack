import FeatureList from '../FeatureList/FeatureList.jsx'
import Logo from '../Logo/Logo.jsx'
import './AuthCard.css'

/**
 * The form in the middle of the screen for the login, register and forgot-password pages, on a flat
 * surface with a thin line around it: the ג'ובטרק logo, a title, a subtitle, the form (children)
 * and links to the other pages below. Desktop: next to it, what JobTrack does.
 *
 * Props: title, subtitle, footer (links under the card), children
 */
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <main className="auth">
      <div className="auth-column">
        <div className="auth-card glass">
          <Logo to="/" className="auth-logo" />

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
