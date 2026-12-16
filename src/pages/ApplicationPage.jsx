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

  const navbar = <Navbar title={TITLE} action={favoriteAction} />

  return (
    <div className="app-page">
      {isDesktop && navbar}

      <div className="app-page-columns">
        {/* Peach area with the winding path */}
        <section className="app-page-hero" aria-label="המסלול של המועמדות">
          {!isDesktop && navbar}
          <StagePath app={app} />
        </section>

        {/* Sheet (mobile) / card (desktop) with the details */}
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
              <dt>שלב מתוך {STAGE_ORDER.length}</dt>
              <dd>{STAGE_ORDER.indexOf(app.stage) + 1}</dd>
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
const PATH = 'M60 60 C 140 30, 260 30, 326 95 C 400 165, 340 225, 250 250 C 170 275, 100 290, 70 320'

function StagePath({ app }) {
  const reachedAt = (stage) => app.history.find((entry) => entry.stage === stage)?.date
  const isRejected = app.stage === 'rejected'

  // The station where the application is now (if rejected: the last station it reached)
  const currentIndex = isRejected
    ? TRACK.reduce((last, stage, i) => (reachedAt(stage) ? i : last), 0)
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
      text = `נדחה · ${shortDate(reachedAt('rejected'))}`
    } else if (i === currentIndex) {
      state = 'current'
      text = `את כאן · ${label}${date ? ` ${shortDate(date)}` : ''}`
    }
    return { ...STATIONS[i], stage, state, text }
  })

  return (
    <div className="stage-path">
      <svg viewBox="0 0 390 400" className="stage-path-svg" aria-hidden="true">
        <path className="stage-path-road" d={PATH} />
        <path className="stage-path-line" d={PATH} />
        {stations.map((s) => (
          <circle
            key={s.stage}
            className={`stage-path-dot is-${s.state}`}
            cx={s.x}
            cy={s.y}
            r={s.state === 'current' ? 13 : 10}
          />
        ))}
      </svg>

      <ol className="stage-path-labels">
        {stations.map((s) => (
          <li
            key={s.stage}
            className={`stage-path-label is-${s.state}`}
            // Position under the dot, in % of the SVG box (physical left, the SVG is not mirrored)
            style={{
              left: `${(s.x / 390) * 100}%`,
              top: `${((s.y + 22) / 400) * 100}%`,
              transform: `translateX(${s.shift}%)`,
            }}
            aria-current={s.state === 'current' ? 'step' : undefined}
          >
            {s.text}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- History ---------- */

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
                  {fullDate(entry.date)} · {channel?.label}
                </p>
              </div>
              {entry.stage && <StageTag stage={entry.stage} />}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
