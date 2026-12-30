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

// What she says while a chart is under the mouse (or in focus, or tapped) – with the real numbers
function chartWords(chart) {
  const total = applications.length
  if (chart === 'reply') {
    const percent = total ? Math.round((answeredApps().length / total) * 100) : 0
    return percent >= 50 ? `${percent}% ענו לך. זה המון.` : `${percent}% ענו לך. כל תשובה מקרבת.`
  }
  if (chart === 'stages') {
    const n = applications.filter((app) => app.stage === 'interview').length
    return n ? `${n} בשלב ראיון. את בדרך.` : 'עוד אין ראיון. השיחות כבר בדרך לשם.'
  }
  // The busiest week (the latest one if two are equal): this week, or the week it was
  const weeks = weeklyCounts()
  const best = weeks.reduce((top, w) => (w.value >= top.value ? w : top), weeks[0])
  if (!best.value) return 'שבוע חדש, הזדמנות חדשה.'
  const when = best === weeks[weeks.length - 1] ? 'השבוע' : `בשבוע של ${best.label}`
  return `${when} היית חרוצה במיוחד: ${sent(best.value)}.`
}

/**
 * Profile: on top, big – her search in charts (a donut of the replies, the applications in each
 * stage, the applications sent each week – the exact number under the mouse), then settings. In
 * the narrow column next to it: she sits big in a soft armchair with coffee, smiling, next to the
 * user's details ("תראי כמה עשית."), then the last 3 updates and "התנתקות". While a chart is under
 * the mouse (in focus, or tapped) she looks toward it and says something about it, with the real
 * numbers. DUMMY: "עריכת פרטים" and the switches are not saved anywhere yet; "התנתקות" goes to the
 * landing page. Phone: one column – her, the numbers, the details, the updates, the settings.
 */
export default function ProfilePage() {
  const [settings, setSettings] = useState(() => Object.fromEntries(SETTINGS.map((s) => [s.id, s.on])))
  const [chart, setChart] = useState(null) // the chart under the mouse or in focus: reply | stages | weeks
  const figures = searchFigures()

  // One listener on the charts: which one is the pointer on, or which holds the focus
  const chartOf = (e) => e.target.closest?.('[data-chart]')?.dataset.chart ?? null
  const chartEvents = {
    onPointerOver: (e) => setChart(chartOf(e)),
    onPointerLeave: () => setChart(null),
    onFocus: (e) => setChart(chartOf(e)),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setChart(null)
    },
  }
  const says = chart ? chartWords(chart) : `${count(applications.length)} ששלחת. תראי כמה עשית.`

  return (
    <div className="profile">
      <section className="profile-card profile-stats glass" aria-labelledby="profile-stats-title">
        <h2 id="profile-stats-title" className="profile-card-title">
          החיפוש שלי במספרים
        </h2>
        <p className="profile-total">
          <strong>
            <CountUp value={applications.length} />
          </strong>{' '}
          מועמדויות ששלחת עד היום
        </p>
        <div className="profile-charts" {...chartEvents}>
          <div className="profile-chart-reply" data-chart="reply">
            <ReplyDonut answered={answeredApps().length} total={applications.length} />
          </div>
          <div className="profile-chart-stages" data-chart="stages">
            <BarChart
              title="בכל שלב"
              unit={count}
              items={STAGE_ORDER.map((stage) => ({
                key: stage,
                label: STAGE_LABELS[stage],
                value: applications.filter((app) => app.stage === stage).length,
                className: `is-${stage}`,
              }))}
            />
          </div>
          <div className="profile-chart-weeks" data-chart="weeks">
            <BarChart title="הגשות בכל שבוע" unit={sent} items={weeklyCounts()} />
          </div>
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

      <div className="profile-side">
        {/* She sits in her armchair with coffee, proud of the search; she looks toward a chart under the mouse */}
        <div className="profile-scene">
          <p className="profile-bubble" aria-live="polite">
            {says}
          </p>
          <Peep
            className="profile-peep"
            pose="calm"
            face={chart ? 'bright' : 'warm'}
            legs="armchair"
            look={chart ? 1 : 0}
            nod={Boolean(chart)}
          />
        </div>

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
          <Button variant="secondary">עריכת פרטים</Button>
        </section>

        <RecentUpdates limit={3} id="profile-recent-title" className="profile-recent" />

        <Button variant="secondary" to="/" fullWidth className="profile-logout">
          התנתקות
        </Button>
      </div>

      <section className="profile-card profile-settings-card glass" aria-labelledby="profile-settings-title">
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
  )
}
