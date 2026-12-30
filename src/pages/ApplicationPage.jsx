import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cssEase, cssTime, prefersReducedMotion } from '../utils/motion.js'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  CHANNELS,
  FOLLOW_UP_OPTIONS,
  getApplication,
  needsFollowUp,
  saveContact,
  setFollowUp,
  STAGE_LABELS,
  STAGE_ORDER,
  TRACK,
} from '../data/applications.js'
import { daysSince, daysText, fullDate, shortDate } from '../utils/dates.js'
import { withPrefix } from '../utils/reminders.js'
import { useIsDesktop } from '../hooks/useMediaQuery.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import UpdateModal from '../components/UpdateModal/UpdateModal.jsx'
import ContactFields from '../components/ContactFields/ContactFields.jsx'
import Toast from '../components/Toast/Toast.jsx'
import PrepCard from '../components/PrepCard/PrepCard.jsx'
import CountUp from '../components/CountUp/CountUp.jsx'
import { cleanContact, contactErrors, mailHref, telHref } from '../utils/contact.js'
import './ApplicationPage.css'

const TITLE = 'פרטי מועמדות'

export default function ApplicationPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  // After "כן, לעדכן" (here or on the update page) the page opens with state.updated → a small "עודכן"
  const updated = Boolean(location.state?.updated)
  // The stage before that update: the path's line fills from there to the new stage
  const fromStage = location.state?.fromStage ?? null
  const hideToast = () => navigate(location.pathname, { replace: true, state: null })

  // "איך להתכונן" on the home screen links to /applications/:id#prep
  useEffect(() => {
    if (location.hash === '#prep') document.getElementById('prep')?.scrollIntoView({ block: 'start' })
  }, [location.hash, id])

  const app = getApplication(id)
  const isDesktop = useIsDesktop()
  const [favorite, setFavorite] = useState(false)
  // History is always open on desktop; on mobile it opens with the "היסטוריה" button
  const [historyOpen, setHistoryOpen] = useState(false)
  const showHistory = isDesktop || historyOpen
  const [updateOpen, setUpdateOpen] = useState(false)
  // The dummy save changes the data in memory; bumping this re-renders the page with it
  const [, setSavedCount] = useState(0)
  const refresh = () => setSavedCount((n) => n + 1)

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
        {/* The path card and the tips for the current stage. Wide screens: one column next to the details;
            narrower: the tips come after the details */}
        <div className="app-page-side">
          {/* Glass card with soft color blobs and the winding path */}
          <section className="app-page-hero glass" aria-label="המסלול של המועמדות">
            <StagePath app={app} fromStage={fromStage} />
          </section>
          <PrepCard key={app.stage} stage={app.stage} id="prep" />
        </div>

        {/* Card with the details */}
        {/* data-shared: the row of the home table opens into this part (utils/pageMotion.js) */}
        <section className="app-page-sheet glass" data-shared-id={app.id} data-shared="card">
          <div className="app-page-heading">
            <CompanyLogo company={app.company} data-shared="logo" />
            <div>
              {/* h2: the Navbar title is the page's h1 */}
              <h2 className="app-page-company">
                <span data-shared="name">{app.company}</span>
              </h2>
              <p className="app-page-role">{app.role}</p>
            </div>
          </div>

          <dl className="app-page-stats">
            <div className="app-page-stat">
              <dt>ימים מהעדכון</dt>
              <dd>
                <CountUp value={daysSince(app.updatedAt)} />
              </dd>
            </div>
            <div className="app-page-stat is-main">
              <dt>שלב נוכחי</dt>
              <dd>{STAGE_LABELS[app.stage]}</dd>
            </div>
            <div className="app-page-stat">
              <dt>אנשי קשר</dt>
              <dd>
                <CountUp value={app.contacts.length} />
              </dd>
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

          {app.stage !== 'rejected' && <FollowUp app={app} onChange={refresh} />}

          <Contacts app={app} onSaved={refresh} />

          {showHistory && <History app={app} />}
        </section>
      </div>

      {updateOpen && (
        <UpdateModal
          app={app}
          onClose={() => setUpdateOpen(false)}
          onSaved={(savedId, fromStage) => {
            setUpdateOpen(false)
            // The same page re-renders with the new data; another application opens its page.
            // fromStage: the path fills from the old stage to the new one
            navigate(`/applications/${savedId}`, { replace: savedId === app.id, state: { updated: true, fromStage } })
          }}
        />
      )}

      <Toast message={updated ? 'עודכן' : null} onDone={hideToast} moment={updated ? joyMoment(app, fromStage) : null} />
    </div>
  )
}

/* ---------- Follow-up reminder ---------- */

function FollowUp({ app, onChange }) {
  const on = Boolean(app.followUpDays)
  const due = needsFollowUp(app)
  const set = (days) => {
    setFollowUp(app.id, days)
    onChange()
  }

  return (
    <section className="app-followup" aria-labelledby="app-followup-title">
      <h2 id="app-followup-title" className="app-section-title">
        תזכורת למעקב
      </h2>
      <button type="button" role="switch" aria-checked={on} className="switch-row" onClick={() => set(on ? null : 7)}>
        <span>תזכירי לי אם הם לא עונים</span>
        <span className="switch" aria-hidden="true" />
      </button>

      {on && (
        <>
          <div className="app-followup-days" role="group" aria-label="אחרי כמה ימים בלי עדכון">
            {FOLLOW_UP_OPTIONS.map((days) => (
              <button
                key={days}
                type="button"
                className="app-followup-day"
                aria-pressed={app.followUpDays === days}
                onClick={() => set(days)}
              >
                {days} ימים
              </button>
            ))}
          </div>
          <p className={`app-followup-note ${due ? 'is-due' : ''}`}>
            {due && <Icon name="bell" strokeWidth={1.8} />}
            {due
              ? `${app.company} לא ענו כבר ${daysText(daysSince(app.updatedAt))}. אולי שווה לשלוח להם הודעה קצרה?`
              : `אם ${app.company} לא יענו תוך ${daysText(app.followUpDays)}, נזכיר לך במסך הראשי.`}
          </p>
        </>
      )}
    </section>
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

// fromStage: the stage before an update that was just saved. The line then fills from that station
// to the new one, and the new station lights up when the line reaches it.
/**
 * A moment of joy after an update that moved the application to a new stage, shown next to "עודכן":
 * invited to a call or an interview – she jumps; a job offer – great joy with mustard sparkles;
 * rejected – not sad, a hand on her heart. Any other update: only "עודכן".
 */
const JOY_MOMENTS = {
  screening: { pose: 'jump', text: 'יש! זומנת.' },
  interview: { pose: 'jump', text: 'יש! זומנת.' },
  offer: { pose: 'cheer', text: 'הגעת. מגיע לך.' },
  rejected: { pose: 'heart', text: 'לא הפעם. יש עוד בדרך.' },
}

function joyMoment(app, fromStage) {
  if (!fromStage || fromStage === app.stage) return null
  return JOY_MOMENTS[app.stage] ?? null
}

function StagePath({ app, fromStage = null }) {
  const isRejected = app.stage === 'rejected'
  const lineRef = useRef(null)
  const fromRef = useRef(null)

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
  // The update moved the application forward on the path: from this station
  const fromIndex = TRACK.indexOf(fromStage)
  const moved = !isRejected && fromIndex !== -1 && fromIndex < currentIndex
  const fromPath = [START, ...SEGMENTS.slice(0, Math.max(fromIndex, 0))].join(' ')

  useLayoutEffect(() => {
    const line = lineRef.current
    if (!moved || !line || prefersReducedMotion()) return
    // How much of the line was already there before the update (0–1 of the line to the new station)
    const before = fromIndex > 0 ? fromRef.current.getTotalLength() / line.getTotalLength() : 0
    line.animate([{ strokeDashoffset: 1 - before }, { strokeDashoffset: 0 }], {
      duration: cssTime('--path-draw-duration'),
      delay: cssTime('--motion-page'),
      easing: cssEase(),
      fill: 'both',
    })
  }, [moved, fromIndex, currentIndex])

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
        {/* Not drawn: only measured, to know where the line was before the update */}
        {moved && fromIndex > 0 && <path ref={fromRef} className="stage-path-measure" d={fromPath} />}
        {currentIndex > 0 && (
          <path
            ref={lineRef}
            className="stage-path-line"
            d={donePath}
            pathLength="1"
            stroke="url(#stage-path-gradient)"
          />
        )}
      </svg>

      <ol className="stage-path-stations">
        {stations.map((s) => (
          <li
            key={s.stage}
            className={`stage-path-station is-${s.state}${moved && s.state === 'current' ? ' is-arriving' : ''}`}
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

/* ---------- Contacts: call, email, edit, add ---------- */

function Contacts({ app, onSaved }) {
  // null: nothing open; a number: editing that contact; 'new': adding one
  const [editing, setEditing] = useState(null)

  return (
    <section className="app-contacts" aria-labelledby="app-contacts-title">
      <div className="app-contacts-head">
        <h2 id="app-contacts-title" className="app-section-title">
          אנשי קשר
        </h2>
        {editing === null && (
          <button type="button" className="app-contacts-add" onClick={() => setEditing('new')}>
            <Icon name="plus" strokeWidth={2} />
            הוספה
          </button>
        )}
      </div>

      {app.contacts.length === 0 && editing === null && (
        <p className="app-contacts-empty">עוד לא שמרת איש קשר {withPrefix('ב', app.company)}.</p>
      )}

      <ul className="app-contacts-list">
        {app.contacts.map((contact, i) =>
          editing === i ? (
            <li key={i}>
              <ContactEditor
                initial={contact}
                onCancel={() => setEditing(null)}
                onSave={(c) => {
                  saveContact(app.id, i, c)
                  setEditing(null)
                  onSaved()
                }}
              />
            </li>
          ) : (
            <ContactCard key={i} contact={contact} onEdit={editing === null ? () => setEditing(i) : null} />
          ),
        )}
        {editing === 'new' && (
          <li>
            <ContactEditor
              initial={{ name: '', role: '', phone: '', email: '' }}
              onCancel={() => setEditing(null)}
              onSave={(c) => {
                saveContact(app.id, null, c)
                setEditing(null)
                onSaved()
              }}
            />
          </li>
        )}
      </ul>
    </section>
  )
}

function ContactCard({ contact, onEdit }) {
  const who = contact.name || 'איש הקשר'
  return (
    <li className="app-contact">
      <div className="app-contact-head">
        <span className="app-contact-avatar" aria-hidden="true">
          {(contact.name || '?').charAt(0)}
        </span>
        <div className="app-contact-who">
          <p className="app-contact-name">{contact.name || 'ללא שם'}</p>
          {contact.role && <p className="app-contact-role">{contact.role}</p>}
        </div>
        {onEdit && (
          <button type="button" className="app-contact-button" onClick={onEdit} aria-label={`עריכת ${who}`}>
            <Icon name="edit" strokeWidth={1.8} />
          </button>
        )}
      </div>
      {contact.phone && (
        <p className="app-contact-line">
          <bdi dir="ltr">{contact.phone}</bdi>
          <a className="app-contact-button is-primary" href={telHref(contact.phone)} aria-label={`חיוג ל${who}`}>
            <Icon name="phone" strokeWidth={1.8} />
          </a>
        </p>
      )}
      {contact.email && (
        <p className="app-contact-line">
          <bdi dir="ltr">{contact.email}</bdi>
          <a className="app-contact-button is-primary" href={mailHref(contact.email)} aria-label={`מייל ל${who}`}>
            <Icon name="mail" strokeWidth={1.8} />
          </a>
        </p>
      )}
    </li>
  )
}

function ContactEditor({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [empty, setEmpty] = useState(false)
  const nameRef = useRef(null)

  // Opening the editor puts the cursor in the name field
  useEffect(() => nameRef.current?.focus(), [])

  return (
    <form
      className="app-contact-editor"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const found = contactErrors(values)
        setErrors(found)
        const contact = cleanContact(values)
        setEmpty(!contact)
        if (contact && !Object.keys(found).length) onSave(contact)
      }}
    >
      <ContactFields
        values={values}
        errors={errors}
        onChange={(name, value) => {
          setValues((v) => ({ ...v, [name]: value }))
          setErrors((er) => ({ ...er, [name]: undefined }))
          setEmpty(false)
        }}
        refs={{ name: nameRef }}
      />
      {empty && (
        <p className="form-field-error" role="alert">
          אפשר לשמור עם שם, טלפון או מייל, מספיק אחד מהם
        </p>
      )}
      <div className="app-contact-editor-actions">
        <Button variant="secondary" onClick={onCancel}>
          ביטול
        </Button>
        <Button type="submit">שמירה</Button>
      </div>
    </form>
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
                    הוצע ע״י AI ואושר על ידך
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
