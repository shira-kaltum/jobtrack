import { useState } from 'react'
import { applications, currentUser, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import { shortDate } from '../utils/dates.js'
import Button from '../components/Button/Button.jsx'
import Peep from '../components/Peep/Peep.jsx'
import { BarChart, ReplyDonut } from '../components/SearchCharts/SearchCharts.jsx'
import CountUp from '../components/CountUp/CountUp.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import './ProfilePage.css'

const SETTINGS = [
  { id: 'interviewReminder', label: 'תזכורת יום לפני ראיון', on: true },
  { id: 'weeklySummary', label: 'סיכום שבועי במייל', on: false },
]

// Weeks shown in "הגשות בכל שבוע": this one and the five before it
const WEEKS = 6

const count = (n) => (n === 0 ? 'אין מועמדויות' : n === 1 ? 'מועמדות אחת' : `${n} מועמדויות`)
const sent = (n) => (n === 0 ? 'לא נשלחו מועמדויות' : n === 1 ? 'נשלחה מועמדות אחת' : `נשלחו ${n} מועמדויות`)

// How many applications were sent in each of the last weeks (weeks start on Sunday)
function weeklyCounts() {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - start.getDay())
  return Array.from({ length: WEEKS }, (_, i) => {
    const from = new Date(start)
    from.setDate(from.getDate() - (WEEKS - 1 - i) * 7)
    const to = new Date(from)
    to.setDate(to.getDate() + 7)
    const value = applications.filter((app) => new Date(app.appliedAt) >= from && new Date(app.appliedAt) < to).length
    const label = i === WEEKS - 1 ? 'השבוע' : shortDate(from)
    return { key: from.toISOString(), label, fullLabel: i === WEEKS - 1 ? label : `השבוע של ${label}`, value }
  })
}

const answeredApps = () => applications.filter((app) => app.history.length > 1)

// A few figures about the search, from the sample data, each with a line of real details
function searchFigures() {
  const answered = answeredApps()
  const reachedInterview = applications.filter((app) =>
    app.history.some((entry) => entry.stage === 'interview' || entry.stage === 'offer'),
  )
  const daysToAnswer = answered.map(
    (app) => (new Date(app.history[1].date) - new Date(app.history[0].date)) / 86400000,
  )
  const average = daysToAnswer.length ? Math.round(daysToAnswer.reduce((a, b) => a + b, 0) / daysToAnswer.length) : 0
  return [
    {
      value: reachedInterview.length,
      label: 'הגיעו לראיון',
      note: reachedInterview.map((app) => app.company).join(', '),
    },
    { value: average, label: 'ימים בממוצע עד תשובה', note: 'מהיום שהגשת ועד שמישהו חזר אלייך' },
  ]
}

/**
 * Profile: the user's details, her search in charts (a donut of the replies, the applications in
 * each stage, the applications sent each week – the exact number under the mouse), and settings.
 * The woman stands next to the charts, pointing at them proudly.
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
        <dl className="profile-details">
          <div className="profile-detail">
            <dt>עיר</dt>
            <dd>{currentUser.city}</dd>
          </div>
          <div className="profile-detail">
            <dt>טלפון</dt>
            <dd dir="ltr">{currentUser.phone}</dd>
          </div>
          <div className="profile-detail">
            <dt>תפקיד מבוקש</dt>
            <dd>{currentUser.desiredRole}</dd>
          </div>
          <div className="profile-detail">
            <dt>לינקדאין</dt>
            <dd>
              <a href={currentUser.linkedin} target="_blank" rel="noreferrer" className="profile-link">
                הפרופיל שלי
              </a>
            </dd>
          </div>
        </dl>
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
          <div className="profile-charts">
            <ReplyDonut answered={answeredApps().length} total={applications.length} />
            <BarChart
              className="profile-chart-stages"
              title="בכל שלב"
              unit={count}
              items={STAGE_ORDER.map((stage) => ({
                key: stage,
                label: STAGE_LABELS[stage],
                value: applications.filter((app) => app.stage === stage).length,
                className: `is-${stage}`,
              }))}
            />
            <BarChart className="profile-chart-weeks" title="הגשות בכל שבוע" unit={sent} items={weeklyCounts()} />
            {/* She stands next to her charts, pointing at them proudly */}
            <Peep className="profile-peep" pose="point" legs="stand" />
          </div>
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
