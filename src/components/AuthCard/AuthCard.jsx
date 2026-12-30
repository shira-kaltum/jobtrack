import FeatureList from '../FeatureList/FeatureList.jsx'
import FlightPath from '../FlightPath/FlightPath.jsx'
import Logo from '../Logo/Logo.jsx'
import './AuthCard.css'

// A short line in the card's top corner, and the plane resting at its end (point 2).
// After logging in, the plane takes off along the rest of the way and fades out of the card.
const WAY = [
  [100, 58],
  [66, 46],
  [36, 26],
  [10, 8],
  [-40, -22],
  [-110, -56],
]

/**
 * The form in the middle of the screen for the login, register and forgot-password pages, on a flat
 * surface with a thin line around it: the ג'ובטרק logo, a title, a subtitle, the form (children)
 * and links to the other pages below. Desktop: next to it, what JobTrack does.
 *
 * Props: title, subtitle, footer (links under the card), children,
 * takeoff: true → the plane takes off (just before the next screen opens, hooks/useTakeoff.js)
 */
export default function AuthCard({ title, subtitle, footer, takeoff = false, children }) {
  return (
    <main className="auth">
      <div className="auth-column">
        <div className="auth-card glass">
          <FlightPath
            className="auth-flight"
            width={104}
            height={64}
            points={WAY}
            startAt={0}
            progressAt={takeoff ? WAY.length - 1 : 2}
            duration="--journey-takeoff"
            delay={takeoff ? null : '--motion-enter'}
            planeScale={0.8}
            vanish
            wobble={1.5}
            seed={5}
          />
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
