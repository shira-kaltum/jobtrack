import { Link, useParams } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import StageBadge from '../components/StageBadge.jsx'
import StageTrack from '../components/StageTrack.jsx'
import Timeline from '../components/Timeline.jsx'
import Icon from '../components/Icon.jsx'
import { formatDate } from '../utils/format.js'

export default function ApplicationDetail() {
  const { id } = useParams()
  const { applications } = useJobs()
  const app = applications.find((a) => a.id === id)

  if (!app) {
    return (
      <div className="empty">
        המועמדות לא נמצאה. <Link to="/home">חזרה למסלול</Link>
      </div>
    )
  }

  const { contact } = app

  return (
    <section>
      <Link to="/home" className="back">
        <Icon name="back" size={18} /> חזרה למסלול
      </Link>

      <div className={`detail-hero tone-${app.stage}`}>
        <div className="detail-hero-top">
          <span className="avatar avatar-lg">{app.company.charAt(0)}</span>
          <StageBadge stage={app.stage} />
        </div>
        <h1 className="detail-company">{app.company}</h1>
        <div className="detail-role">{app.role}</div>
        <div className="detail-date">
          <Icon name="calendar" size={16} /> הוגש ב-{formatDate(app.appliedDate)}
        </div>
        <StageTrack stage={app.stage} size="lg" />
      </div>

      <h2 className="section-title">איש קשר</h2>
      <div className="card contact">
        <div className="contact-head">
          <span className="avatar avatar-sm tone-screening">{contact?.name?.charAt(0) || '?'}</span>
          <strong>{contact?.name || 'לא הוזן איש קשר'}</strong>
        </div>
        <div className="contact-actions">
          {contact?.phone && (
            <a href={`tel:${contact.phone}`} className="pill tone-phone">
              <Icon name="phone" size={18} /> <span dir="ltr">{contact.phone}</span>
            </a>
          )}
          {contact?.email && (
            <a href={`mailto:${contact.email}`} className="pill tone-email">
              <Icon name="mail" size={18} /> מייל
            </a>
          )}
        </div>
      </div>

      <div className="section-title-row">
        <h2 className="section-title">מה קרה עד עכשיו</h2>
        <Link to={`/update?app=${app.id}`} className="pill pill-outline">
          <Icon name="plus" size={16} /> עדכון
        </Link>
      </div>
      <div className="card">
        <Timeline events={app.events} />
      </div>
    </section>
  )
}
