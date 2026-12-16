import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { STAGE_LABELS, STAGE_ORDER } from '../data/applications.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import './AddApplicationPage.css'

// Today as YYYY-MM-DD (local time), for the date input
function todayValue() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const REQUIRED = {
  company: 'צריך למלא את שם החברה',
  role: 'צריך למלא את התפקיד',
  appliedDate: 'צריך לבחור תאריך הגשה',
}

/**
 * New application form. DUMMY: nothing is saved – a valid form just goes to /home.
 */
export default function AddApplicationPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState({
    company: '',
    role: '',
    source: '',
    appliedDate: todayValue(),
    contact: '',
  })
  const [stage, setStage] = useState('applied')
  const [errors, setErrors] = useState({})
  const fieldRefs = { company: useRef(null), role: useRef(null), appliedDate: useRef(null) }

  // Updates a field and clears its error once the user fixes it
  const field = (name) => ({
    name,
    value: values[name],
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }))
      if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    for (const [name, message] of Object.entries(REQUIRED)) {
      if (!values[name].trim()) found[name] = message
    }
    setErrors(found)

    const firstInvalid = Object.keys(REQUIRED).find((name) => found[name])
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }
    navigate('/home')
  }

  return (
    <div className="add">
      <Navbar title="מועמדות חדשה" />

      <div className="add-card">
        <div className="add-banner">
          <span className="add-banner-shape" aria-hidden="true" />
          <h2 className="add-banner-title">
            עוד תחנה
            <br />
            במסלול
          </h2>
        </div>

        <form className="add-form" onSubmit={handleSubmit} noValidate>
          <FormField label="שם החברה" {...field('company')} error={errors.company} ref={fieldRefs.company} required />
          <FormField label="תפקיד" {...field('role')} error={errors.role} ref={fieldRefs.role} required />

          <div className="add-row">
            <FormField label="מקור" {...field('source')} placeholder="למשל לינקדאין" />
            <FormField
              label="תאריך הגשה"
              type="date"
              {...field('appliedDate')}
              error={errors.appliedDate}
              ref={fieldRefs.appliedDate}
              required
            />
          </div>

          <fieldset className="add-stages">
            <legend className="add-stages-label">שלב נוכחי</legend>
            <div className="add-stages-list" role="radiogroup" aria-label="שלב נוכחי">
              {STAGE_ORDER.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={stage === s}
                  className={`add-stage ${stage === s ? 'is-active' : ''}`}
                  onClick={() => setStage(s)}
                >
                  {STAGE_LABELS[s]}
                </button>
              ))}
            </div>
          </fieldset>

          <FormField label="איש קשר (רצוי)" {...field('contact')} placeholder="שם, טלפון או מייל" />

          <Button type="submit" fullWidth className="add-submit">
            שמירת מועמדות
          </Button>
        </form>
      </div>
    </div>
  )
}
