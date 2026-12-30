import { useState } from 'react'
import { applications, currentUser, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import CountUp from '../components/CountUp/CountUp.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import FlightPath from '../components/FlightPath/FlightPath.jsx'
import './ProfilePage.css'

const SETTINGS = [
  { id: 'interviewReminder', label: 'תזכורת יום לפני ראיון', on: true },
  { id: 'weeklySummary', label: 'סיכום שבועי במייל', on: false },
]

// A few figures about the search, from the sample data, each with a line of real details
function searchFigures() {
  const answered = applications.filter((app) => app.history.length > 1)
  const reachedInterview = applications.filter((app) =>
    app.history.some((entry) => entry.stage === 'interview' || entry.stage === 'offer'),
  )
  const daysToAnswer = answered.map(
    (app) => (new Date(app.history[1].date) - new Date(app.history[0].date)) / 86400000,
  )
  const average = daysToAnswer.length ? Math.round(daysToAnswer.reduce((a, b) => a + b, 0) / daysToAnswer.length) : 0
  return [
    {
      value: Math.round((answered.length / applications.length) * 100),
      suffix: '%',
      label: 'קיבלו תשובה',
      note: `${answered.length} מתוך ${applications.length} חברות חזרו אלייך`,
    },
    {
      value: reachedInterview.length,
      label: 'הגיעו לראיון',
      note: reachedInterview.map((app) => app.company).join(', '),
    },
    { value: average, label: 'ימים בממוצע עד תשובה', note: 'מהיום שהגשת ועד שמישהו חזר אלייך' },
  ]
}

// The whole way so far, as stops on one short flight line: how many applications reached each point
// (a later stage counts too: an offer was also a call and an interview)
const WAY = [
  [285, 46],
  [225, 26],
  [160, 44],
  [100, 24],
  [40, 40],
  [10, 28],
]

function wayStops() {
  const reached = (stage) =>
    applications.filter((app) =>
      app.history.some(
        (entry) => entry.stage && entry.stage !== 'rejected' && STAGE_ORDER.indexOf(entry.stage) >= STAGE_ORDER.indexOf(stage),
      ),
    ).length
  const calls = reached('screening')
  const interviews = reached('interview')
  return [
    { at: 0, label: `${applications.length} הגשות` },
    { at: 2, label: calls === 1 ? 'שיחה אחת' : `${calls} שיחות` },
    { at: 4, label: interviews === 1 ? 'ראיון אחד' : `${interviews} ראיונות` },
  ]
}

/**
 * Profile: the user's details, the way so far on a short flight line, how many applications are in
 * each stage, and settings.
 * DUMMY: "עריכת פרטים" and the switches are not saved anywhere yet; "התנתקות" goes to the landing page.
 * Desktop: two columns. Mobile: one under the other.
 */
export default function ProfilePage() {
  const [settings, setSettings] = useState(() => Object.fromEntries(SETTINGS.map((s) => [s.id, s.on])))
  const figures = searchFigures()

  return (
    <div className="profile">
      <section className="profile-card profile-me glass" aria-label="הפרטים שלי">
        <span className="profile-avatar" aria-hidden="true">
          {currentUser.fullName.charAt(0)}
        </span>
        <h2 className="profile-name">{currentUser.fullName}</h2>
        <p className="profile-email">{currentUser.email}</p>
        <Button variant="secondary">
          עריכת פרטים
        </Button>
      </section>

      <div className="profile-column">
        <section className="profile-card glass" aria-labelledby="profile-stats-title">
          <h2 id="profile-stats-title" className="profile-card-title">
            החיפוש שלי במספרים
          </h2>
          <p className="profile-total">
            <strong>
              <CountUp value={applications.length} />
            </strong>{' '}
            מועמדויות ששלחת עד היום
          </p>
          {/* The labels are real text (labelsHidden={false}); the line and the plane are decoration */}
          <FlightPath
            className="profile-flight"
            width={320}
            height={72}
            points={WAY}
            stops={wayStops()}
            startAt={0}
            delay="--motion-enter"
            labelsHidden={false}
            planeScale={0.8}
            wobble={1.5}
            seed={6}
          />
          <ul className="profile-stats">
            {STAGE_ORDER.map((stage) => (
              <li key={stage}>
                <StageTag stage={stage} className="profile-stat">
                  <strong className="profile-stat-count">
                    {applications.filter((app) => app.stage === stage).length}
                  </strong>
                  {STAGE_LABELS[stage]}
                </StageTag>
              </li>
            ))}
          </ul>
          <dl className="profile-figures">
            {figures.map((f) => (
              <div key={f.label} className="profile-figure">
                <dt>{f.label}</dt>
                <dd className="profile-figure-value">
                  <CountUp value={f.value} suffix={f.suffix} />
                </dd>
                <dd className="profile-figure-note">{f.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="profile-card glass" aria-labelledby="profile-settings-title">
          <h2 id="profile-settings-title" className="profile-card-title">
            הגדרות
          </h2>
          <ul className="profile-settings">
            {SETTINGS.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings[s.id]}
                  className="switch-row"
                  onClick={() => setSettings({ ...settings, [s.id]: !settings[s.id] })}
                >
                  <span>{s.label}</span>
                  <span className="switch" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <RecentUpdates limit={4} id="profile-recent-title" className="profile-recent" />

      <Button variant="secondary" to="/" fullWidth className="profile-logout">
        התנתקות
      </Button>
    </div>
  )
}
