import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { applications, STAGE_LABELS } from '../data/applications.js'
import { useUpdateFlow } from '../hooks/useUpdateFlow.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import ChannelPicker, { channelPlaceholder } from '../components/ChannelPicker/ChannelPicker.jsx'
import Modal from '../components/Modal/Modal.jsx'
import UpdateSuggestion from '../components/UpdateSuggestion/UpdateSuggestion.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import './UpdatePage.css'

const TITLE = 'זיהוי ועדכון'

/**
 * General update page: paste a message about any application.
 * compose → loading → suggestion (company found) or error (no company → pick manually → suggestion).
 * For one known application, the application page opens UpdateModal instead.
 */
export default function UpdatePage() {
  const navigate = useNavigate()
  const flow = useUpdateFlow()

  if (flow.step === 'error') {
    return (
      <div className="update">
        <div className="pick">
          <Navbar title={TITLE} />
          <PickApplication text={flow.text} onPick={flow.pick} />
        </div>
      </div>
    )
  }

  return (
    <div className="update">
      <section className="update-hero">
        <span className="update-hero-shape" aria-hidden="true" />
        <Navbar title={TITLE} />
        <h2 className="update-title">מה חדש?</h2>
        <p className="update-subtitle">הדביקי הודעה או כתבי מה נאמר בשיחה</p>
        <div className="update-channels">
          <ChannelPicker value={flow.channel} onChange={flow.setChannel} disabled={flow.loading} />
        </div>
      </section>

      <form
        className="update-form"
        onSubmit={(e) => {
          e.preventDefault()
          flow.detect()
        }}
      >
        <textarea
          className="update-text glass"
          aria-label="ההודעה"
          placeholder={channelPlaceholder(flow.channel)}
          value={flow.text}
          onChange={(e) => flow.setText(e.target.value)}
          disabled={flow.loading}
        />
        <p className="update-note">ה-AI רק מציע. שום דבר לא נשמר בלי האישור שלך.</p>

        <Button
          type="submit"
          variant="accent"
          fullWidth
          loading={flow.loading}
          disabled={!flow.text.trim()}
          className="update-submit"
        >
          {flow.loading ? 'מזהה…' : 'זיהוי ועדכון'}
        </Button>
      </form>

      {flow.step === 'suggestion' && (
        <Modal labelledBy="update-suggestion-title" onClose={flow.backToCompose}>
          <UpdateSuggestion
            result={flow.result}
            titleId="update-suggestion-title"
            onBack={flow.backToCompose}
            onSave={(approved) => {
              flow.save(approved)
              navigate(`/applications/${approved.app.id}`)
            }}
          />
        </Modal>
      )}
    </div>
  )
}

/* ---------- Error: no company found → pick manually ---------- */

function PickApplication({ text, onPick }) {
  const [pickedId, setPickedId] = useState(null)
  const picked = applications.find((app) => app.id === pickedId)

  return (
    <div className="pick-body">
      <div className="pick-error" role="alert">
        <Icon name="alert" strokeWidth={1.8} />
        <div>
          <p className="pick-error-title">לא זיהינו לאיזו מועמדות זה שייך</p>
          <p className="pick-error-text">ההודעה לא מזכירה שם חברה. בחרי אותה ידנית, וההודעה תישמר אצלה.</p>
        </div>
      </div>

      <blockquote className="pick-quote">"{text.trim()}"</blockquote>

      <fieldset className="pick-list">
        <legend className="pick-legend">לאיזו מועמדות לשייך?</legend>
        {applications.map((app) => (
          <label key={app.id} className={`pick-option glass ${pickedId === app.id ? 'is-picked' : ''}`}>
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

      <Button fullWidth disabled={!picked} onClick={() => onPick(picked)} className="pick-continue">
        המשך לבחירת שלב
      </Button>
    </div>
  )
}
