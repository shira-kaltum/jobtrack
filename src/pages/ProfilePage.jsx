import { useState } from 'react'
import { applications, currentUser, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Icon from '../components/Icon.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import './ProfilePage.css'

const SETTINGS = [
  { id: 'interviewReminder', label: 'תזכורת יום לפני ראיון', on: true },
  { id: 'weeklySummary', label: 'סיכום שבועי במייל', on: false },
]

// A few figures about the search, from the sample data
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
    { value: `${Math.round((answered.length / applications.length) * 100)}%`, label: 'קיבלו תשובה', note: 'מכל המועמדויות ששלחת' },
    { value: reachedInterview.length, label: 'הגיעו לראיון', note: 'ראיון או הצעת עבודה' },
    { value: average, label: 'ימים בממוצע עד תשובה', note: 'מההגשה ועד התשובה הראשונה' },
  ]
}

/**
 * Profile: the user's details, how many applications are in each stage, and settings.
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
        <Button variant="secondary" icon={<Icon name="edit" strokeWidth={1.8} />}>
          עריכת פרטים
        </Button>
      </section>

      <div className="profile-column">
        <section className="profile-card glass" aria-labelledby="profile-stats-title">
          <h2 id="profile-stats-title" className="profile-card-title">
            החיפוש שלי במספרים
          </h2>
          <p className="profile-total">
            <strong>{applications.length}</strong> מועמדויות בסך הכול
          </p>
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
                <dd className="profile-figure-value">{f.value}</dd>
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
