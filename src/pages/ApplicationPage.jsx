import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CHANNELS, getApplication, STAGE_LABELS, STAGE_ORDER, TRACK } from '../data/applications.js'
import { daysSince, fullDate, shortDate } from '../utils/dates.js'
import { useIsDesktop } from '../hooks/useMediaQuery.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Icon from '../components/Icon.jsx'
import UpdateModal from '../components/UpdateModal/UpdateModal.jsx'
import './ApplicationPage.css'

const TITLE = 'פרטי מועמדות'

export default function ApplicationPage() {
  const { id } = useParams()
  const app = getApplication(id)
  const isDesktop = useIsDesktop()
  const [favorite, setFavorite] = useState(false)
  // History is always open on desktop; on mobile it opens with the "היסטוריה" button
  const [historyOpen, setHistoryOpen] = useState(false)
  const showHistory = isDesktop || historyOpen
  const [updateOpen, setUpdateOpen] = useState(false)
  // The dummy save changes the data in memory; bumping this re-renders the page with it
  const [, setSavedCount] = useState(0)

  const favoriteAction = {
    icon: 'heart',
    label: favorite ? 'הסרה מהמועדפים' : 'שמירה במועדפים',
    tone: 'primary',
    onClick: () => setFavorite((f) => !f),
  }

  if (!app) {
    return (
      <div className="app-page-missing">
        <Navbar title={TITLE} />
        <p>
          המועמדות לא נמצאה. <Link to="/home">חזרה למסלול שלי</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="app-page">
      <Navbar title={TITLE} action={favoriteAction} />

      <div className="app-page-columns">
        {/* Glass card with soft color blobs and the winding path */}
        <section className="app-page-hero glass" aria-label="המסלול של המועמדות">
          <StagePath app={app} />
        </section>

        {/* Card with the details */}
        <section className="app-page-sheet glass">
          {/* h2: the Navbar title is the page's h1 */}
          <h2 className="app-page-company">{app.company}</h2>
          <p className="app-page-role">{app.role}</p>

          <dl className="app-page-stats">
            <div className="app-page-stat">
              <dt>ימים מהעדכון</dt>
              <dd>{daysSince(app.updatedAt)}</dd>
            </div>
            <div className="app-page-stat is-main">
              <dt>שלב נוכחי</dt>
              <dd>{STAGE_LABELS[app.stage]}</dd>
            </div>
            <div className="app-page-stat">
              <dt>אנשי קשר</dt>
              <dd>{app.contacts.length}</dd>
            </div>
          </dl>

          <div className="app-page-actions">
            <Button
              variant="secondary"
              aria-expanded={isDesktop ? undefined : showHistory}
              aria-controls="application-history"
              onClick={() => {
                // Desktop: the list is always open, so just scroll to it
                if (isDesktop) {
                  document.getElementById('application-history')?.scrollIntoView({ behavior: 'smooth' })
                } else {
                  setHistoryOpen((open) => !open)
                }
              }}
            >
              היסטוריה
            </Button>
            <Button onClick={() => setUpdateOpen(true)}>עדכון שלב</Button>
          </div>

          {showHistory && <History app={app} />}
        </section>
      </div>

      {updateOpen && (
        <UpdateModal
          app={app}
          onClose={() => setUpdateOpen(false)}
          onSaved={() => {
            setUpdateOpen(false)
            setSavedCount((n) => n + 1)
          }}
        />
      )}
    </div>
  )
}

/* ---------- The winding path ---------- */

// Station positions inside the SVG (viewBox 0 0 390 400).
// shift: how far the label moves sideways (% of its width), so labels near the edges stay on screen
const STATIONS = [
  { x: 60, y: 60, shift: -20 },
  { x: 326, y: 95, shift: -65 },
  { x: 250, y: 250, shift: -75 },
  { x: 70, y: 320, shift: -30 },
]
// The path is drawn from one station to the next, so the line can stop at the current station
const START = 'M60 60'
const SEGMENTS = ['C 140 30, 260 30, 326 95', 'C 400 165, 340 225, 250 250', 'C 170 275, 100 290, 70 320']
const STAGE_ICONS = { applied: 'mail', screening: 'phone', interview: 'people', offer: 'gift' }

function StagePath({ app }) {
  const isRejected = app.stage === 'rejected'

  // When a stage was reached. A skipped stage (e.g. שיחה → הצעה) counts as reached
  // on the date of the jump, so every completed station has a date.
  const reachedAt = (stage) => {
    const index = STAGE_ORDER.indexOf(stage)
    return app.history.find((entry) => entry.stage && STAGE_ORDER.indexOf(entry.stage) >= index)?.date
  }
  const reachedExactly = (stage) => app.history.find((entry) => entry.stage === stage)?.date

  // The station where the application is now (if rejected: the last station it really reached)
  const currentIndex = isRejected
    ? TRACK.reduce((last, stage, i) => (reachedExactly(stage) ? i : last), 0)
    : TRACK.indexOf(app.stage)

  const stations = TRACK.map((stage, i) => {
    const date = reachedAt(stage)
    const label = STAGE_LABELS[stage]
    let state = 'future'
    let text = label
    if (i < currentIndex) {
      state = 'past'
      text = date ? `${label} · ${shortDate(date)}` : label
    } else if (i === currentIndex && isRejected) {
      state = 'rejected'
      text = `נדחה · ${shortDate(reachedExactly('rejected'))}`
    } else if (i === currentIndex) {
      state = 'current'
      text = `את כאן · ${label}${date ? ` ${shortDate(date)}` : ''}`
    }
    return { ...STATIONS[i], stage, state, text }
  })

  const fullPath = [START, ...SEGMENTS].join(' ')
  const donePath = [START, ...SEGMENTS.slice(0, currentIndex)].join(' ')

  return (
    <div className="stage-path">
      <svg viewBox="0 0 390 400" className="stage-path-svg" aria-hidden="true">
        <defs>
          <linearGradient id="stage-path-gradient" gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="70" y2="320">
            <stop offset="0" className="stage-path-stop-start" />
            <stop offset="1" className="stage-path-stop-end" />
          </linearGradient>
        </defs>
        <path className="stage-path-road" d={fullPath} />
        {currentIndex > 0 && (
          <path className="stage-path-line" d={donePath} pathLength="1" stroke="url(#stage-path-gradient)" />
        )}
      </svg>

      <ol className="stage-path-stations">
        {stations.map((s) => (
          <li
            key={s.stage}
            className={`stage-path-station is-${s.state}`}
            // The station's center, in % of the SVG box (physical left, the SVG is not mirrored)
            style={{ left: `${(s.x / 390) * 100}%`, top: `${(s.y / 400) * 100}%` }}
            aria-current={s.state === 'current' ? 'step' : undefined}
          >
            <span className="stage-path-dot" aria-hidden="true">
              <Icon name={STAGE_ICONS[s.stage]} strokeWidth={1.8} />
            </span>
            <span className="stage-path-label" style={{ transform: `translateX(${s.shift}%)` }}>
              {s.text}
              {s.state === 'past' && <span className="visually-hidden"> (הושלם)</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- History: a timeline ---------- */

function History({ app }) {
  const entries = [...app.history].reverse() // newest first

  return (
    <section id="application-history" className="app-history">
      <h2 className="app-history-title">היסטוריה</h2>
      <ol className="app-history-list">
        {entries.map((entry) => {
          const channel = CHANNELS[entry.channel]
          return (
            <li key={entry.date} className="app-history-item">
              <span className="app-history-icon" title={channel?.label}>
                <Icon name={channel?.icon ?? 'note'} strokeWidth={1.8} />
              </span>
              <div className="app-history-body">
                <p className="app-history-text">{entry.text}</p>
                <p className="app-history-meta">
                  <span>
                    {fullDate(entry.date)} · {channel?.label}
                  </span>
                  {entry.stage && <StageTag stage={entry.stage} />}
                </p>
                {entry.ai && (
                  <p className="app-history-ai">
                    <Icon name="check" strokeWidth={2} />
                    הוצע ע״י AI · אושר על ידך
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
