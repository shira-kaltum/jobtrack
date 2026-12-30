import Logo from '../Logo/Logo.jsx'
import Peep from '../Peep/Peep.jsx'
import './AuthCard.css'

// Register: a few crumpled notes fly softly into one tidy folder – at last she collects everything.
// Each note starts above the folder (x, y, its tilt) and flies to the folder's mouth (tx, ty).
const NOTES = [
  { x: 30, y: 18, r: -14, tx: 42, ty: 62 },
  { x: 80, y: 8, r: 10, tx: -6, ty: 72 },
  { x: 120, y: 30, r: -6, tx: -44, ty: 50 },
]

function CollectScene() {
  return (
    <svg className="auth-collect" viewBox="0 0 150 150" aria-hidden="true" focusable="false">
      <path className="auth-collect-ink" d="M22 72 H58 L66 64 H128 V132 H22 Z" />
      {NOTES.map((note, i) => (
        <g key={i} transform={`translate(${note.x} ${note.y})`}>
          <g
            className="auth-note"
            style={{ '--i': i, '--tx': `${note.tx}px`, '--ty': `${note.ty}px`, '--r': `${note.r}deg` }}
          >
            <rect x="-13" y="-13" width="26" height="26" />
            <path d="M-13 -3 L2 2 L13 -8 M2 2 L-4 13" />
          </g>
        </g>
      ))}
      <path className="auth-collect-ink" d="M16 86 H134 L128 138 H22 Z" />
      <path className="auth-collect-line" d="M60 110 H90" />
    </svg>
  )
}

/**
 * The form in the middle of the screen for the login, register and forgot-password pages, on a flat
 * surface with a thin line around it: the ג'ובטרק logo, a title, a subtitle, the form (children)
 * and links to the other pages below. Next to it the story goes on: the same woman as on the landing
 * page (Peep), now hopeful and relieved, with a headline. Desktop: the form on one side, she and the
 * headline on the other. Phone: she is small above the form, next to the headline.
 *
 * Props: title, subtitle, footer (links under the card), children,
 * sideTitle, sideText (the headline next to her), poses and pose (components/Peep),
 * scene: 'collect' – notes flying into a folder next to her (register).
 */
export default function AuthCard({ title, subtitle, footer, children, sideTitle, sideText, poses, pose, scene }) {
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
        <div className="auth-side-art">
          <Peep className="auth-peep" poses={poses} pose={pose} desk />
          {scene === 'collect' && <CollectScene />}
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
