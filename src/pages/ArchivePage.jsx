import { Link } from 'react-router-dom'
import { applications } from '../data/applications.js'
import { fullDate } from '../utils/dates.js'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import './ArchivePage.css'

/**
 * ארכיון: applications that were rejected or closed, in a soft grey (never red).
 * Sample data, read only. Each card opens its application.
 */
export default function ArchivePage() {
  const closed = applications
    .filter((app) => app.stage === 'rejected')
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

  return (
    <div className="archive">
      <p className="archive-intro">
        {closed.length > 0
          ? 'מועמדויות שנדחו או נסגרו נשמרות כאן, כדי שאפשר יהיה לחזור אליהן.'
          : 'אין עדיין מועמדויות בארכיון.'}
      </p>

      <ul className="archive-list">
        {closed.map((app) => {
          const last = app.history[app.history.length - 1]
          return (
            <li key={app.id}>
              <Link to={`/applications/${app.id}`} className="archive-item">
                <CompanyLogo company={app.company} />
                <span className="archive-text">
                  <span className="archive-title">
                    {app.company} · {app.role}
                  </span>
                  <span className="archive-note">{last.text}</span>
                  <span className="archive-meta">
                    <StageTag stage={app.stage} />
                    <span>נסגרה ב-{fullDate(app.updatedAt)}</span>
                  </span>
                </span>
                <Icon name="chevronLeft" strokeWidth={1.8} />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}