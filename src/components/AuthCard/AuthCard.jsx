import Logo from '../Logo/Logo.jsx'
import Peep from '../Peep/Peep.jsx'
import './AuthCard.css'

/**
 * The form in the middle of the screen for the login, register and forgot-password pages, on a flat
 * surface with a thin line around it: the ג'ובטרק logo, a title, a subtitle, the form (children)
 * and links to the other pages below. Next to it the story goes on: the same woman as on the landing
 * page (Peep), now full of hope (not happy yet: joy is kept for the app), with a headline. Desktop: the form on one side, she and the
 * headline on the other. Phone: she is small above the form, next to the headline.
 *
 * Props: title, subtitle, footer (links under the card), children,
 * sideTitle, sideText (the headline next to her), pose, face, lifted, puzzled and collect
 * (components/Peep): puzzled – only while a red error is shown by a field, she looks confused;
 * collect (register) – which pieces are already in her folder, the drawing is bigger there.
 */
export default function AuthCard({
  title,
  subtitle,
  footer,
  children,
  sideTitle,
  sideText,
  pose,
  face,
  lifted,
  puzzled,
  collect,
}) {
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

      <aside className={`auth-side${collect ? ' is-collecting' : ''}`} aria-labelledby="auth-side-title">
        <div className="auth-side-art">
          <Peep
            className="auth-peep"
            pose={pose}
            face={face}
            lifted={lifted}
            puzzled={puzzled}
            collect={collect}
            desk
          />
        </div>
        <div className="auth-side-words">
          <h2 id="auth-side-title" className="auth-side-title">
            {sideTitle}
          </h2>
          {sideText && <p className="auth-side-text">{sideText}</p>}
        </div>
      </aside>
    </main>
  )
}
