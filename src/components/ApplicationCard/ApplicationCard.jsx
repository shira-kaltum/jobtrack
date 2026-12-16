import { Link } from 'react-router-dom'
import StageTag from '../StageTag/StageTag.jsx'
import './ApplicationCard.css'

// Pastel logo colors, chosen by the company name so each company always gets the same one
const LOGO_TONES = ['peach', 'butter', 'blush']

function logoTone(company = '') {
  let sum = 0
  for (const char of company) sum += char.charCodeAt(0)
  return LOGO_TONES[sum % LOGO_TONES.length]
}

// Round pastel circle with the company's first letter
export function CompanyLogo({ company }) {
  return (
    <span className={`company-logo tone-${logoTone(company)}`} aria-hidden="true">
      {company?.charAt(0).toUpperCase()}
    </span>
  )
}

/**
 * One application row: logo circle, company · role, optional meta line, and stage tag.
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
          {role && <> · {role}</>}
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
