import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { applications as allApplications, currentUser, SOURCES } from '../data/applications.js'
import { dayLetter, eventWhen, isSameDay, startOfDay, timeAgo, workWeek } from '../utils/dates.js'
import ApplicationCard from '../components/ApplicationCard/ApplicationCard.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon.jsx'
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
  // /home?empty=1 shows the empty state even when there is data
  const applications = searchParams.get('empty') === '1' ? [] : allApplications

  return (
    <div className="home">
      <header className="home-header">
        <div>
          <p className="home-hello">היי {currentUser.name}</p>
          <h1 className="home-title">המסלול שלי</h1>
        </div>
        <button type="button" className="home-icon-button" aria-label="התראות">
          <Icon name="bell" strokeWidth={1.8} />
        </button>
      </header>

      {applications.length === 0 ? <EmptyState /> : <Dashboard applications={applications} />}
    </div>
  )
}

/* ---------- With applications ---------- */

function Dashboard({ applications }) {
  const today = new Date()
  const [selectedDay, setSelectedDay] = useState(startOfDay(today))
  const [query, setQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [stageFilter, setStageFilter] = useState('all')

  const events = useMemo(
    () =>
      applications
        .filter((app) => app.nextEvent)
        .map((app) => ({ ...app.nextEvent, app }))
        .sort((a, b) => new Date(a.at) - new Date(b.at)),
    [applications],
  )

  // The first event on or after the selected day
  const nextEvent = events.find((event) => new Date(event.at) >= selectedDay)

  const visible = applications
    .filter((app) => stageFilter === 'all' || app.stage === stageFilter)
    .filter((app) => {
      const q = query.trim().toLowerCase()
      return !q || `${app.company} ${app.role}`.toLowerCase().includes(q)
    })
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

  return (
    <>
      {/* Search + add */}
      <div className="home-search-row">
        <label className="home-search">
          <Icon name="search" strokeWidth={1.8} />
          <input
            type="search"
            className="home-search-input"
            placeholder="חיפוש מועמדות"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <Link to="/applications/new" className="home-add" aria-label="הוספת מועמדות">
          <Icon name="plus" strokeWidth={2} />
        </Link>
      </div>

      {/* Day strip */}
      <div className="home-days" aria-label="ימים בשבוע">
        {workWeek(today).map((day) => {
          const selected = isSameDay(day, selectedDay)
          const hasEvent = events.some((event) => isSameDay(event.at, day))
          return (
            <button
              key={day.toISOString()}
              type="button"
              className={`home-day ${selected ? 'is-selected' : ''}`}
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

      {/* Upcoming event */}
      {nextEvent && <EventCard event={nextEvent} />}

      {/* All applications */}
      <section className="home-list">
        <div className="home-list-head">
          <h2 className="home-list-title">כל המועמדויות · {applications.length}</h2>
          <button
            type="button"
            className="home-filter-toggle"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((open) => !open)}
          >
            סינון
          </button>
        </div>

        {filterOpen && (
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
        )}

        {visible.length > 0 ? (
          <ul className="home-cards">
            {visible.map((app) => (
              <li key={app.id}>
                <ApplicationCard
                  company={app.company}
                  role={app.role}
                  stage={app.stage}
                  meta={`עודכן ${timeAgo(app.updatedAt)}`}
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

function EventCard({ event }) {
  const { app } = event
  const source = SOURCES[app.source]

  return (
    <Link to={`/applications/${app.id}`} className="event-card">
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
          {app.company} · {app.role}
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
      </div>
    </Link>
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
    </section>
  )
}
