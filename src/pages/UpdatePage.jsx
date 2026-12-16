import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { applications, applyUpdate, getApplication, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import { detectUpdate } from '../utils/detectUpdate.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import './UpdatePage.css'

const TITLE = 'זיהוי ועדכון'
const LOADING_MS = 1200

const CHANNELS = [
  { id: 'email', label: 'מייל', icon: 'mail', placeholder: 'הדביקי כאן את המייל מהמעסיק' },
  { id: 'whatsapp', label: 'וואטסאפ', icon: 'chat', placeholder: 'הדביקי כאן את ההודעה מהוואטסאפ' },
  { id: 'phone', label: 'שיחה', icon: 'phone', placeholder: 'כתבי מה נאמר בשיחה' },
]

/**
 * Steps: compose → loading → suggestion (company found) or error (no company → pick manually → suggestion).
 * The "AI" is a dummy (utils/detectUpdate.js). Saving is in memory only.
 */
export default function UpdatePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  // Coming from "עדכון שלב" on an application page: use it when the text names no company
  const fromApp = getApplication(searchParams.get('app'))

  const [channel, setChannel] = useState('whatsapp')
  const [text, setText] = useState('')
  const [step, setStep] = useState('compose') // compose | loading | error | suggestion
  const [result, setResult] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function handleDetect(e) {
    e.preventDefault()
    if (!text.trim()) return
    setStep('loading')
    timer.current = setTimeout(() => {
      const found = detectUpdate(text, fromApp)
      if (found.app) {
        setResult(found)
        setStep('suggestion')
      } else {
        setStep('error')
      }
    }, LOADING_MS)
  }

  function handlePicked(app) {
    setResult({ ...detectUpdate(text, app), pickedManually: true })
    setStep('suggestion')
  }

  function handleSave({ app, toStage, when }) {
    const hasEvent = when?.date && when?.time && (toStage === 'interview' || toStage === 'screening')
    applyUpdate(app.id, {
      stage: toStage,
      channel,
      text: text.trim(),
      event: hasEvent ? { type: toStage, at: when.date.toISOString(), location: when.place ?? '' } : undefined,
    })
    navigate(`/applications/${app.id}`)
  }

  if (step === 'error') {
    return (
      <div className="update">
        <div className="pick">
          <Navbar title={TITLE} />
          <PickApplication text={text} onPick={handlePicked} />
        </div>
      </div>
    )
  }

  const loading = step === 'loading'
  const current = CHANNELS.find((c) => c.id === channel)

  return (
    <div className="update">
      <section className="update-hero">
        <span className="update-hero-shape" aria-hidden="true" />
        <Navbar title={TITLE} />
        <h2 className="update-title">מה קרה בחיפוש?</h2>
        <p className="update-subtitle">הדביקי הודעה או כתבי מה נאמר בשיחה</p>

        <div className="update-channels" role="radiogroup" aria-label="ערוץ">
          {CHANNELS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={channel === c.id}
              className={`update-channel ${channel === c.id ? 'is-active' : ''}`}
              onClick={() => setChannel(c.id)}
              disabled={loading}
            >
              <Icon name={c.icon} strokeWidth={1.8} />
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <form className="update-form" onSubmit={handleDetect}>
        <textarea
          className="update-text glass"
          aria-label="ההודעה"
          placeholder={current.placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
        />
        <p className="update-note">ה-AI רק מציע. שום דבר לא נשמר בלי האישור שלך.</p>

        <Button
          type="submit"
          variant="accent"
          fullWidth
          disabled={!text.trim() || loading}
          aria-busy={loading}
          icon={loading ? <span className="update-spinner" aria-hidden="true" /> : null}
          className="update-submit"
        >
          {loading ? 'מזהה…' : 'זיהוי ועדכון'}
        </Button>
      </form>

      {step === 'suggestion' && result && (
        <SuggestionSheet
          result={result}
          onSave={handleSave}
          onBack={() => setStep('compose')}
        />
      )}
    </div>
  )
}

/* ---------- Suggestion: bottom sheet (mobile) / dialog (desktop) ---------- */

function SuggestionSheet({ result, onSave, onBack }) {
  const { app, fromStage, when } = result
  const [toStage, setToStage] = useState(result.toStage)
  // After a manual pick ("המשך לבחירת שלב") the stage choice is open right away
  const [editing, setEditing] = useState(Boolean(result.pickedManually))
  const titleRef = useRef(null)
  const onBackRef = useRef(onBack)
  onBackRef.current = onBack

  // Once, when the sheet opens: focus the title; Escape goes back to the message
  useEffect(() => {
    titleRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onBackRef.current()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="sheet-overlay" onClick={onBack}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="sheet-handle" aria-hidden="true" />

        <div className="sheet-head">
          <span className="sheet-check" aria-hidden="true">
            <Icon name="check" strokeWidth={2} />
          </span>
          <h2 id="sheet-title" className="sheet-title" tabIndex={-1} ref={titleRef}>
            זיהינו עדכון
          </h2>
        </div>

        <dl className="sheet-details glass">
          <div className="sheet-row">
            <dt>מועמדות</dt>
            <dd>
              {app.company} · {app.role}
            </dd>
          </div>

          <div className="sheet-row">
            <dt>שלב חדש</dt>
            <dd>
              {editing ? (
                <div className="sheet-stages" role="radiogroup" aria-label="בחירת שלב">
                  {STAGE_ORDER.map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      role="radio"
                      aria-checked={toStage === stage}
                      className={`sheet-stage ${toStage === stage ? 'is-active' : ''}`}
                      onClick={() => setToStage(stage)}
                    >
                      {STAGE_LABELS[stage]}
                    </button>
                  ))}
                </div>
              ) : toStage === fromStage ? (
                <span className="sheet-stage-change">
                  <StageTag stage={toStage} /> <span className="sheet-muted">ללא שינוי</span>
                </span>
              ) : (
                <span className="sheet-stage-change">
                  {/* The old stage is shown in neutral grey, as in the design */}
                  <StageTag stage="rejected">{STAGE_LABELS[fromStage]}</StageTag>
                  <Icon name="chevronLeft" strokeWidth={2} />
                  <StageTag stage={toStage} />
                </span>
              )}
            </dd>
          </div>

          {when && (
            <div className="sheet-row sheet-row-when">
              <Icon name="calendar" strokeWidth={1.8} />
              <div>
                <dt>מועד</dt>
                <dd>{when.label}</dd>
              </div>
            </div>
          )}
        </dl>

        <p className="sheet-note">ההודעה המקורית תישמר בהיסטוריה של המועמדות.</p>

        <div className="sheet-actions">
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
