import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { applications as allApplications, currentUser, needsFollowUp, SOURCES } from '../data/applications.js'
import { dayLetter, daysSince, eventWhen, isSameDay, startOfDay, timeAgo, timeOf, workWeek } from '../utils/dates.js'
import { useIsDesktop } from '../hooks/useMediaQuery.js'
import ApplicationCard, { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon.jsx'
import Notifications from '../components/Notifications/Notifications.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import { getReminders } from '../utils/reminders.js'
import { HOW_STEPS } from '../data/howItWorks.js'
import './HomePage.css'

const EVENT_LABELS = { interview: 'ראיון', screening: 'שיחה' }

const FILTERS = [
  { id: 'all', label: 'הכל' },
  { id: 'applied', label: 'הוגש' },
  { id: 'screening', label: 'שיחה' },
  { id: 'interview', label: 'ראיון' },
  { id: 'offer', label: 'הצעה' },
  { id: 'rejected', label: 'נדחה' },
]

export default function HomePage() {
  const [searchParams] = useSearchParams()
  const isDesktop = useIsDesktop()
  const [query, setQuery] = useState('')

  // /home?empty=1 shows the empty state even when there is data
  const applications = searchParams.get('empty') === '1' ? [] : allApplications
  const isEmpty = applications.length === 0
  const now = new Date()
  const interviewToday = applications.some(
    (app) => app.nextEvent?.type === 'interview' && isSameDay(app.nextEvent.at, now),
  )
  const waiting = applications.filter((app) => needsFollowUp(app)).length

  return (
    <div className="home">
      <header className="home-header">
        <div>
          <p className="home-hello">
            {greeting(now)} {currentUser.name}
          </p>
          <h1 className="home-title">
            <PersonalTitle interviewToday={interviewToday} waiting={waiting} />
          </h1>
        </div>
        <div className="home-header-actions">
          {/* Desktop: the search sits in the header, next to the notifications button */}
          {isDesktop && !isEmpty && <SearchField value={query} onChange={setQuery} />}
          <Notifications reminders={isEmpty ? [] : getReminders(applications, now)} />
        </div>
      </header>

      {isEmpty ? (
        <EmptyState />
      ) : (
        <Dashboard applications={applications} query={query} setQuery={setQuery} isDesktop={isDesktop} />
      )}
    </div>
  )
}

// "בוקר טוב" until 12:00, "צהריים טובים" until 17:00, then "ערב טוב"
function greeting(date) {
  const hour = date.getHours()
  if (hour >= 5 && hour < 12) return 'בוקר טוב'
  if (hour >= 12 && hour < 17) return 'צהריים טובים'
  return 'ערב טוב'
}

// The heading talks to the user: an interview today comes first, then applications that wait for a check
function PersonalTitle({ interviewToday, waiting }) {
  if (interviewToday) {
    return (
      <>
        יש לך <mark className="home-title-mark">ראיון היום</mark>
      </>
    )
  }
  if (waiting === 1) return 'מועמדות אחת מחכה לבירור'
  if (waiting > 1) return `${waiting} מועמדויות מחכות לבירור`
  return 'המסלול שלי'
}

/* ---------- With applications ---------- */

function Dashboard({ applications, query, setQuery, isDesktop }) {
  const today = new Date()
  const [selectedDay, setSelectedDay] = useState(startOfDay(today))
  const [filterOpen, setFilterOpen] = useState(false)
  const [stageFilter, setStageFilter] = useState('all')

  // All upcoming interviews and calls, earliest first
  const events = useMemo(
    () =>
      applications
        .filter((app) => app.nextEvent)
        .map((app) => ({ ...app.nextEvent, app }))
        .sort((a, b) => new Date(a.at) - new Date(b.at)),
    [applications],
  )

  // The first event on or after the selected day (on desktop: from today)
  const fromDay = isDesktop ? startOfDay(today) : selectedDay
  const nextEvent = events.find((event) => new Date(event.at) >= fromDay)

  // Applications with a follow-up reminder whose time has passed, the longest wait first
  const toCheck = applications
    .filter((app) => needsFollowUp(app))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
  const checkCard = toCheck.length > 0 && <CheckCard applications={toCheck} />

  const visible = applications
    .filter((app) => stageFilter === 'all' || app.stage === stageFilter)
    .filter((app) => {
      const q = query.trim().toLowerCase()
      return !q || `${app.company} ${app.role}`.toLowerCase().includes(q)
    })
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

  const filters = (
    <div className="home-filters">
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`home-filter ${stageFilter === filter.id ? 'is-active' : ''}`}
          aria-pressed={stageFilter === filter.id}
          onClick={() => setStageFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )

  const listTitle = <h2 className="home-list-title">כל המועמדויות · {applications.length}</h2>

  /* Desktop: wide column with filters + table, narrow column with the event and the week */
  if (isDesktop) {
    return (
      <div className="home-columns">
        <div className="home-main">
          <section className="home-list">
            {listTitle}
            {filters}
            {visible.length > 0 ? (
              <ApplicationsTable applications={visible} />
            ) : (
              <p className="home-no-results">לא נמצאו מועמדויות</p>
            )}
          </section>
          {/* Under the table: what happened lately, so the wide column is not empty next to the side cards */}
          <RecentUpdates limit={4} id="home-recent-title" />
        </div>

        <aside className="home-aside">
          {nextEvent && <EventCard event={nextEvent} />}
          <div className="home-stats">
            <StatCard value={applications.filter((app) => app.stage !== 'rejected').length} label="מועמדויות פתוחות" />
            <StatCard value={toCheck.length} label="מחכות לבירור" highlight={toCheck.length > 0} />
          </div>
          {checkCard}
          <WeekCard events={events} />
        </aside>
      </div>
    )
  }

  /* Mobile */
  return (
    <>
      <div className="home-search-row">
        <SearchField value={query} onChange={setQuery} />
        <Link to="/applications/new" className="home-add" aria-label="הוספת מועמדות">
          <Icon name="plus" strokeWidth={2} />
        </Link>
      </div>

      <div className="home-days" aria-label="ימים בשבוע">
        {workWeek(today).map((day) => {
          const selected = isSameDay(day, selectedDay)
          const hasEvent = events.some((event) => isSameDay(event.at, day))
          return (
            <button
              key={day.toISOString()}
              type="button"
              className={`home-day glass ${selected ? 'is-selected' : ''}`}
              aria-pressed={selected}
              aria-label={`יום ${dayLetter(day)}' ${day.getDate()}${hasEvent ? ', יש אירוע' : ''}`}
              onClick={() => setSelectedDay(day)}
            >
              <span className="home-day-letter">{dayLetter(day)}</span>
              <span className="home-day-number">{day.getDate()}</span>
              <span className={`home-day-dot ${hasEvent ? 'is-visible' : ''}`} />
            </button>
          )
        })}
      </div>

      {nextEvent && <EventCard event={nextEvent} />}

      {checkCard}

      <section className="home-list">
        <div className="home-list-head">
          {listTitle}
          <button
            type="button"
            className="home-filter-toggle"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((open) => !open)}
          >
            סינון
          </button>
        </div>

        {filterOpen && filters}

        {visible.length > 0 ? (
          <ul className="home-cards">
            {visible.map((app) => (
              <li key={app.id}>
                <ApplicationCard
                  company={app.company}
                  role={app.role}
                  stage={app.stage}
                  meta={
                    <>
                      עודכן {timeAgo(app.updatedAt)}
                      {needsFollowUp(app) && <CheckMark />}
                    </>
                  }
                  to={`/applications/${app.id}`}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="home-no-results">לא נמצאו מועמדויות</p>
        )}
      </section>
    </>
  )
}

function SearchField({ value, onChange }) {
  return (
    <label className="home-search glass">
      <Icon name="search" strokeWidth={1.8} />
      <input
        type="search"
        className="home-search-input"
        placeholder="חיפוש מועמדות"
        aria-label="חיפוש מועמדות"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function ApplicationsTable({ applications }) {
  const navigate = useNavigate()

  return (
    <div className="home-table-card glass">
      <table className="home-table">
        <thead>
          <tr>
            <th scope="col">חברה</th>
            <th scope="col">תפקיד</th>
            <th scope="col">שלב</th>
            <th scope="col">עודכן</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            // The company link is the accessible target; clicking anywhere on the row also opens it
            <tr key={app.id} onClick={() => navigate(`/applications/${app.id}`)}>
              <td>
                <Link to={`/applications/${app.id}`} className="home-table-company">
                  <CompanyLogo company={app.company} />
                  {app.company}
                </Link>
                {needsFollowUp(app) && <CheckMark />}
              </td>
              <td>{app.role}</td>
              <td>
                <StageTag stage={app.stage} />
              </td>
              <td className="home-table-muted">{timeAgo(app.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Small desktop card with one big number. highlight: butter background (something waits for the user)
function StatCard({ value, label, highlight = false }) {
  return (
    <p className={`stat-card glass ${highlight ? 'is-highlight' : ''}`}>
      <span className="stat-card-value">{value}</span>
      <span className="stat-card-label">{label}</span>
    </p>
  )
}

// Small bell next to an application that waits for a check
function CheckMark() {
  return (
    <span className="home-check-mark" title="כדאי לבדוק">
      <Icon name="bell" strokeWidth={2} />
      <span className="visually-hidden">כדאי לבדוק</span>
    </span>
  )
}

// "כדאי לבדוק": applications with no update since the reminder time the user chose
function CheckCard({ applications }) {
  return (
    <section className="check-card glass" aria-labelledby="check-card-title">
      <h2 id="check-card-title" className="check-card-title">
        <span className="check-card-icon" aria-hidden="true">
          <Icon name="bell" strokeWidth={1.8} />
        </span>
        כדאי לבדוק
      </h2>
      <p className="check-card-text">עבר זמן בלי עדכון. אולי כדאי לשלוח הודעה קצרה.</p>
      <ul className="check-card-list">
        {applications.map((app) => (
          <li key={app.id}>
            <Link to={`/applications/${app.id}`} className="check-item">
              <CompanyLogo company={app.company} />
              <span className="check-item-text">
                <span className="check-item-title">
                  {app.company} · {app.role}
                </span>
                <span className="check-item-meta">{daysSince(app.updatedAt)} ימים בלי עדכון</span>
              </span>
              <Icon name="chevronLeft" strokeWidth={1.8} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function EventCard({ event }) {
  const { app } = event
  const source = SOURCES[app.source]

  return (
    // The title link covers the whole card; "איך להתכונן" sits above it and opens the tips
    <article className="event-card glass">
      <div className="event-card-art">
        <span className="event-ring event-ring-outer" aria-hidden="true">
          <span className="event-ring event-ring-gap">
            <span className="event-ring event-ring-inner">
              <span className="event-ring event-ring-center" />
            </span>
          </span>
        </span>
        <StageTag stage={event.type} className="event-card-tag">
          {EVENT_LABELS[event.type]} · {eventWhen(event.at)}
        </StageTag>
      </div>

      <div className="event-card-body">
        <h2 className="event-card-title">
          <Link to={`/applications/${app.id}`} className="event-card-link">
            {app.company} · {app.role}
          </Link>
        </h2>
        <p className="event-card-sub">הוגש {timeAgo(app.appliedAt)}</p>
        <ul className="event-card-info">
          <li>
            <Icon name="pin" strokeWidth={1.8} />
            {event.location}
          </li>
          {source && (
            <li>
              <Icon name={source.icon} strokeWidth={1.8} />
              {source.label}
            </li>
          )}
          <li>
            <Icon name="briefcase" strokeWidth={1.8} />
            {app.jobType}
          </li>
        </ul>
        <Link to={`/applications/${app.id}#prep`} className="event-card-prep">
          איך להתכונן
          <Icon name="chevronLeft" strokeWidth={2} />
        </Link>
      </div>
    </article>
  )
}

// Interviews and calls from today until the end of this week (Saturday)
function WeekCard({ events }) {
  const today = startOfDay(new Date())
  const weekEnd = workWeek(today)[5]
  weekEnd.setDate(weekEnd.getDate() + 2) // up to the start of Sunday

  const thisWeek = events.filter((event) => {
    const at = new Date(event.at)
    return at >= today && at < weekEnd
  })

  return (
    <section className="week-card glass">
      <h2 className="week-card-title">השבוע</h2>
      {thisWeek.length === 0 ? (
        <p className="week-card-empty">אין ראיונות או שיחות השבוע</p>
      ) : (
        <ul className="week-card-list">
          {thisWeek.map((event) => (
            <li key={event.app.id}>
              <Link to={`/applications/${event.app.id}`} className="week-item">
                <span className="week-item-date">
                  <span className="week-item-letter">{dayLetter(event.at)}</span>
                  <span className="week-item-number">{new Date(event.at).getDate()}</span>
                </span>
                <span className="week-item-text">
                  <span className="week-item-title">
                    {event.app.company} · {EVENT_LABELS[event.type]}
                  </span>
                  <span className="week-item-meta">
                    {timeOf(event.at)} · {event.location}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ---------- Empty state ---------- */

function EmptyState() {
  return (
    <section className="home-empty">
      <div className="home-empty-art" aria-hidden="true">
        <svg viewBox="0 0 350 380" className="home-empty-path">
          <path className="path-road" d="M120 60 C 200 95, 255 150, 262 205 C 270 270, 180 310, 70 330" />
          <path className="path-line" d="M120 60 C 200 95, 255 150, 262 205 C 270 270, 180 310, 70 330" />
          <circle className="path-stop" cx="120" cy="60" r="10" />
          <circle className="path-stop" cx="262" cy="205" r="10" />
          <circle className="path-here" cx="70" cy="330" r="14" />
        </svg>
        <StageTag stage="interview" className="home-empty-here">
          את כאן
        </StageTag>
      </div>

      <div className="home-empty-content">
        <h2 className="home-empty-title">המסלול שלך עוד ריק</h2>
        <p className="home-empty-text">
          הוסיפי את המועמדות הראשונה,
          <br />
          או הדביקי הודעה ממעסיק
        </p>

        <div className="home-empty-actions">
          <Button variant="secondary" to="/update">
            הדבקת הודעה
          </Button>
          <Button to="/applications/new">הוספת מועמדות</Button>
        </div>
      </div>

      {/* How an update works, so the first visit is not an empty screen */}
      <section className="home-how" aria-labelledby="home-how-title">
        <h2 id="home-how-title" className="home-how-title">
          איך זה עובד
        </h2>
        <ol className="home-how-steps">
          {HOW_STEPS.map((step, i) => (
            <li key={step} className="home-how-step glass">
              <span className="home-how-number" aria-hidden="true">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </section>
  )
}
