import { useState } from 'react'
import { STAGE_LABELS, STAGE_ORDER, stagesFrom } from '../../data/applications.js'
import { dayLetter, shortDate } from '../../utils/dates.js'
import { CHANNEL_OPTIONS } from '../../data/channels.js'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import Peep from '../Peep/Peep.jsx'
import './UpdateSuggestion.css'


/**
 * The body of the update window after detection. Goes inside UpdateSheet.
 * Next to the heading: the woman, small. She read the message with the AI: she nods when a stage
 *   was found, and is puzzled when not.
 * - Stage found: "מה ה-AI הבין" and a list, one row per thing found: application, stage (mini path
 *   from the current stage to the new one), date and time, place, channel. Rows with nothing found are hidden.
 * - Stage not found (result.toStage is null): a red "לא הצלחנו להבין מה השתנה" and a manual stage choice.
 * Then a short quote of the message, a clear question ("לעדכן את <company> לשלב <stage>?") and three buttons:
 * "כן, לעדכן" (the only one that saves), "תיקון" (opens the stage choice and "החלפה" of the application)
 * and "ביטול". Nothing is ever saved without "כן, לעדכן".
 *
 * Props:
 * - result: { app, fromStage, toStage, when, pickedManually? } from detectUpdate
 * - text, channel: the message and where it came from
 * - onSave({ app, toStage, when }): "כן, לעדכן" – the parent saves, closes the window and shows "עודכן"
 * - onCancel(): "ביטול" – closes without saving
 * - onChangeApp(): "החלפה" on the application row while fixing – choose another application
 */
export default function UpdateSuggestion({ result, text, channel, onSave, onCancel, onChangeApp }) {
  const { app, fromStage, when } = result
  const unclear = result.toStage === null
  const [toStage, setToStage] = useState(result.toStage)
  // After a manual pick of the application the stage choice is open right away
  const [editing, setEditing] = useState(Boolean(result.pickedManually))


  const choosing = unclear || editing
  const ch = CHANNEL_OPTIONS.find((c) => c.id === channel)
  const whenParts = []
  if (when?.date) whenParts.push(`יום ${dayLetter(when.date)}', ${shortDate(when.date)}`)
  if (when?.time) whenParts.push(when.time)

  return (
    <div className="suggestion">
      <div className="suggestion-head">
        <Peep className="suggestion-peep" pose="read" face={unclear ? null : 'warm'} nod={!unclear} puzzled={unclear} />
        {unclear ? (
          <div className="suggestion-error" role="alert">
            <Icon name="alert" strokeWidth={1.8} />
            <p className="suggestion-error-title">לא הצלחנו להבין מה השתנה</p>
          </div>
        ) : (
          <h3 className="suggestion-found" id="suggestion-found-title">
            מה ה-AI הבין
          </h3>
        )}
      </div>

      <ul className="ai-list" aria-labelledby={unclear ? undefined : 'suggestion-found-title'}>
        <AiRow label="מועמדות">
          <span className="ai-row-value">
            {app.company}
            <span className="role-line">{app.role}</span>
          </span>
          {choosing && onChangeApp && (
            <button type="button" className="ai-row-action" onClick={onChangeApp}>
              החלפה
            </button>
          )}
        </AiRow>

        <AiRow label="שלב" wide>
          <StageTrack app={app} from={fromStage} to={toStage} />
          {choosing && (
            <div className="suggestion-pick">
              <p className="suggestion-pick-label" id="suggestion-pick-label">
                {unclear ? 'בחרי את השלב בעצמך' : 'לאיזה שלב לעדכן?'}
              </p>
              <StageChoice
                stages={stagesFrom(fromStage)}
                value={toStage}
                onChange={setToStage}
                labelledBy="suggestion-pick-label"
              />
            </div>
          )}
        </AiRow>

        {whenParts.length > 0 && (
          <AiRow label="מועד">
            <span className="ai-row-value">{whenParts.join(' · ')}</span>
          </AiRow>
        )}
        {when?.place && (
          <AiRow label="מקום">
            <span className="ai-row-value">{when.place}</span>
          </AiRow>
        )}
        {ch && (
          <AiRow label="ערוץ">
            <span className="ai-row-value">{ch.label}</span>
          </AiRow>
        )}
      </ul>

      {text.trim() && <blockquote className="suggestion-quote">{text.trim()}</blockquote>}

      {toStage && (
        <p className="suggestion-question">
          {toStage === fromStage ? (
            <>
              לשמור את העדכון ל-<strong>{app.company}</strong>? השלב יישאר <strong>{STAGE_LABELS[toStage]}</strong>.
            </>
          ) : (
            <>
              לעדכן את <strong>{app.company}</strong> לשלב <strong>{STAGE_LABELS[toStage]}</strong>?
            </>
          )}
        </p>
      )}

      <div className="suggestion-confirm">
        <Button disabled={!toStage} onClick={() => onSave({ app, toStage, when })} fullWidth>
          כן, לעדכן
        </Button>
        <div className="suggestion-confirm-more">
          {!choosing && (
            <Button variant="secondary" onClick={() => setEditing(true)}>
              תיקון
            </Button>
          )}
          <Button variant="secondary" onClick={onCancel}>
            ביטול
          </Button>
        </div>
      </div>
    </div>
  )
}

/* One row of "מה ה-AI הבין": label, value. wide: the content gets its own line (the stage path). */
function AiRow({ label, wide = false, children }) {
  return (
    <li className={`ai-row ${wide ? 'is-wide' : ''}`}>
      <span className="ai-row-label">{label}</span>
      <div className="ai-row-content">{children}</div>
    </li>
  )
}
/* ---------- Mini path: the 5 stages in a row ---------- */

// Passed stages are dark ("הושלם"). The line from the current stage to the new one fills in,
// always forward (a passed stage can't be chosen).
function StageTrack({ app, from, to }) {
  const a = STAGE_ORDER.indexOf(from)
  const b = to ? STAGE_ORDER.indexOf(to) : a
  const moved = b > a
  // A rejected application: the stages it really went through. Otherwise: all stages before the current one.
  const passed =
    from === 'rejected'
      ? new Set(app.history.map((entry) => entry.stage).filter((s) => s && s !== 'rejected'))
      : new Set(STAGE_ORDER.slice(0, a))

  return (
    <div className="stage-track">
      <span className="stage-track-road" aria-hidden="true">
        {from !== 'rejected' && a > 0 && (
          <span className="stage-track-done" style={{ '--track-span': a }} />
        )}
        {moved && (
          <span
            key={`${from}-${to}`}
            className="stage-track-fill"
            style={{ '--track-from': a, '--track-span': b - a }}
          />
        )}
      </span>
      <ol className="stage-track-stations" aria-label="שלבי המועמדות">
        {STAGE_ORDER.map((stage) => {
          const isNew = stage === to
          const isOld = stage === from && !isNew
          const isDone = passed.has(stage) && !isNew && !isOld
          const state = isNew ? 'is-new' : isOld ? 'is-old' : isDone ? 'is-done' : ''
          return (
            <li key={stage} className={`stage-track-station ${state}`}>
              <span className="stage-track-dot" aria-hidden="true" />
              <span className="stage-track-label">{STAGE_LABELS[stage]}</span>
              {isDone && <span className="visually-hidden"> (הושלם)</span>}
              {isOld && <span className="visually-hidden"> (שלב נוכחי)</span>}
              {isNew && <span className="visually-hidden">{moved ? ' (שלב חדש)' : ' (ללא שינוי)'}</span>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------- The stages that can be chosen, as tags ---------- */

function StageChoice({ stages, value, onChange, labelledBy }) {
  return (
    <div className="suggestion-stages" role="radiogroup" aria-labelledby={labelledBy}>
      {stages.map((stage) => (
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
