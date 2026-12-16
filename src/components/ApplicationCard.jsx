import { Link } from 'react-router-dom'
import StageBadge from './StageBadge.jsx'
import StageTrack from './StageTrack.jsx'
import ChannelIcon from './ChannelIcon.jsx'
import { formatDate } from '../utils/format.js'

export default function ApplicationCard({ app }) {
  const last = app.events[app.events.length - 1]
  return (
    <Link to={`/applications/${app.id}`} className={`card app-card ${app.stage === 'rejected' ? 'is-rejected' : ''}`}>
      <div className="app-card-head">
        <span className={`avatar tone-${app.stage}`}>{app.company.charAt(0)}</span>
        <div className="app-card-title">
          <strong className="company">{app.company}</strong>
          <span className="role">{app.role}</span>
        </div>
        <StageBadge stage={app.stage} />
      </div>

      <StageTrack stage={app.stage} />

      {last && (
        <div className="app-card-foot">
          <ChannelIcon channel={last.channel} size="sm" />
          <span className="last-event">{last.summary}</span>
          <span className="last-date">{formatDate(last.date)}</span>
        </div>
      )}
    </Link>
  )
}
