import { useEffect, useRef, useState } from 'react'
import { STAGE_LABELS, STAGE_ORDER } from '../../data/applications.js'
import { dayLetter, shortDate } from '../../utils/dates.js'
import { CHANNEL_OPTIONS } from '../ChannelPicker/ChannelPicker.jsx'
import Button from '../Button/Button.jsx'
import Icon from '../Icon.jsx'
import './UpdateSuggestion.css'

// How long "נשמר" stays on screen before the window closes
const SAVED_MS = 1100

/**
 * The body of the update window after detection. Goes inside UpdateSheet.
 * - Stage found: "זיהינו עדכון", a mini path of the 5 stages (old stage dark, new stage pink),
 *   the details found in the text as small tags, a quote of the message, "אישור ושמירה" / "תיקון".
 * - Stage not found (result.toStage is null): a red "לא הצלחנו להבין מה השתנה" and a manual stage choice.
 * After saving it shows a green "נשמר" for a moment, then calls onDone.
 *
 * Props:
 * - result: { app, fromStage, toStage, when, pickedManually? } from detectUpdate
 * - text, channel: the message and where it came from
 * - onSave({ app, toStage, when }): saves right away; onDone(): called after "נשמר"
 * - onBack(): back to the message
 */
export default function UpdateSuggestion({ result, text, channel, onSave, onDone, onBack }) {
  const { app, fromStage, when } = result
  const unclear = result.toStage === null
  const [toStage, setToStage] = useState(result.toStage)
  // After a manual pick of the application the stage choice is open right away
  const [editing, setEditing] = useState(Boolean(result.pickedManually))
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function approve() {
    onSave({ app, toStage, when })
    setSaved(true)
    timer.current = setTimeout(onDone, SAVED_MS)
  }

  if (saved) {
    return (
      <div className="suggestion-saved" role="status">
        <span className="suggestion-saved-check" aria-hidden="true">
          <Icon name="check" strokeWidth={2.4} />
        </span>
        <p className="suggestion-saved-text">נשמר</p>
      </div>
    )
  }

  const choosing = unclear || editing

  return (
    <div className="suggestion">
      {unclear ? (
        <div className="suggestion-error" role="alert">
          <Icon name="alert" strokeWidth={1.8} />
          <p className="suggestion-error-title">לא הצלחנו להבין מה השתנה</p>
        </div>
      ) : (
        <p className="suggestion-found">
          <span className="suggestion-found-check" aria-hidden="true">
            <Icon name="check" strokeWidth={2.4} />
          </span>
          זיהינו עדכון
        </p>
      )}

      <StageTrack from={fromStage} to={toStage} />

      {choosing && (
        <div className="suggestion-pick">
          <p className="suggestion-pick-label" id="suggestion-pick-label">
            {unclear ? 'בחרי את השלב בעצמך' : 'לאיזה שלב לעדכן?'}
          </p>
          <StageChoice value={toStage} onChange={setToStage} labelledBy="suggestion-pick-label" />
        </div>
      )}

      {!unclear && <DetailTags when={when} channel={channel} />}

      {text.trim() && <blockquote className="suggestion-quote">{text.trim()}</blockquote>}

      <div className="suggestion-actions">
        {choosing ? (
          <Button variant="secondary" onClick={onBack}>
            חזרה להודעה
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setEditing(true)}>
            תיקון
          </Button>
        )}
        <Button disabled={!toStage} onClick={approve}>
          {unclear ? 'שמירה' : 'אישור ושמירה'}
        </Button>
      </div>
    </div>
  )
}

/* ---------- Mini path: the 5 stages in a row ---------- */

// The line between the old and the new stage fills in when the suggestion appears
function StageTrack({ from, to }) {
  const a = STAGE_ORDER.indexOf(from)
  const b = to ? STAGE_ORDER.indexOf(to) : a
  const moved = a !== b

  return (
    <div className="stage-track">
      <span className="stage-track-road" aria-hidden="true">
        {moved && (
          <span
            key={`${from}-${to}`}
            className={`stage-track-fill ${b > a ? 'is-forward' : 'is-back'}`}
            style={{ '--track-from': Math.min(a, b), '--track-span': Math.abs(b - a) }}
          />
        )}
      </span>
      <ol className="stage-track-stations" aria-label="שלבי המועמדות">
        {STAGE_ORDER.map((stage) => {
          const isNew = stage === to
          const isOld = stage === from && !isNew
          return (
            <li
              key={stage}
              className={`stage-track-station ${isNew ? 'is-new' : ''} ${isOld ? 'is-old' : ''}`}
              aria-current={isNew ? 'step' : undefined}
            >
              <span className="stage-track-dot" aria-hidden="true" />
              <span className="stage-track-label">{STAGE_LABELS[stage]}</span>
              {isOld && <span className="visually-hidden"> (שלב קודם)</span>}
              {isNew && <span className="visually-hidden">{moved ? ' (שלב חדש)' : ' (ללא שינוי)'}</span>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------- Details found in the text: date and time, place, channel ---------- */

function DetailTags({ when, channel }) {
  const tags = []
  if (when?.date || when?.time) {
    const parts = []
    if (when.date) parts.push(`יום ${dayLetter(when.date)}', ${shortDate(when.date)}`)
    if (when.time) parts.push(when.time)
    tags.push({ icon: 'calendar', label: parts.join(' · '), name: 'מועד' })
  }
  if (when?.place) tags.push({ icon: 'pin', label: when.place, name: 'מקום' })
  const ch = CHANNEL_OPTIONS.find((c) => c.id === channel)
  if (ch) tags.push({ icon: ch.icon, label: ch.label, name: 'ערוץ' })

  if (!tags.length) return null
  return (
    <ul className="suggestion-tags" aria-label="פרטים שזוהו">
      {tags.map((tag) => (
        <li key={tag.name} className="suggestion-tag">
          <Icon name={tag.icon} strokeWidth={1.8} />
          <span className="visually-hidden">{tag.name}: </span>
          {tag.label}
        </li>
      ))}
    </ul>
  )
}

/* ---------- The 5 stages as tags to pick from ---------- */

function StageChoice({ value, onChange, labelledBy }) {
  return (
    <div className="suggestion-stages" role="radiogroup" aria-labelledby={labelledBy}>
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
