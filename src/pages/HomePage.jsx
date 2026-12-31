import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { applications as allApplications, demoDay, needsFollowUp, STAGE_LABELS } from '../data/applications.js'
import { daysSince, daysText, isSameDay, relativeDay, startOfDay, timeAgo, timeOf, timeRange } from '../utils/dates.js'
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
import Notifications from '../components/Notifications/Notifications.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import HomeScene from '../components/HomeScene/HomeScene.jsx'
import { dayScene } from '../components/HomeScene/dayScene.js'
import { partOfDay, readToday, saveToday } from '../utils/today.js'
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

/**
 * Home. At the top, simple: one heading with today's sentence, and next to it the woman, big, in
 * her scene (the interview's hour, place and who she meets are on her laptop's screen). Right
 * under it the applications table – the most important part. She reacts to the page: a row under
 * the mouse or the keyboard – she looks at it and says a sentence about it; a stage filter – she
 * straightens up and smiles; a click on her – a short tip.
 * She also does things with the user: once a day she asks "איך את מרגישה היום?" and reacts to the
 * answer; next to her a small note holds today's one task, with "עשיתי" (a high five and confetti).
 * Her pose follows the part of the day: /home?time=morning|noon|evening shows the others.
 * Desktop, the side column: the search and the bell, two small numbers and "דורש תשומת לב".
 */
export default function HomePage() {
  const [searchParams] = useSearchParams()
  const isDesktop = useIsDesktop()
  const [query, setQuery] = useState('')

  // /home?empty=1 shows the empty state even when there is data;
  // /home?day=waiting and /home?day=calm show the other kinds of day (see demoDay)
  const now = new Date()
  const applications =
    searchParams.get('empty') === '1' ? [] : demoDay(allApplications, searchParams.get('day'), now)
  const part = partOfDay(now, searchParams.get('time'))
  const isEmpty = applications.length === 0
  const headerRef = useRef(null)

  // Scrolling down, the heading shrinks a little and the date above it fades (--header-shrink)
  useEffect(() => {
    const header = headerRef.current
    if (!header || prefersReducedMotion()) return undefined
    const distance = cssNumber('--header-shrink-distance')
    return onScrollFrame((y) => header.style.setProperty('--shrink', Math.min(1, y / distance).toFixed(3)))
  }, [])

  const words = (
    <div className="home-top-words">
      <p className="home-hello">{todayLine(now)}</p>
      <h1 className="home-title">
        <PersonalTitle applications={applications} now={now} />
      </h1>
    </div>
  )
  const bell = <Notifications reminders={isEmpty ? [] : getReminders(applications, now)} />

  if (isEmpty) {
    return (
      <div className="home">
        <header className="home-header" ref={headerRef}>
          {words}
          <div className="home-header-actions">{bell}</div>
        </header>
        <EmptyState />
      </div>
    )
  }

  return (
    <div className="home">
      <Dashboard
        applications={applications}
        now={now}
        part={part}
        query={query}
        setQuery={setQuery}
        isDesktop={isDesktop}
        words={words}
        bell={bell}
        headerRef={headerRef}
      />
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
  // One word is marked in yellow: the company, or how many applications wait
  const mark = (text) => <mark className="home-title-mark">{text}</mark>
  if (today) {
    // "ב-Wix" before Latin letters, "באלביט" before Hebrew (as withPrefix does)
    const prefix = withPrefix('ב', today.company).slice(0, -today.company.length)
    return (
      <>
        {/* "ב-10:00" and "ב-Wix" never break at their hyphen */}
        היום <span className="home-title-keep">ב-{timeRange(today.nextEvent.at)}</span> יש לך ראיון{' '}
        <span className="home-title-keep">
          {prefix}
          {mark(today.company)}
        </span>
      </>
    )
  }

  const waiting = applications.filter((app) => needsFollowUp(app, now))
  if (waiting.length === 1) {
    return (
      <>
        {mark(waiting[0].company)} לא ענו כבר {daysText(daysSince(waiting[0].updatedAt, now))}
      </>
    )
  }
  if (waiting.length > 1) {
    return (
      <>
        {mark(waiting.length)} מועמדויות מחכות לתשובה
      </>
    )
  }
  return 'המסלול שלי'
}

/* ---------- With applications ---------- */

// Today's one task, chosen from the data: prepare for today's interview, else follow up on the
// application that waited longest, else add a new application
function todayTask(applications, now) {
  const day = dayScene(applications, now)
  if (day.kind === 'interview') {
    return {
      id: `prep-${day.app.id}`,
      text: `להתכונן לראיון ${withPrefix('ב', day.app.company)}`,
      to: `/applications/${day.app.id}#prep`,
      link: 'לרשימת ההכנה',
    }
  }
  if (day.kind === 'waiting') {
    return {
      id: `follow-${day.app.id}`,
      text: `לשלוח הודעת מעקב ${withPrefix('ל', day.app.company)}`,
      to: `/applications/${day.app.id}`,
      link: 'לעמוד המועמדות',
    }
  }
  return { id: 'add', text: 'להוסיף מועמדות חדשה', to: '/applications/new', link: 'להוספה' }
}

/* Today's task: a small yellow note next to her. "עשיתי" crosses it out until the end of the day;
   after a tired answer it says "רק דבר אחד:". */
function TodayTask({ task, done, tired, onDone }) {
  return (
    <section className={`home-task ${done ? 'is-done' : ''}`} aria-labelledby="home-task-title">
      <h2 id="home-task-title" className="home-task-label">
        המשימה של היום
      </h2>
      <p className="home-task-text">
        {tired && <strong>רק דבר אחד: </strong>}
        <span className="home-task-words">{task.text}</span>
      </p>
      <div className="home-task-actions">
        <Link to={task.to} className="home-task-link">
          {task.link}
        </Link>
        {done ? (
          <span className="home-task-done">✓ נעשה היום</span>
        ) : (
          <button type="button" className="home-task-button" onClick={onDone}>
            עשיתי
          </button>
        )}
      </div>
    </section>
  )
}

function Dashboard({ applications, now, part, query, setQuery, isDesktop, words, bell, headerRef }) {
  const navigate = useNavigate()
  const [filterOpen, setFilterOpen] = useState(false)
  const [stageFilter, setStageFilter] = useState('all')
  // The row under the mouse, or reached with the keyboard: only while it is there
  const [focusApp, setFocusApp] = useState(null)
  const [tip, setTip] = useState(null) // the tip she shows after a click on her

  // "איך את מרגישה היום?": the answer is kept until the end of the day ('skipped': no answer in
  // time – she went on to the day's sentence). "לשנות" asks again.
  const [mood, setMood] = useState(() => readToday('mood', now))
  const [askAgain, setAskAgain] = useState(false)
  const asking = mood === null || askAgain
  useEffect(() => {
    if (!asking) return undefined
    const timer = setTimeout(() => {
      setAskAgain(false)
      setMood((m) => {
        if (m !== null) return m
        saveToday('mood', 'skipped')
        return 'skipped'
      })
    }, cssTime('--home-mood-wait'))
    return () => clearTimeout(timer)
  }, [asking])

  // Her short reaction (to an answer, to a done task), then back to the day's sentence
  const [moment, setMoment] = useState(null)
  const momentTimer = useRef(null)
  useEffect(() => () => clearTimeout(momentTimer.current), [])
  function showMoment(kind) {
    setTip(null)
    setMoment(kind)
    clearTimeout(momentTimer.current)
    momentTimer.current = setTimeout(() => setMoment(null), cssTime('--home-moment'))
  }
  function answerMood(id) {
    setMood(id)
    setAskAgain(false)
    saveToday('mood', id)
    showMoment(id)
  }

  // Today's task, crossed out until the end of the day once it is done
  const task = todayTask(applications, now)
  const [doneTask, setDoneTask] = useState(() => readToday('task', now))
  function markDone() {
    setDoneTask(task.id)
    saveToday('task', task.id)
    showMoment('done')
  }
  const taskNote = (
    <TodayTask task={task} done={doneTask === task.id} tired={mood === 'tired'} onDone={markDone} />
  )
  const filtersRef = useRef(null)
  const filterLineRef = useRef(null)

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

  function chooseFilter(id) {
    setStageFilter(id)
    setTip(null)
  }

  function clearAll() {
    setQuery('')
    chooseFilter('all')
  }

  const filters = (
    <div className="home-filters" ref={filtersRef}>
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`home-filter ${stageFilter === filter.id ? 'is-active' : ''}`}
          aria-pressed={stageFilter === filter.id}
          onClick={() => chooseFilter(filter.id)}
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

  const scene = (
    <HomeScene
      applications={applications}
      now={now}
      part={part}
      mood={{ asking, answered: mood !== null }}
      onMood={answerMood}
      onAskAgain={() => setAskAgain(true)}
      moment={moment}
      waitingCount={applications.filter((app) => needsFollowUp(app, now)).length}
      onInterviewUpdate={(app) => navigate('/update', { state: { appId: app.id } })}
      focus={focusApp}
      filter={stageFilter === 'all' ? null : { stage: stageFilter, count: visible.length }}
      tip={tip}
      onTip={() => setTip((i) => (i === null ? 0 : i + 1))}
    />
  )
  const flipKey = visible.map((a) => a.id).join()

  /* Desktop: the heading and her scene, the table right under them; the side column with the
     search, two small numbers and "דורש תשומת לב" */
  if (isDesktop) {
    const open = applications.filter((app) => app.stage !== 'rejected')
    const waiting = applications.filter((app) => needsFollowUp(app, now))
    return (
      <div className="home-columns">
        <div className="home-main">
          <header className="home-header home-top" ref={headerRef}>
            <div className="home-top-side">
              {words}
              {taskNote}
            </div>
            {scene}
          </header>
          <section className="home-list">
            {listTitle}
            {filters}
            {visible.length > 0 ? <ApplicationsTable apps={visible} flipKey={flipKey} onFocusApp={setFocusApp} /> : noResults}
          </section>
          {/* Under the table: what happened lately */}
          <RecentUpdates limit={4} id="home-recent-title" />
        </div>

        <aside className="home-aside">
          <div className="home-aside-actions">
            <SearchField value={query} onChange={setQuery} />
            {bell}
          </div>
          <div className="home-stats">
            <StatCard value={open.length} label="פתוחות" />
            <StatCard value={waiting.length} label="מחכות לתשובה" />
          </div>
          <AttentionCard applications={applications} now={now} />
        </aside>
      </div>
    )
  }

  /* Phone: the heading, the search, her scene (smaller), the list, "דורש תשומת לב" */
  return (
    <>
      <header className="home-header" ref={headerRef}>
        {words}
        <div className="home-header-actions">{bell}</div>
      </header>

      <div className="home-search-row">
        <SearchField value={query} onChange={setQuery} />
        <Link to="/applications/new" className="home-add" aria-label="הוספת מועמדות">
          <Icon name="plus" strokeWidth={2} />
        </Link>
      </div>

      {scene}
      {taskNote}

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

        {visible.length > 0 ? <ApplicationCards apps={visible} flipKey={flipKey} onFocusApp={setFocusApp} /> : noResults}
      </section>

      <AttentionCard applications={applications} now={now} />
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
function ApplicationsTable({ apps, flipKey, onFocusApp }) {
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
    <div
      className="home-table-card glass"
      ref={tableRef}
      onClickCapture={rememberSharedSource}
      onPointerLeave={() => onFocusApp(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onFocusApp(null)}
    >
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
                onPointerEnter={() => onFocusApp(app)}
                onPointerLeave={() => onFocusApp(null)}
                onFocus={(e) => e.target.matches(':focus-visible') && onFocusApp(app)}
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
function ApplicationCards({ apps, flipKey, onFocusApp }) {
  const listRef = useRef(null)
  useFlip(listRef, flipKey)

  return (
    <div
      className="home-groups"
      ref={listRef}
      onClickCapture={rememberSharedSource}
      onFocus={(e) => {
        // Only the keyboard (a tap that opens the card must not leave her talking about it)
        const app = e.target.matches(':focus-visible') && apps.find((a) => e.target.closest(`[data-flip="${a.id}"]`))
        if (app) onFocusApp(app)
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onFocusApp(null)}
    >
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

// A small number and its label; the number counts up when the page opens
function StatCard({ value, label }) {
  return (
    <p className="stat-card glass">
      <span className="stat-card-value">
        <CountUp value={value} />
      </span>
      <span className="stat-card-label">{label}</span>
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

const ATTENTION_MAX = 3

/**
 * "דורש תשומת לב": one short list, at most 3 rows – the interviews and calls of the coming week
 * (the nearest first), then the applications that wait longest for an answer.
 */
function AttentionCard({ applications, now }) {
  const weekEnd = startOfDay(now)
  weekEnd.setDate(weekEnd.getDate() + 7)
  const events = applications
    .filter((app) => app.nextEvent && new Date(app.nextEvent.at) >= startOfDay(now) && new Date(app.nextEvent.at) < weekEnd)
    .sort((a, b) => new Date(a.nextEvent.at) - new Date(b.nextEvent.at))
    .map((app) => {
      const event = app.nextEvent
      const day = isSameDay(event.at, now) ? 'היום' : relativeDay(event.at)
      return { app, meta: `${EVENT_LABELS[event.type]} ${day} ${timeOf(event.at)}, ${event.location}` }
    })
  const waiting = applications
    .filter((app) => needsFollowUp(app, now))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
    .map((app) => ({ app, meta: `בלי תשובה ${daysText(daysSince(app.updatedAt, now))}` }))
  const seen = new Set()
  const rows = [...events, ...waiting]
    .filter(({ app }) => !seen.has(app.id) && seen.add(app.id))
    .slice(0, ATTENTION_MAX)

  return (
    <section className="check-card glass" aria-labelledby="attention-title">
      <h2 id="attention-title" className="check-card-title">
        דורש תשומת לב
      </h2>
      {rows.length === 0 ? (
        <div className="attention-empty">
          <p>השבוע הכל רגוע: אין ראיונות, ואף אחד לא מחכה לך.</p>
          <Button variant="secondary" to="/update">
            הדבקת הודעה
          </Button>
        </div>
      ) : (
        <ul className="check-card-list">
          {rows.map(({ app, meta }) => (
            <li key={app.id}>
              <Link to={`/applications/${app.id}`} className="check-item">
                <CompanyLogo company={app.company} />
                <span className="check-item-text">
                  <span className="check-item-title">{app.company}</span>
                  <span className="check-item-meta">{meta}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ---------- Empty state: one short sentence and one button ---------- */

function EmptyState() {
  return (
    <section className="home-empty">
      <p className="home-empty-text">עוד אין כאן מועמדויות, אז נתחיל מהמשרה האחרונה ששלחת אליה קורות חיים.</p>
      <Button to="/applications/new">הוספת מועמדות</Button>
    </section>
  )
}
