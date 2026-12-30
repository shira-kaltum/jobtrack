import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { applications, STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import { fullDate } from '../utils/dates.js'
import { useIsDesktop, useMediaQuery } from '../hooks/useMediaQuery.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import StageTag from '../components/StageTag/StageTag.jsx'
import ContactFields from '../components/ContactFields/ContactFields.jsx'
import { contactErrors } from '../utils/contact.js'
import Icon from '../components/Icon.jsx'
import WritingDesk from '../components/WritingDesk/WritingDesk.jsx'
import './AddApplicationPage.css'

// Same as --motion-duration in globals.css
const MOTION_MS = 300
// After saving: her moment (the notebook closes, "נשמר. עוד צעד בדרך.") before the home screen
const SAVED_MS = 1800

const STEPS = [
  {
    label: 'החברה',
    title: 'באיזו חברה מדובר?',
    tip: 'כדאי לכתוב את השם כמו שהחברה כותבת אותו, כך יהיה קל לזהות אותה בהודעות שיגיעו.',
    required: { company: 'לאיזו חברה שלחת?' },
  },
  {
    label: 'תפקיד ומקור',
    title: 'איזה תפקיד, ומאיפה הגעת אליו?',
    tip: 'כדאי לשמור בצד את הקישור למודעה: משרות נמחקות מהאתרים אחרי זמן מה.',
    required: { role: 'לאיזה תפקיד?', appliedDate: 'מתי שלחת?' },
  },
  {
    label: 'שלב',
    title: 'איפה זה עומד עכשיו?',
    tip: 'הגשת היום? השלב הוא "הוגש". אם כבר דיברו איתך, בחרי את השלב שהגעת אליו.',
    required: {},
  },
  {
    label: 'איש קשר',
    title: 'יש איש קשר?',
    tip: 'טלפון או מייל של איש הקשר יעזרו לך לחזור אליו מהר, ישר ממסך המועמדות.',
    required: {},
  },
]

// Today as YYYY-MM-DD (local time), for the date input
function todayValue() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/**
 * New application, step by step: החברה → תפקיד ומקור → שלב → איש קשר.
 * DUMMY: nothing is saved – the last step just goes to /home.
 */
export default function AddApplicationPage() {
  const navigate = useNavigate()
  const isDesktop = useIsDesktop()
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  const [values, setValues] = useState({
    company: '',
    role: '',
    source: '',
    appliedDate: todayValue(),
    stage: 'applied',
    contact: { name: '', phone: '', email: '' },
  })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(null) // 'next' | 'prev' – null before the first move
  const [leaving, setLeaving] = useState(null) // the panel sliding out: { index, direction }
  const leaveTimer = useRef(null)
  const [saved, setSaved] = useState(false)
  const savedTimer = useRef(null)

  // The first field of each step, focused when the step opens
  const firstField = useRef(null)
  const fieldRefs = {
    company: useRef(null),
    role: useRef(null),
    appliedDate: useRef(null),
    phone: useRef(null),
    email: useRef(null),
  }

  useEffect(
    () => () => {
      clearTimeout(leaveTimer.current)
      clearTimeout(savedTimer.current)
    },
    [],
  )

  // After moving to another step: focus its first field (not on the first render)
  useEffect(() => {
    if (direction) firstField.current?.focus({ preventScroll: true })
  }, [step, direction])

  const isLast = step === STEPS.length - 1

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const setContact = (name, value) => {
    setValues((v) => ({ ...v, contact: { ...v.contact, [name]: value } }))
    if (errors.contact?.[name]) setErrors((err) => ({ ...err, contact: { ...err.contact, [name]: undefined } }))
  }

  const field = (name) => ({
    name,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    error: errors[name],
  })

  function goTo(next) {
    const dir = next > step ? 'next' : 'prev'
    setDirection(dir)
    if (!reduceMotion) {
      setLeaving({ index: step, direction: dir })
      clearTimeout(leaveTimer.current)
      leaveTimer.current = setTimeout(() => setLeaving(null), MOTION_MS + 50)
    }
    setStep(next)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (saved) return
    const required = STEPS[step].required
    const found = {}
    for (const [name, message] of Object.entries(required)) {
      if (!values[name].trim()) found[name] = message
    }
    // The contact is optional, but a filled phone or email must look right
    const contact = isLast ? contactErrors(values.contact) : {}
    setErrors({ ...found, contact })

    const firstInvalid = [...Object.keys(required), 'phone', 'email'].find((name) => found[name] || contact[name])
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    if (isLast) {
      // DUMMY: nothing is saved. She closes her notebook and smiles, then the home screen opens.
      setSaved(true)
      savedTimer.current = setTimeout(() => navigate('/home'), SAVED_MS)
    } else goTo(step + 1)
  }

  // The questions of one step. `active` is false for the panel that is sliding out.
  function renderStep(index, active) {
    const refFor = (name, first = false) => {
      if (!active) return undefined
      return (el) => {
        if (fieldRefs[name]) fieldRefs[name].current = el
        if (first) firstField.current = el
      }
    }

    switch (index) {
      case 0:
        return <FormField label="שם החברה" {...field('company')} ref={refFor('company', true)} required />
      case 1:
        return (
          <>
            <FormField label="תפקיד" {...field('role')} ref={refFor('role', true)} required />
            <div className="wizard-row">
              <FormField label="מקור" {...field('source')} placeholder="למשל לינקדאין" />
              <FormField
                label="תאריך הגשה"
                type="date"
                {...field('appliedDate')}
                ref={refFor('appliedDate')}
                required
              />
            </div>
          </>
        )
      case 2:
        return (
          <div className="wizard-stages" role="radiogroup" aria-label="שלב נוכחי">
            {STAGE_ORDER.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={values.stage === s}
                className={`wizard-stage ${values.stage === s ? 'is-active' : ''}`}
                onClick={() => set('stage', s)}
                ref={values.stage === s ? refFor('stage', true) : undefined}
              >
                {STAGE_LABELS[s]}
              </button>
            ))}
          </div>
        )
      default:
        return (
          <>
            <ContactFields
              values={values.contact}
              errors={errors.contact}
              onChange={setContact}
              refs={{ name: refFor('name', true), phone: refFor('phone'), email: refFor('email') }}
            />
            <p className="wizard-hint">רצוי, אבל אפשר להשאיר ריק ולשמור.</p>
          </>
        )
    }
  }

  const panel = (index, active, className) => (
    <div
      key={`${index}-${active ? 'in' : 'out'}`}
      className={`wizard-panel ${className}`}
      aria-hidden={active ? undefined : true}
      inert={active ? undefined : ''}
    >
      <p className="wizard-count">
        שלב {index + 1} מתוך {STEPS.length}
      </p>
      <h2 className="wizard-title">{STEPS[index].title}</h2>
      <div className="wizard-fields">{renderStep(index, active)}</div>
    </div>
  )

  return (
    <div className="wizard">
      <Navbar title="מועמדות חדשה" />

      <header className="wizard-intro">
        <h1 className="wizard-heading">יש! עוד הזדמנות בדרך.</h1>
        <p className="wizard-subline">כמה פרטים, וזה אצלך.</p>
      </header>

      {!isDesktop && <StepPath current={step} />}

      {!isDesktop && <WritingDesk className="wizard-writing" lines={notebookLines(values)} saved={saved} />}

      <div className="wizard-layout">
        <div className="wizard-main">
          {isDesktop && <StepPath current={step} />}
          <form className="wizard-card glass" onSubmit={handleSubmit} noValidate>
            <div className="wizard-panels">
              {leaving && panel(leaving.index, false, `leave-${leaving.direction}`)}
              {panel(step, true, direction && !reduceMotion ? `enter-${direction}` : '')}
            </div>

            <div className={`wizard-actions ${step === 0 ? 'is-first' : ''}`}>
              {step > 0 && (
                <Button variant="secondary" onClick={() => goTo(step - 1)}>
                  חזרה
                </Button>
              )}
              <Button type="submit" disabled={saved}>
                {isLast ? 'שמירת מועמדות' : 'הבא'}
              </Button>
            </div>
          </form>

          {/* A short tip for the current step */}
          <p className="wizard-tip">
            <span>
              <strong className="wizard-tip-label">טיפ: </strong>
              {STEPS[step].tip}
            </span>
          </p>
        </div>

        {isDesktop && (
          <div className="wizard-side">
            <NewCardPreview values={values} />
            <WritingDesk className="wizard-side-desk" lines={notebookLines(values)} saved={saved} />
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Progress path ---------- */

function StepPath({ current }) {
  const progress = current / (STEPS.length - 1)

  return (
    <div className="step-path">
      <span className="step-path-road" aria-hidden="true">
        <span className="step-path-fill" style={{ transform: `scaleX(${progress})` }} />
      </span>
      <ol className="step-path-stations" aria-label="שלבי ההוספה">
      {STEPS.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'future'
        return (
          <li key={s.label} className={`step-path-station is-${state}`} aria-current={i === current ? 'step' : undefined}>
            <span className="step-path-dot" aria-hidden="true">
              {i + 1}
            </span>
            <span className="step-path-label">
              {s.label}
              {state === 'done' && <span className="visually-hidden"> (הושלם)</span>}
            </span>
          </li>
        )
      })}
      </ol>
    </div>
  )
}

/* ---------- Desktop: the new card, live ---------- */

// The new application as it will look in the list, filling in while the form is filled; under it
// an encouraging line with its real number
function NewCardPreview({ values }) {
  const company = values.company.trim()
  const role = values.role.trim()
  return (
    <section className="wizard-preview" aria-labelledby="wizard-preview-title">
      <h2 id="wizard-preview-title" className="wizard-preview-title">
        ככה היא תיראה ברשימה
      </h2>
      <div className="wizard-preview-card">
        <CompanyLogo company={company || '?'} />
        <span className="wizard-preview-text">
          <span className={`wizard-preview-company ${company ? '' : 'is-empty'}`}>{company || 'שם החברה'}</span>
          <span className="wizard-preview-role">{role || 'התפקיד'}</span>
        </span>
        <StageTag stage={values.stage} />
      </div>
      <p className="wizard-preview-note">
        זו תהיה המועמדות ה-{applications.length + 1} שלך. כל אחת מקרבת אותך.
      </p>
    </section>
  )
}

/* ---------- Her notebook ---------- */

// What she writes in her notebook: one short line for each filled field
function notebookLines(values) {
  const c = values.contact
  const lines = [
    { key: 'company', text: values.company.trim() },
    { key: 'role', text: values.role.trim() },
    { key: 'source', text: values.source.trim() && `דרך ${values.source.trim()}` },
    { key: 'date', text: values.company.trim() && values.appliedDate && `נשלח ${fullDate(values.appliedDate)}` },
    { key: 'stage', text: values.company.trim() && `שלב: ${STAGE_LABELS[values.stage]}` },
    { key: 'contact', text: [c.name, c.phone, c.email].map((s) => s.trim()).filter(Boolean).join(', ') },
  ]
  return lines.filter((l) => l.text)
}
