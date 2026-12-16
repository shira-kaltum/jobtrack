import { useState } from 'react'
import { STAGE_LABELS, STAGE_ORDER } from '../../data/applications.js'
import Button from '../Button/Button.jsx'
import StageTag from '../StageTag/StageTag.jsx'
import Icon from '../Icon.jsx'
import './UpdateSuggestion.css'

/**
 * "זיהינו עדכון": the application, old stage → new stage, and the date/time/place if found.
 * "תיקון" opens a manual stage choice; "אישור ושמירה" calls onSave.
 *
 * Props:
 * - result: { app, fromStage, toStage, when, pickedManually? } from detectUpdate
 * - onSave({ app, toStage, when }), onBack(): back to the message
 * - titleId: id for the "זיהינו עדכון" heading
 * - showApplication: show the application row (hidden when the window already names it)
 */
export default function UpdateSuggestion({ result, onSave, onBack, titleId, showApplication = true }) {
  const { app, fromStage, when } = result
  const [toStage, setToStage] = useState(result.toStage)
  // After a manual pick ("המשך לבחירת שלב") the stage choice is open right away
  const [editing, setEditing] = useState(Boolean(result.pickedManually))

  // The text said nothing about the stage: no made-up suggestion, the user picks the stage
  if (result.toStage === null) {
    return (
      <div className="suggestion">
        <div className="suggestion-error" role="alert">
          <Icon name="alert" strokeWidth={1.8} />
          <h2 id={titleId} className="suggestion-error-title">
            לא הצלחנו להבין מה השתנה
          </h2>
        </div>

        <p className="suggestion-pick-label" id="suggestion-pick-label">
          בחרי את השלב בעצמך
        </p>
        <StageChoice value={toStage} onChange={setToStage} labelledBy="suggestion-pick-label" />

        <div className="suggestion-actions">
          <Button variant="secondary" onClick={onBack}>
            חזרה להודעה
          </Button>
          <Button disabled={!toStage} onClick={() => onSave({ app, toStage, when })}>
            שמירה
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="suggestion">
      <div className="suggestion-head">
        <span className="suggestion-check" aria-hidden="true">
          <Icon name="check" strokeWidth={2} />
        </span>
        <h2 id={titleId} className="suggestion-title">
          זיהינו עדכון
        </h2>
      </div>

      <dl className="suggestion-details glass">
        {showApplication && (
          <div className="suggestion-row">
            <dt>מועמדות</dt>
            <dd>
              {app.company} · {app.role}
            </dd>
          </div>
        )}

        <div className="suggestion-row">
          <dt>שלב חדש</dt>
          <dd>
            {editing ? (
              <StageChoice value={toStage} onChange={setToStage} label="בחירת שלב" />
            ) : toStage === fromStage ? (
              <span className="suggestion-change">
                <StageTag stage={toStage} /> <span className="suggestion-muted">ללא שינוי</span>
              </span>
            ) : (
              <span className="suggestion-change">
                {/* The old stage is shown in neutral grey, as in the design */}
                <StageTag stage="rejected">{STAGE_LABELS[fromStage]}</StageTag>
                <Icon name="chevronLeft" strokeWidth={2} />
                <StageTag stage={toStage} />
              </span>
            )}
          </dd>
        </div>

        {when && (
          <div className="suggestion-row suggestion-row-when">
            <Icon name="calendar" strokeWidth={1.8} />
            <div>
              <dt>מועד</dt>
              <dd>{when.label}</dd>
            </div>
          </div>
        )}
      </dl>

      <p className="suggestion-note">ההודעה המקורית תישמר בהיסטוריה של המועמדות.</p>

      <div className="suggestion-actions">
        {editing ? (
          <Button variant="secondary" onClick={onBack}>
            חזרה להודעה
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setEditing(true)}>
            תיקון
          </Button>
        )}
        <Button onClick={() => onSave({ app, toStage, when })}>אישור ושמירה</Button>
      </div>
    </div>
  )
}

/* The 5 stages as tags to pick from */
function StageChoice({ value, onChange, label, labelledBy }) {
  return (
    <div className="suggestion-stages" role="radiogroup" aria-label={label} aria-labelledby={labelledBy}>
      {STAGE_ORDER.map((stage) => (
        <button
          key={stage}
          type="button"
          role="radio"
          aria-checked={value === stage}
          className={`suggestion-stage ${value === stage ? 'is-active' : ''}`}
          onClick={() => onChange(stage)}
        >
          {STAGE_LABELS[stage]}
        </button>
      ))}
    </div>
  )
}