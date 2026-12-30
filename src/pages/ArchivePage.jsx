import { Link } from 'react-router-dom'
import { applications } from '../data/applications.js'
import { archivedSamples } from '../data/archive.js'
import { fullDate } from '../utils/dates.js'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Button from '../components/Button/Button.jsx'
import Peep from '../components/Peep/Peep.jsx'
import './ArchivePage.css'

/**
 * ארכיון: applications that were rejected or closed, in a soft grey (never red).
 * Rejected applications from the main data open their page; the archive-only samples are plain cards.
 * On top: a quiet sentence, and the woman asleep on a neat stack of closed folders (a little sad, calm).
 */
export default function ArchivePage() {
  const rejected = applications
    .filter((app) => app.stage === 'rejected')
    .map((app) => ({
      id: app.id,
      company: app.company,
      role: app.role,
      closed: 'rejected',
      note: app.history[app.history.length - 1].text,
      closedAt: app.updatedAt,
      to: `/applications/${app.id}`,
    }))
  const items = [...rejected, ...archivedSamples].sort((a, b) => new Date(b.closedAt) - new Date(a.closedAt))

  return (
    <div className="archive">
      <header className="archive-top">
        <h1 className="archive-heading">לא כל ניסיון מגיע ליעד. גם זה חלק מהדרך.</h1>
        <Peep className="archive-peep" pose="sleep" desk />
      </header>

      {items.length === 0 ? (
        <div className="archive-empty">
          <p>עוד לא נסגרה אף מועמדות, כל התהליכים שלך עדיין פתוחים.</p>
          <Button variant="secondary" to="/home">
            חזרה למסלול שלי
          </Button>
        </div>
      ) : (
        <p className="archive-intro">כאן נשמרות מועמדויות שנדחו או שסגרת, למקרה שתרצי לחזור לאחת מהן.</p>
      )}

      <ul className="archive-list">
        {items.map((item) => {
          const content = (
            <>
              <CompanyLogo company={item.company} />
              <span className="archive-text">
                <span className="archive-title">
                  {item.company}
                  <span className="role-line">{item.role}</span>
                </span>
                <span className="archive-note">{item.note}</span>
                <span className="archive-meta">
                  <StageTag stage="rejected">{item.closed === 'rejected' ? 'נדחה' : 'נסגרה'}</StageTag>
                  <span>
                    {item.closed === 'rejected' ? 'נדחתה' : 'נסגרה'} ב-{fullDate(item.closedAt)}
                  </span>
                </span>
              </span>
            </>
          )
          return (
            <li key={item.id}>
              {item.to ? (
                <Link to={item.to} className="archive-item">
                  {content}
                </Link>
              ) : (
                <div className="archive-item">{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
