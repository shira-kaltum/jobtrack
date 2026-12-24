import { Link } from 'react-router-dom'
import StageTag from '../StageTag/StageTag.jsx'
import './ApplicationCard.css'

// Six deep, quiet logo colors. Each company always gets the same one, chosen from its name
// by a simple string hash (the multiplier spreads the sample companies over all six colors).
const LOGO_TONES = ['navy', 'olive', 'mustard', 'bordeaux', 'teal', 'plum']

function logoTone(company = '') {
  let hash = 0
  for (const char of company) hash = (hash * 124 + char.charCodeAt(0)) % 1000003
  return LOGO_TONES[hash % LOGO_TONES.length]
}

// Small square in the company's color with its first letter in white
export function CompanyLogo({ company }) {
  return (
    <span className={`company-logo tone-${logoTone(company)}`} aria-hidden="true">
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
 */
export default function ApplicationCard({ company, role, stage, meta, to, className = '' }) {
  const content = (
    <>
      <CompanyLogo company={company} />

      <span className="application-card-text">
        <span className="application-card-title">
          <span className="application-card-company">{company}</span>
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
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  return <div className={classes}>{content}</div>
}
