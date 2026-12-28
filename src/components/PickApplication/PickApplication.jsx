import { useState } from 'react'
import { applications, STAGE_LABELS } from '../../data/applications.js'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Button from '../Button/Button.jsx'
import './PickApplication.css'

/**
 * Choosing the application by hand, inside UpdateSheet: the message quote, a list of all
 * applications (radio buttons) and "המשך".
 * Used when no company was found in the message, and after "תיקון" → "החלפה".
 *
 * Props:
 * - text: the message (shown as a quote)
 * - current: id of the application chosen now, if any
 * - onPick(app), onBack(); backLabel: the text of the back button
 */
export default function PickApplication({ text, current = null, onPick, onBack, backLabel = 'חזרה להודעה' }) {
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
                {app.company}
                <span className="role-line">{app.role}</span>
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
