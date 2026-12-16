import { useState } from 'react'
import { applications, currentUser, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import Icon from '../components/Icon.jsx'
import './ProfilePage.css'

const SETTINGS = [
  { id: 'interviewReminder', label: 'תזכורת יום לפני ראיון', on: true },
  { id: 'weeklySummary', label: 'סיכום שבועי במייל', on: false },
]

/**
 * Profile: the user's details, how many applications are in each stage, and settings.
 * DUMMY: "עריכת פרטים" and the switches are not saved anywhere yet; "התנתקות" goes to the landing page.
 * Desktop: two columns. Mobile: one under the other.
 */
export default function ProfilePage() {
  const [settings, setSettings] = useState(() => Object.fromEntries(SETTINGS.map((s) => [s.id, s.on])))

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
                  className="profile-switch-row"
                  onClick={() => setSettings({ ...settings, [s.id]: !settings[s.id] })}
                >
                  <span>{s.label}</span>
                  <span className="profile-switch" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Button variant="secondary" to="/" fullWidth className="profile-logout">
        התנתקות
      </Button>
    </div>
  )
}
