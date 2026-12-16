import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STAGES } from '../data/mockData.js'
import { useJobs } from '../context/JobsContext.jsx'
import { USER_NAME } from '../config.js'
import ApplicationCard from '../components/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'

// בוחר את הצעד הבא לפי השלב המתקדם ביותר שיש
function nextStep(applications) {
  const find = (stage) => applications.find((a) => a.stage === stage)
  const offer = find('offer')
  if (offer) return { app: offer, title: `לענות להצעה של ${offer.company}` }
  const interview = find('interview')
  if (interview) return { app: interview, title: `להתכונן לראיון ב-${interview.company}` }
  const screening = find('screening')
  if (screening) return { app: screening, title: `להתכונן לשיחה עם ${screening.company}` }
  const applied = find('applied')
  if (applied) return { app: applied, title: `לבדוק מה קורה עם ${applied.company}` }
  return null
}

const ORDER = ['offer', 'interview', 'screening', 'applied', 'rejected']

export default function Board() {
  const { applications } = useJobs()
  const [filter, setFilter] = useState('all')

  const count = (stage) => applications.filter((a) => a.stage === stage).length
  const visible = (filter === 'all' ? applications : applications.filter((a) => a.stage === filter))
    .slice()
    .sort((a, b) => ORDER.indexOf(a.stage) - ORDER.indexOf(b.stage))

  const next = nextStep(applications)
  const lastEvent = next?.app.events[next.app.events.length - 1]

  return (
    <section>
      <h1 className="greeting">{USER_NAME ? `היי ${USER_NAME}` : 'היי!'}</h1>
      <p className="muted greeting-sub">ככה נראה המסלול שלך היום</p>

      <div className="stats">
        <div className="stat tone-applied">
          <Icon name="briefcase" />
          <strong>{applications.length}</strong>
          <span>מועמדויות</span>
        </div>
        <div className="stat tone-interview">
          <Icon name="people" />
          <strong>{count('interview')}</strong>
          <span>ראיונות</span>
        </div>
        <div className="stat tone-offer">
          <Icon name="star" />
          <strong>{count('offer')}</strong>
          <span>הצעות</span>
        </div>
      </div>

      {next && (
        <Link to={`/applications/${next.app.id}`} className="next-step">
          <div>
            <span className="next-step-kicker">הצעד הבא שלך</span>
            <strong className="next-step-title">{next.title}</strong>
            {lastEvent && <span className="next-step-sub">{lastEvent.summary}</span>}
          </div>
          <span className="next-step-arrow"><Icon name="forward" /></span>
        </Link>
      )}

      <div className="filters" role="tablist">
        <button
          role="tab"
          aria-selected={filter === 'all'}
          className={`chip ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          הכל <span className="count">{applications.length}</span>
        </button>
        {STAGES.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={filter === s.id}
            className={`chip ${filter === s.id ? 'active' : ''}`}
            onClick={() => setFilter(s.id)}
          >
            {s.label} <span className="count">{count(s.id)}</span>
          </button>
        ))}
      </div>

      <div className="app-list">
        {visible.length === 0 ? (
          <p className="empty">אין מועמדויות בשלב הזה</p>
        ) : (
          visible.map((a) => <ApplicationCard key={a.id} app={a} />)
        )}
      </div>
    </section>
  )
}
