import { Link } from 'react-router-dom'
import StageTag from '../StageTag/StageTag.jsx'
import './ApplicationCard.css'

// Five fixed logo colors. Each company always gets the same one everywhere, chosen from its name
// by a simple string hash (the multiplier gives the 5 open sample companies 5 different colors).
const LOGO_TONES = ['blue', 'coral', 'lilac', 'pink', 'yellow']

function logoTone(company = '') {
  let hash = 0
  for (const char of company) hash = (hash * 111 + char.charCodeAt(0)) % 1000003
  return LOGO_TONES[hash % LOGO_TONES.length]
}

// Small square in the company's color with its first letter in white (other props, e.g. data-shared, go to the square)
export function CompanyLogo({ company, ...rest }) {
  return (
    <span className={`company-logo tone-${logoTone(company)}`} aria-hidden="true" {...rest}>
      {company?.charAt(0).toUpperCase()}
    </span>
  )
}

/**
 * One application row: logo square, the company with the role on a grey line under it, optional meta line, and stage tag.
 *
 * Props:
 * - company, role: text
 * - stage: stage id or Hebrew name (see StageTag)
 * - meta: optional muted line under the title, e.g. "עודכן לפני יומיים"
 * - to: if given, the whole card is a link (e.g. `/applications/${id}`)
 * - sharedId: the application's id, when the card opens into the application's page with a shared
 *   move of its square and name (see utils/pageMotion.js)
 */
export default function ApplicationCard({ company, role, stage, meta, to, sharedId, className = '' }) {
  const shared = sharedId ? { 'data-shared-id': sharedId, 'data-shared': 'card' } : {}
  const content = (
    <>
      <CompanyLogo company={company} data-shared={sharedId ? 'logo' : undefined} />

      <span className="application-card-text">
        <span className="application-card-title">
          <span className="application-card-company" data-shared={sharedId ? 'name' : undefined}>{company}</span>
          {role && <span className="role-line">{role}</span>}
        </span>
        {meta && <span className="application-card-meta">{meta}</span>}
      </span>

      <StageTag stage={stage} />
    </>
  )

  const classes = `application-card glass ${to ? 'is-link' : ''} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...shared}>
        {content}
      </Link>
    )
  }

  return <div className={classes}>{content}</div>
}
