import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { STAGES } from '../data/mockData.js'
import { useJobs } from '../context/JobsContext.jsx'
import { today } from '../utils/format.js'

export default function NewApplication() {
  const { addApplication } = useJobs()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    company: '',
    role: '',
    appliedDate: today(),
    stage: 'applied',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
  })

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const id = addApplication({
      company: form.company.trim(),
      role: form.role.trim(),
      appliedDate: form.appliedDate,
      stage: form.stage,
      contact: {
        name: form.contactName.trim(),
        phone: form.contactPhone.trim(),
        email: form.contactEmail.trim(),
      },
    })
    navigate(`/applications/${id}`)
  }

  return (
    <section>
      <h1 className="page-title">מועמדות חדשה</h1>
      <form className="card form" onSubmit={onSubmit}>
        <label>
          חברה *
          <input required value={form.company} onChange={set('company')} placeholder="לדוגמה: Wix" />
        </label>
        <label>
          תפקיד *
          <input required value={form.role} onChange={set('role')} placeholder="לדוגמה: מפתחת Frontend" />
        </label>
        <div className="form-row">
          <label>
            תאריך הגשה
            <input type="date" value={form.appliedDate} onChange={set('appliedDate')} />
          </label>
          <label>
            שלב
            <select value={form.stage} onChange={set('stage')}>
              {STAGES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>

        <fieldset>
          <legend>איש קשר</legend>
          <label>
            שם
            <input value={form.contactName} onChange={set('contactName')} />
          </label>
          <label>
            טלפון
            <input type="tel" dir="ltr" value={form.contactPhone} onChange={set('contactPhone')} />
          </label>
          <label>
            מייל
            <input type="email" dir="ltr" value={form.contactEmail} onChange={set('contactEmail')} />
          </label>
        </fieldset>

        <button type="submit" className="btn btn-primary btn-block">הוספה למסלול</button>
      </form>
    </section>
  )
}
