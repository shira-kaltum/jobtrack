import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getApplication } from '../data/applications.js'
import { useUpdateFlow } from '../hooks/useUpdateFlow.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import { CHANNEL_OPTIONS, channelPlaceholder } from '../data/channels.js'
import UpdateSheet from '../components/UpdateSheet/UpdateSheet.jsx'
import UpdateSuggestion from '../components/UpdateSuggestion/UpdateSuggestion.jsx'
import PickApplication from '../components/PickApplication/PickApplication.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import { HOW_STEPS } from '../data/howItWorks.js'
import Icon from '../components/Icon.jsx'
import ReadingLine from '../components/ReadingLine/ReadingLine.jsx'
import UpdateScene from '../components/UpdateScene/UpdateScene.jsx'
import './UpdatePage.css'

const TITLE = 'זיהוי ועדכון'

// Sample messages to try the detection with (dummy content)
const SAMPLES = [
  { channel: 'whatsapp', text: 'היי, כאן יוסי מאלביט. שמחים לשלוח לך הצעת עבודה, הפרטים המלאים במייל.' },
  { channel: 'email', text: 'שלום מ-Fiverr, נשמח לקבוע איתך שיחת היכרות טלפונית השבוע.' },
  { channel: 'phone', text: 'דיברתי עם איתי ממאנדיי, הזמינו אותי לראיון במשרד ביום חמישי ב-11:00' },
]



/**
 * General update page: paste a message about any application.
 * A glass card with tabs (מייל, וואטסאפ, שיחה); the text box looks like the chosen channel.
 * compose → loading → the confirm window "מה ה-AI הבין" (company found), or the "no company" window → pick → confirm.
 * The window always opens, even when the AI is sure; only "כן, לעדכן" saves. Then it goes to the
 * application's page, which shows a small "עודכן".
 * Desktop: a side column with the latest updates and "איך זה עובד"; on mobile it goes below the card.
 * For one known application, the application page opens UpdateModal instead.
 */
export default function UpdatePage() {
  const navigate = useNavigate()
  const location = useLocation()
  // From the home screen ("איך היה הראיון ב-Wix?" → "לעדכן"): the application is already chosen
  const [presetId, setPresetId] = useState(location.state?.appId ?? null)
  const preset = presetId ? getApplication(presetId) : null
  const flow = useUpdateFlow({ app: preset })
  const [mail, setMail] = useState({ from: '', subject: '' })
  const tabRefs = useRef([])
  const textRef = useRef(null)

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

  return (
    <div className="update">
      <Navbar title={TITLE} />

      <header className="update-intro">
        <div className="update-intro-words">
          <h1 className="update-title">מה קיבלת?</h1>
          <p className="update-subtitle">הדביקי את המייל או ההודעה, ונציע לאיזו מועמדות ולאיזה שלב זה שייך</p>
        </div>
        {/* She pastes the message into her laptop, then reads it with the AI */}
        <UpdateScene channel={CHANNEL_OPTIONS[tabIndex]?.label} text={flow.text} loading={flow.loading} />
      </header>

      <div className="update-layout">
        <div className="update-main">
          <form
            className="update-card glass"
            onSubmit={(e) => {
              e.preventDefault()
              flow.detect(isMail ? `${mail.from}\n${mail.subject}` : '')
            }}
          >
            {preset && (
              <p className="update-preset">
                <span>
                  עדכון ל-<strong>{preset.company}</strong>
                </span>
                <button type="button" className="update-preset-clear" onClick={() => setPresetId(null)}>
                  מועמדות אחרת
                </button>
              </p>
            )}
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
                ref={textRef}
                className="update-text"
                aria-label={isMail ? 'גוף המייל' : flow.channel === 'phone' ? 'סיכום השיחה' : 'ההודעה'}
                placeholder={channelPlaceholder(flow.channel)}
                value={flow.text}
                onChange={(e) => flow.setText(e.target.value)}
                disabled={flow.loading}
              />
              {flow.loading && <ReadingLine />}
            </div>

            <div className="update-card-foot">
              <p className="update-privacy">
                שום דבר לא נשמר בלי האישור שלך
              </p>
              <Button type="submit" variant="accent" loading={flow.loading} className="update-submit">
                {flow.loading ? 'מזהה' : 'זיהוי ועדכון'}
              </Button>
            </div>
          </form>

          <SampleMessages
            onPick={(sample) => {
              flow.setChannel(sample.channel)
              flow.setText(sample.text)
              textRef.current?.focus()
            }}
            disabled={flow.loading}
          />
        </div>

        <aside className="update-aside">
          <RecentUpdates id="update-recent-title" />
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
          onClose={flow.backToCompose}
        >
          <UpdateSuggestion
            key={flow.result.app.id}
            result={flow.result}
            text={flow.sent}
            channel={flow.channel}
            onCancel={flow.backToCompose}
            onChangeApp={flow.changeApp}
            onSave={(approved) => {
              const fromStage = flow.result.fromStage
              flow.save(approved)
              // The application's page shows "עודכן" and fills its path from the old stage to the new one
              navigate(`/applications/${approved.app.id}`, { state: { updated: true, fromStage } })
            }}
          />
        </UpdateSheet>
      )}

      {flow.step === 'error' && (
        <UpdateSheet
          title="לא מצאנו בהודעה שם של חברה"
          subtitle="בחרי לאיזו מועמדות היא שייכת"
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

/* ---------- "נסי עם הודעה לדוגמה": fills the text box ---------- */

function SampleMessages({ onPick, disabled }) {
  return (
    <section className="update-samples glass" aria-labelledby="update-samples-title">
      <h2 id="update-samples-title" className="update-aside-title">
        אין לך הודעה כרגע? אפשר לנסות עם אחת מאלה
      </h2>
      <ul className="update-samples-list">
        {SAMPLES.map((sample) => {
          const channel = CHANNEL_OPTIONS.find((c) => c.id === sample.channel)
          return (
            <li key={sample.text}>
              <button type="button" className="update-sample" onClick={() => onPick(sample)} disabled={disabled}>
                <span className="update-sample-icon" aria-hidden="true">
                  <Icon name={channel.icon} strokeWidth={1.8} />
                </span>
                <span className="update-sample-text">
                  <span className="update-sample-channel">{channel.label}</span>
                  <span className="update-sample-message">{sample.text}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
