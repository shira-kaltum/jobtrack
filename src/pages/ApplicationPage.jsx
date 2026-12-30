import { useEffect, useRef, useState } from 'react'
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
import FlightPath from '../components/FlightPath/FlightPath.jsx'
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
  // The moment of an update that was just saved: the plane flies from the old station to the new one.
  // Kept after the toast hides (that clears the address's state), until the page is left.
  const [moment, setMoment] = useState(null)
  if (updated && app && moment?.key !== location.key) setMoment({ key: location.key, from: fromStage })
  const [favorite, setFavorite] = useState(false)
  // The flight log is always open on desktop; on mobile it opens with the "יומן הטיסה" button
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
            <StagePath app={app} moment={moment} />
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
              יומן הטיסה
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

      <Toast message={updated ? 'עודכן' : null} onDone={hideToast} />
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

/* ---------- The flight line: the application's path ---------- */

// The way inside the drawing (viewBox 0 0 390 400): the four stations (even indices) and a bend
// between every two. shift: how far a station's label moves sideways (% of its width), so labels
// near the edges stay on screen.
const STATIONS = [
  { x: 60, y: 60, shift: -20 },
  { x: 326, y: 95, shift: -65 },
  { x: 250, y: 250, shift: -75 },
  { x: 70, y: 320, shift: -30 },
]
const WAY = [
  [60, 60],
  [193, 38],
  [326, 95],
  [352, 178],
  [250, 250],
  [155, 282],
  [70, 320],
]
const STOPS = STATIONS.map((_, i) => ({ at: i * 2, size: 6 }))

// A short sentence for the important moments, after an update was saved
const MOMENT_TEXT = {
  screening: 'יש! זומנת לשיחה.',
  interview: 'יש! זומנת לראיון.',
  offer: 'הגעת. מגיע לך.',
  rejected: 'הטיסה הזו נחתה. יש עוד בדרך.',
}

// moment: an update that was just saved ({ key, from }). The plane then flies on the line from the
// old station to the new one: a small loop of joy for a call or an interview, a mustard sparkle for
// an offer; after a rejection it comes down slowly and rests.
function StagePath({ app, moment = null }) {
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

  // The update moved the application forward on the path: the plane flies from this station
  const fromIndex = moment ? TRACK.indexOf(moment.from) : -1
  const moved = !isRejected && fromIndex !== -1 && fromIndex < currentIndex
  const landed = Boolean(moment) && isRejected && moment.from !== 'rejected'
  const play = moved || landed
  let mood = null
  if (isRejected) mood = 'land'
  else if (app.stage === 'offer') mood = 'sparkle'
  else if (moved && (app.stage === 'screening' || app.stage === 'interview')) mood = 'loop'
  const sentence = play ? MOMENT_TEXT[app.stage] : null

  return (
    <div className="stage-path">
      <div className="stage-path-map">
        {/* key: a new moment draws the line again from the old station */}
        <FlightPath
          key={play ? moment.key : 'still'}
          className="stage-path-flight"
          points={WAY}
          width={390}
          height={400}
          road
          stops={STOPS}
          progressAt={currentIndex * 2}
          startAt={moved ? fromIndex * 2 : undefined}
          mood={mood}
          play={play}
          delay={play ? '--motion-page' : null}
          planeScale={1.2}
          land={[24, 4]}
          wobble={3}
          seed={4}
        />

        <ol className="stage-path-stations">
          {stations.map((s) => (
            <li
              key={s.stage}
              className={`stage-path-station is-${s.state}`}
              // The station's center, in % of the drawing (physical left, the drawing is not mirrored)
              style={{ left: `${(s.x / 390) * 100}%`, top: `${(s.y / 400) * 100}%` }}
              aria-current={s.state === 'current' ? 'step' : undefined}
            >
              <span className="stage-path-label" style={{ transform: `translateX(${s.shift}%)` }}>
                {s.text}
                {s.state === 'past' && <span className="visually-hidden"> (הושלם)</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {sentence && (
        <p className="stage-path-moment" role="status">
          {sentence}
        </p>
      )}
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

/* ---------- "יומן הטיסה": every update is a dot on a thin line ---------- */

function History({ app }) {
  const entries = [...app.history].reverse() // newest first

  return (
    <section id="application-history" className="app-history">
      <h2 className="app-history-title">יומן הטיסה</h2>
      <ol className="app-history-list">
        {entries.map((entry) => {
          const channel = CHANNELS[entry.channel]
          return (
            <li key={entry.date} className="app-history-item">
              <span className="app-history-dot" aria-hidden="true" />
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
