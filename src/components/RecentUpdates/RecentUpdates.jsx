import { Link } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import { timeAgo } from '../../utils/dates.js'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import StageTag from '../StageTag/StageTag.jsx'
import './RecentUpdates.css'

/**
 * "עדכונים אחרונים": the latest history entries from all applications, newest first.
 * Each row opens its application. Used on the update page, the home screen and the profile.
 *
 * Props:
 * - limit: how many updates (default 3)
 * - title: the heading (default "עדכונים אחרונים")
 * - id: id of the heading (must be unique on the page)
 */
export default function RecentUpdates({ limit = 3, title = 'עדכונים אחרונים', id = 'recent-title', className = '' }) {
  const recent = applications
    .flatMap((app) => app.history.map((entry) => ({ app, entry })))
    .sort((a, b) => new Date(b.entry.date) - new Date(a.entry.date))
    .slice(0, limit)

  return (
    <section className={`recent glass ${className}`} aria-labelledby={id}>
      <h2 id={id} className="recent-title">
        {title}
      </h2>
      <ul className="recent-list">
        {recent.map(({ app, entry }) => (
          <li key={`${app.id}-${entry.date}`}>
            <Link to={`/applications/${app.id}`} className="recent-item">
              <CompanyLogo company={app.company} />
              <span className="recent-text">
                <span className="recent-company">{app.company}</span>
                <span className="recent-note">{entry.text}</span>
                <span className="recent-when">{timeAgo(entry.date)}</span>
              </span>
              {entry.stage && <StageTag stage={entry.stage} />}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}