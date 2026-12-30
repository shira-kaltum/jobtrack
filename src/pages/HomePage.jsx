import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { applications as allApplications, needsFollowUp, STAGE_LABELS } from '../data/applications.js'
import {
  dayLetter,
  daysSince,
  daysText,
  isSameDay,
  longDate,
  relativeDay,
  startOfDay,
  timeAgo,
  timeRange,
  workWeek,
} from '../utils/dates.js'
import { withPrefix } from '../utils/reminders.js'
import { rememberSharedSource } from '../utils/pageMotion.js'
import { cssNumber, cssTime, onScrollFrame, prefersReducedMotion } from '../utils/motion.js'
import { useIsDesktop } from '../hooks/useMediaQuery.js'
import { useFlip } from '../hooks/useFlip.js'
import { useSlidingLine } from '../hooks/useSlidingLine.js'
import ApplicationCard, { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Button from '../components/Button/Button.jsx'
import CountUp from '../components/CountUp/CountUp.jsx'
import Icon from '../components/Icon.jsx'
import FlightPath from '../components/FlightPath/FlightPath.jsx'
import PaperPlane from '../components/PaperPlane/PaperPlane.jsx'
import Notifications from '../components/Notifications/Notifications.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import { getReminders } from '../utils/reminders.js'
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
  const headerRef = useRef(null)

  // Scrolling down, the heading shrinks a little and the date above it fades (--header-shrink)
  useEffect(() => {
    const header = headerRef.current
    if (!header || prefersReducedMotion()) return undefined
    const distance = cssNumber('--header-shrink-distance')
    return onScrollFrame((y) => header.style.setProperty('--shrink', Math.min(1, y / distance).toFixed(3)))
  }, [])

  return (
    <div className="home">
      <header className="home-header" ref={headerRef}>
        <div>
          <p className="home-hello">{todayLine(now)}</p>
          <h1 className="home-title">
            <PersonalTitle applications={applications} now={now} />
          </h1>
          {!isEmpty && <p className="home-journey">{journeyLine(applications, now)}</p>}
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

// Today's date above the heading: "יום חמישי, 24 בדצמבר"
const TODAY_LINE = new Intl.DateTimeFormat('he-IL', { weekday: 'long', day: 'numeric', month: 'long' })
function todayLine(date) {
  return TODAY_LINE.format(date)
}

// The heading says what matters today, with names and times:
// an interview today first, then applications that wait for an answer
function PersonalTitle({ applications, now }) {
  const today = applications.find(
    (app) => app.nextEvent?.type === 'interview' && isSameDay(app.nextEvent.at, now),
  )
  if (today) return `היום ב-${timeRange(today.nextEvent.at)} יש לך ראיון ${withPrefix('ב', today.company)}`

  const waiting = applications.filter((app) => needsFollowUp(app, now))
  if (waiting.length === 1) return `${waiting[0].company} לא ענו כבר ${daysText(daysSince(waiting[0].updatedAt, now))}`
  if (waiting.length > 1) return `${waiting.length} מועמדויות מחכות לתשובה`
  return 'המסלול שלי'
}

// Under the heading, one sentence that tells where the search is on its way, instead of only numbers:
// "שתי מועמדויות בדרך לראיון, ושתיים מחכות לתשובה, Fiverr כבר שבוע."
const COUNTS = { 1: 'אחת', 2: 'שתי' }
const COUNTS_ALONE = { 1: 'אחת', 2: 'שתיים' }
const withAnd = (text) => (/^[0-9A-Za-z]/.test(text) ? `ו-${text}` : `ו${text}`)

function journeyLine(applications, now) {
  const count = (stage) => applications.filter((app) => app.stage === stage).length
  const calls = count('screening')
  const offers = count('offer')
  const flying = applications.filter((app) => app.stage !== 'rejected').length
  const waiting = applications
    .filter((app) => needsFollowUp(app, now))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))

  const parts = []
  if (calls === 1) parts.push('מועמדות אחת בדרך לראיון')
  else if (calls > 1) parts.push(`${COUNTS[calls] ?? calls} מועמדויות בדרך לראיון`)
  if (waiting.length === 1) {
    parts.push(`אחת מחכה לתשובה כבר ${daysText(daysSince(waiting[0].updatedAt, now))}`)
  } else if (waiting.length > 1) {
    const longest = `${waiting[0].company} כבר ${daysText(daysSince(waiting[0].updatedAt, now))}`
    parts.push(`${COUNTS_ALONE[waiting.length] ?? waiting.length} מחכות לתשובה, ${longest}`)
  }
  if (offers > 0) parts.push(offers === 1 ? 'אחת הגיעה להצעה' : `${offers} הגיעו להצעה`)

  if (parts.length === 0) {
    return flying === 1 ? 'מועמדות אחת בדרך, עוד בלי תשובה.' : `${flying} מועמדויות בדרך, עוד בלי תשובות.`
  }
  const [first, second] = parts
  return `${first}${second ? `, ${withAnd(second)}` : ''}.`
}

/* ---------- With applications ---------- */

function Dashboard({ applications, query, setQuery, isDesktop }) {
  const today = new Date()
  const [selectedDay, setSelectedDay] = useState(startOfDay(today))
  const [filterOpen, setFilterOpen] = useState(false)
  const [stageFilter, setStageFilter] = useState('all')
  const filtersRef = useRef(null)
  const filterLineRef = useRef(null)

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
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)) // newest update first

  // The line under the current filter slides to the new one
  useSlidingLine({
    name: 'home-filter',
    containerRef: filtersRef,
    lineRef: filterLineRef,
    activeSelector: '.home-filter.is-active .home-filter-text',
    key: `${stageFilter}-${filterOpen}-${isDesktop}`,
  })

  function clearAll() {
    setQuery('')
    setStageFilter('all')
  }

  const filters = (
    <div className="home-filters" ref={filtersRef}>
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`home-filter ${stageFilter === filter.id ? 'is-active' : ''}`}
          aria-pressed={stageFilter === filter.id}
          onClick={() => setStageFilter(filter.id)}
        >
          <span className="home-filter-text">{filter.label}</span>
        </button>
      ))}
      <span ref={filterLineRef} className="home-filters-line" aria-hidden="true" />
    </div>
  )

  const listTitle = (
    <h2 className="home-list-title">
      {/* The number of rows shown: it slides to the new number when the filter or the search changes */}
      כל המועמדויות <span className="home-list-count"><CountUp value={visible.length} /></span>
    </h2>
  )

  const noResults = (
    <NoResults query={query.trim()} stage={stageFilter === 'all' ? null : STAGE_LABELS[stageFilter]} onClear={clearAll} />
  )

  const open = applications.filter((app) => app.stage !== 'rejected')
  const inInterview = open.filter((app) => app.stage === 'interview').length
  const withOffer = open.filter((app) => app.stage === 'offer').length

  /* Desktop: the upcoming interview leads, large; the two numbers small next to it.
     Under them: the table on the wide side, "כדאי לבדוק" and "השבוע" on the narrow side. */
  if (isDesktop) {
    return (
      <>
        <div className="home-lead">
          {nextEvent && <EventCard event={nextEvent} lead />}
          <div className="home-stats">
            <StatCard
              value={open.length}
              label="מועמדויות פתוחות"
              note={`${inInterview} בשלב ראיון, ${withOffer} עם הצעה`}
            />
            <StatCard
              value={toCheck.length}
              label="מחכות לתשובה"
              note={toCheck.length ? `${toCheck.map((app) => app.company).join(' ו')} לא ענו` : 'כולם ענו לך'}
              tone="warm"
            />
          </div>
        </div>

        <div className="home-columns">
          <div className="home-main">
            <section className="home-list">
              {listTitle}
              {filters}
              {visible.length > 0 ? <ApplicationsTable apps={visible} flipKey={visible.map((a) => a.id).join()} /> : noResults}
            </section>
            {/* Under the table: what happened lately */}
            <RecentUpdates limit={4} id="home-recent-title" />
          </div>

          <aside className="home-aside">
            {checkCard}
            <WeekCard events={events} />
          </aside>
        </div>
      </>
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
            onClick={() => setFilterOpen((isOpen) => !isOpen)}
          >
            סינון
          </button>
        </div>

        {filterOpen && filters}

        {visible.length > 0 ? <ApplicationCards apps={visible} flipKey={visible.map((a) => a.id).join()} /> : noResults}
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

// Nothing matches the search or the filter: one sentence and one button that shows everything again
function NoResults({ query, stage, onClear }) {
  const text = query
    ? `אין מועמדות שמתאימה ל"${query}"${stage ? ` בשלב ${stage}` : ''}.`
    : `אין לך כרגע מועמדויות בשלב ${stage}.`
  return (
    <div className="home-no-results">
      <p>{text}</p>
      <Button variant="secondary" onClick={onClear}>
        הצגת כל המועמדויות
      </Button>
    </div>
  )
}

// One list, newest update first (the order of `apps`)
function ApplicationsTable({ apps, flipKey }) {
  const navigate = useNavigate()
  const tableRef = useRef(null)
  useFlip(tableRef, flipKey)

  // When the page opens the rows come in one after another; later (filtering) they move with useFlip
  const rowCount = apps.length
  const [entering, setEntering] = useState(true)
  useEffect(() => {
    const timer = setTimeout(
      () => setEntering(false),
      cssTime('--motion-enter') + cssTime('--motion-stagger-row') * rowCount + cssTime('--motion-page'),
    )
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- only when the table first appears
  let order = 0

  return (
    <div className="home-table-card glass" ref={tableRef} onClickCapture={rememberSharedSource}>
      <table className={`home-table ${entering ? 'is-entering' : ''}`}>
        <thead>
          <tr>
            <th scope="col">חברה</th>
            <th scope="col">תפקיד</th>
            <th scope="col">שלב</th>
            <th scope="col">עודכן</th>
          </tr>
        </thead>
        <tbody>
            {apps.map((app) => (
              // The company link is the accessible target; clicking anywhere on the row also opens it
              // data-shared: the row opens into the application's page (utils/pageMotion.js)
              <tr
                key={app.id}
                data-flip={app.id}
                data-shared-id={app.id}
                data-shared="card"
                style={{ '--row-order': order++ }}
                onClick={(e) => {
                  // A click on the company link already opens the page (one history entry, not two)
                  if (!e.target.closest('a')) navigate(`/applications/${app.id}`)
                }}
              >
                <td>
                  <Link to={`/applications/${app.id}`} className="home-table-company">
                    <CompanyLogo company={app.company} data-shared="logo" />
                    <span data-shared="name">{app.company}</span>
                  </Link>
                </td>
                <td>{app.role}</td>
                <td>
                  <StageTag stage={app.stage} />
                </td>
                <td className="home-table-muted">
                  {timeAgo(app.updatedAt)}
                  {/* Shown at the end of the row under the mouse */}
                  <span className="home-table-open" aria-hidden="true">
                    לפתיחה ←
                  </span>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

// Phone: the same list as the table, as cards, newest update first (the order of `apps`)
function ApplicationCards({ apps, flipKey }) {
  const listRef = useRef(null)
  useFlip(listRef, flipKey)

  return (
    <div className="home-groups" ref={listRef} onClickCapture={rememberSharedSource}>
      <ul className="home-cards">
        {apps.map((app) => (
          <li key={app.id} data-flip={app.id}>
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
              sharedId={app.id}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

// A big number, its label and a short line with the details; the number counts up when the page opens
function StatCard({ value, label, note, tone }) {
  return (
    <p className={`stat-card glass${tone ? ` is-${tone}` : ''}`}>
      <span className="stat-card-value">
        <CountUp value={value} />
      </span>
      <span className="stat-card-label">{label}</span>
      <span className="stat-card-note">{note}</span>
    </p>
  )
}

// Small bell next to an application that waits for an answer
function CheckMark() {
  return (
    <span className="home-check-mark" title="מחכה לתשובה">
      <Icon name="bell" strokeWidth={2} />
      <span className="visually-hidden">מחכה לתשובה</span>
    </span>
  )
}

// "כדאי לבדוק": applications with no answer since the reminder time the user chose.
// The sentence names the one that waits longest.
function CheckCard({ applications }) {
  const [first] = applications
  return (
    <section className="check-card glass" aria-labelledby="check-card-title">
      <h2 id="check-card-title" className="check-card-title">
        כדאי לבדוק
      </h2>
      <p className="check-card-text">
        {first.company} לא ענו כבר {daysText(daysSince(first.updatedAt))}. אולי שווה לשלוח להם הודעה קצרה?
      </p>
      <ul className="check-card-list">
        {applications.map((app) => (
          <li key={app.id}>
            <Link to={`/applications/${app.id}`} className="check-item">
              <CompanyLogo company={app.company} />
              <span className="check-item-text">
                <span className="check-item-title">
                  {app.company}
                  <span className="role-line">{app.role}</span>
                </span>
                <span className="check-item-meta">בלי תשובה {daysText(daysSince(app.updatedAt))}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// The upcoming event's landing line: from high on the right, down and level on the left
const LANDING_WAY = [
  [156, 3],
  [118, 9],
  [80, 22],
  [42, 30],
  [10, 32],
]

// The upcoming interview or call. On desktop it leads the page (`lead`): the date is the largest text.
// Small grey labels and short values, like a newspaper.
function EventCard({ event, lead = false }) {
  const { app } = event

  return (
    // The title link covers the whole card; "איך להתכונן" sits above it and opens the tips
    <article className={`event-card glass${lead ? ' is-lead' : ''}`}>
      <div className="event-card-when">
        {/* A short line: the plane comes down toward the day, as if landing */}
        <FlightPath
          className="event-card-flight"
          width={160}
          height={36}
          points={LANDING_WAY}
          startAt={0}
          delay="--motion-enter"
          planeScale={0.7}
          wobble={1.2}
          seed={3}
        />
        <StageTag stage={event.type} className="event-card-tag">
          {EVENT_LABELS[event.type]} {relativeDay(event.at)}
        </StageTag>
        <p className="event-card-date">{longDate(event.at)}</p>
        <p className="event-card-time">{timeRange(event.at, event.endAt)}</p>
      </div>

      <div className="event-card-body">
        <h2 className="event-card-title">
          <Link to={`/applications/${app.id}`} className="event-card-link">
            {app.company}
            <span className="role-line">{app.role}</span>
          </Link>
        </h2>
        <dl className="event-card-facts">
          {event.with && (
            <div>
              <dt>עם</dt>
              <dd>
                {event.with.name}, {event.with.role}
              </dd>
            </div>
          )}
          <div>
            <dt>איפה</dt>
            <dd>{event.address || event.location}</dd>
          </div>
          <div>
            <dt>הגשת</dt>
            <dd>לפני {daysText(daysSince(app.appliedAt))}</dd>
          </div>
        </dl>
        <Link to={`/applications/${app.id}#prep`} className="event-card-prep">
          איך להתכונן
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
        <div className="week-card-empty">
          <p>עד שבת אין לך ראיונות או שיחות.</p>
          <Button variant="secondary" to="/update">
            הדבקת זימון
          </Button>
        </div>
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
                  <span className="week-item-title">{event.app.company}</span>
                  <span className="week-item-meta">
                    {EVENT_LABELS[event.type]} {timeRange(event.at, event.endAt)}, {event.location}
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

/* ---------- Empty state: a plane circling, one short sentence and one button ---------- */

function EmptyState() {
  return (
    <section className="home-empty">
      <PaperPlane pose="circle" className="home-empty-plane" />
      <p className="home-empty-text">עוד לא שלחת אף מטוס. איפה הגשת?</p>
      <Button to="/applications/new">הוספת מועמדות</Button>
    </section>
  )
}
