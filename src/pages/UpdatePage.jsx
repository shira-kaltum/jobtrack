import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { applications, STAGE_LABELS } from '../data/applications.js'
import { useUpdateFlow } from '../hooks/useUpdateFlow.js'
import { timeAgo } from '../utils/dates.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CHANNEL_OPTIONS, channelPlaceholder } from '../data/channels.js'
import UpdateSheet from '../components/UpdateSheet/UpdateSheet.jsx'
import UpdateSuggestion from '../components/UpdateSuggestion/UpdateSuggestion.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import './UpdatePage.css'

const TITLE = 'זיהוי ועדכון'

const HOW_STEPS = [
  'מדביקים הודעה או כותבים סיכום שיחה',
  "ג'ובטרק מזהה חברה, שלב ומועד",
  'מאשרים או מתקנים',
]

/**
 * General update page: paste a message about any application.
 * A glass card with tabs (מייל, וואטסאפ, שיחה); the text box looks like the chosen channel.
 * compose → loading → suggestion window (company found), or the "no company" window → pick → suggestion.
 * Desktop: a side column with the latest updates and "איך זה עובד"; on mobile it goes below the card.
 * For one known application, the application page opens UpdateModal instead.
 */
export default function UpdatePage() {
  const navigate = useNavigate()
  const flow = useUpdateFlow()
  const [mail, setMail] = useState({ from: '', subject: '' })
  const [savedTo, setSavedTo] = useState(null) // the application saved to, during "נשמר"
  const tabRefs = useRef([])

  const isMail = flow.channel === 'email'
  const tabIndex = CHANNEL_OPTIONS.findIndex((c) => c.id === flow.channel)

  // Arrow keys move between the tabs (RTL: left = next)
  function onTabKey(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (tabIndex + step + CHANNEL_OPTIONS.length) % CHANNEL_OPTIONS.length
    flow.setChannel(CHANNEL_OPTIONS[next].id)
    tabRefs.current[next]?.focus()
  }

  const goToSaved = () => navigate(`/applications/${savedTo}`)

  return (
    <div className="update">
      <Navbar title={TITLE} />

      <header className="update-intro">
        <h1 className="update-title">מה חדש?</h1>
        <p className="update-subtitle">קיבלת תשובה ממעסיק? הדביקי אותה, וג'ובטרק יציע לאן היא שייכת</p>
      </header>

      <div className="update-layout">
        <form
          className="update-card glass"
          onSubmit={(e) => {
            e.preventDefault()
            flow.detect(isMail ? `${mail.from}\n${mail.subject}` : '')
          }}
        >
          <div className="update-tabs" role="tablist" aria-label="מאיפה ההודעה">
            {CHANNEL_OPTIONS.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`update-tab-${c.id}`}
                aria-selected={flow.channel === c.id}
                aria-controls="update-panel"
                tabIndex={flow.channel === c.id ? 0 : -1}
                className={`update-tab ${flow.channel === c.id ? 'is-active' : ''}`}
                onClick={() => flow.setChannel(c.id)}
                onKeyDown={onTabKey}
                disabled={flow.loading}
              >
                <Icon name={c.icon} strokeWidth={1.8} />
                {c.label}
              </button>
            ))}
          </div>

          <div
            id="update-panel"
            role="tabpanel"
            aria-labelledby={`update-tab-${flow.channel}`}
            className={`update-compose is-${flow.channel}`}
          >
            {isMail && (
              <div className="update-mail-head">
                <label className="update-mail-row">
                  <span className="update-mail-key">מאת</span>
                  <input
                    className="update-mail-input"
                    value={mail.from}
                    onChange={(e) => setMail({ ...mail, from: e.target.value })}
                    placeholder="למשל noa@wix.com"
                    disabled={flow.loading}
                  />
                </label>
                <label className="update-mail-row">
                  <span className="update-mail-key">נושא</span>
                  <input
                    className="update-mail-input"
                    value={mail.subject}
                    onChange={(e) => setMail({ ...mail, subject: e.target.value })}
                    placeholder="נושא המייל"
                    disabled={flow.loading}
                  />
                </label>
              </div>
            )}
            <textarea
              className="update-text"
              aria-label={isMail ? 'גוף המייל' : flow.channel === 'phone' ? 'סיכום השיחה' : 'ההודעה'}
              placeholder={channelPlaceholder(flow.channel)}
              value={flow.text}
              onChange={(e) => flow.setText(e.target.value)}
              disabled={flow.loading}
            />
          </div>

          <div className="update-card-foot">
            <p className="update-privacy">
              <Icon name="shield" strokeWidth={1.8} />
              שום דבר לא נשמר בלי האישור שלך
            </p>
            <Button type="submit" variant="accent" loading={flow.loading} className="update-submit">
              {flow.loading ? 'מזהה…' : 'זיהוי ועדכון'}
            </Button>
          </div>
        </form>

        <aside className="update-aside">
          <RecentUpdates />
          <section className="update-how" aria-labelledby="update-how-title">
            <h2 id="update-how-title" className="update-aside-title">
              איך זה עובד
            </h2>
            <ol className="update-how-steps">
              {HOW_STEPS.map((step, i) => (
                <li key={step} className="update-how-step">
                  <span className="update-how-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>

      {flow.step === 'suggestion' && (
        <UpdateSheet
          app={flow.result.app}
          titleId="update-suggestion-title"
          onClose={savedTo ? goToSaved : flow.backToCompose}
        >
          <UpdateSuggestion
            result={flow.result}
            text={flow.sent}
            channel={flow.channel}
            onBack={flow.backToCompose}
            onChangeApp={flow.changeApp}
            onSave={(approved) => {
              flow.save(approved)
              setSavedTo(approved.app.id)
            }}
            onDone={() => navigate(`/applications/${flow.result.app.id}`)}
          />
        </UpdateSheet>
      )}

      {flow.step === 'error' && (
        <UpdateSheet
          title="לא זיהינו לאיזו מועמדות זה שייך"
          subtitle="ההודעה לא מזכירה שם חברה"
          titleId="update-pick-title"
          onClose={flow.backToCompose}
        >
          <PickApplication text={flow.sent} onPick={flow.pick} onBack={flow.backToCompose} />
        </UpdateSheet>
      )}

      {/* "החלפה" on the application row: pick another application for the same message */}
      {flow.step === 'pick' && (
        <UpdateSheet
          title="לאיזו מועמדות זה שייך?"
          subtitle="בחרי מועמדות אחרת להודעה"
          titleId="update-pick-title"
          icon="briefcase"
          onClose={flow.backToSuggestion}
        >
          <PickApplication
            text={flow.sent}
            current={flow.result.app.id}
            onPick={flow.pick}
            onBack={flow.backToSuggestion}
            backLabel="חזרה להצעה"
          />
        </UpdateSheet>
      )}
    </div>
  )
}

/* ---------- Side column: the 3 latest updates ---------- */

function RecentUpdates() {
  const recent = applications
    .flatMap((app) => app.history.map((entry) => ({ app, entry })))
    .sort((a, b) => new Date(b.entry.date) - new Date(a.entry.date))
    .slice(0, 3)

  return (
    <section className="update-recent glass" aria-labelledby="update-recent-title">
      <h2 id="update-recent-title" className="update-aside-title">
        עדכונים אחרונים
      </h2>
      <ul className="update-recent-list">
        {recent.map(({ app, entry }) => (
          <li key={`${app.id}-${entry.date}`}>
            <Link to={`/applications/${app.id}`} className="update-recent-item">
              <CompanyLogo company={app.company} />
              <span className="update-recent-text">
                <span className="update-recent-company">{app.company}</span>
                <span className="update-recent-note">{entry.text}</span>
                <span className="update-recent-when">{timeAgo(entry.date)}</span>
              </span>
              {entry.stage && <StageTag stage={entry.stage} />}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- No company found: pick the application manually ---------- */

function PickApplication({ text, current = null, onPick, onBack, backLabel = 'חזרה להודעה' }) {
  const [pickedId, setPickedId] = useState(current)
  const picked = applications.find((app) => app.id === pickedId)

  return (
    <div className="pick-body">
      {text && <blockquote className="suggestion-quote">{text}</blockquote>}

      <fieldset className="pick-list">
        <legend className="pick-legend">לאיזו מועמדות לשייך?</legend>
        {applications.map((app) => (
          <label key={app.id} className={`pick-option ${pickedId === app.id ? 'is-picked' : ''}`}>
            <input
              type="radio"
              name="application"
              value={app.id}
              checked={pickedId === app.id}
              onChange={() => setPickedId(app.id)}
              className="pick-radio"
            />
            <CompanyLogo company={app.company} />
            <span className="pick-option-text">
              <span className="pick-option-title">
                {app.company} · {app.role}
              </span>
              <span className="pick-option-stage">שלב: {STAGE_LABELS[app.stage]}</span>
            </span>
            <span className="pick-radio-mark" aria-hidden="true" />
          </label>
        ))}
      </fieldset>

      <div className="suggestion-actions">
        <Button variant="secondary" onClick={onBack}>
          {backLabel}
        </Button>
        <Button disabled={!picked} onClick={() => onPick(picked)}>
          המשך
        </Button>
      </div>
    </div>
  )
}
