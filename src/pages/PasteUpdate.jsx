import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CHANNELS, STAGES, stageLabel } from '../data/mockData.js'
import { useJobs } from '../context/JobsContext.jsx'
import { formatDate, today } from '../utils/format.js'
import Icon from '../components/Icon.jsx'
import ChannelIcon from '../components/ChannelIcon.jsx'

// ניתוח מדומה – יוחלף בהמשך בקריאה ל-AI.
// מנחש חברה לפי שם החברה / איש הקשר שמופיע בטקסט, ושלב לפי מילות מפתח.
function mockAnalyze(text, channel, applications, preferredId) {
  const lower = text.toLowerCase()
  const match =
    applications.find((a) => lower.includes(a.company.toLowerCase())) ||
    applications.find((a) => a.contact?.name && text.includes(a.contact.name.split(' ')[0])) ||
    applications.find((a) => a.id === preferredId) ||
    applications[0]

  let stage = match.stage
  if (/לצערנו|מועמדים אחרים|לא נמשיך|לא נתקדם/.test(text)) stage = 'rejected'
  else if (/הצעה|הצעת עבודה|חוזה/.test(text)) stage = 'offer'
  // "שיחה" נבדק לפני "ראיון", כי "לתאם שיחת היכרות" כולל גם את "לתאם"
  else if (/שיחת היכרות|שיחת סינון|שיחה ראשונית|שיחה טלפונית|שיחת טלפון/.test(text)) stage = 'screening'
  else if (/ראיון|לתאם|פגישה/.test(text)) stage = 'interview'

  const clean = text.trim().replace(/\s+/g, ' ')
  const summary = clean.length > 120 ? clean.slice(0, 120) + '…' : clean

  return { appId: match.id, stage, date: today(), channel, summary }
}

export default function PasteUpdate() {
  const { applications, applyUpdate } = useJobs()
  const [params] = useSearchParams()
  const preferredId = params.get('app')

  const [text, setText] = useState('')
  const [channel, setChannel] = useState('email')
  const [suggestion, setSuggestion] = useState(null)
  const [editing, setEditing] = useState(false)
  const [doneId, setDoneId] = useState(null)
  const suggestionRef = useRef(null)

  // במובייל ההצעה מופיעה מתחת לקפל – גוללים אליה
  const hasSuggestion = Boolean(suggestion)
  useEffect(() => {
    if (hasSuggestion) suggestionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hasSuggestion])

  const analyze = () => {
    setSuggestion(mockAnalyze(text, channel, applications, preferredId))
    setEditing(false)
    setDoneId(null)
  }

  const confirm = () => {
    const { appId, stage, date, channel: ch, summary } = suggestion
    applyUpdate(appId, { stage, event: { date, channel: ch, summary } })
    setDoneId(appId)
    setSuggestion(null)
    setText('')
  }

  const setField = (field) => (e) => setSuggestion({ ...suggestion, [field]: e.target.value })

  const targetApp = suggestion && applications.find((a) => a.id === suggestion.appId)

  return (
    <section>
      <h1 className="page-title">מה חדש?</h1>
      <p className="muted">מייל, הודעת וואטסאפ או סיכום של שיחה – להדביק כאן, ואני אסדר.</p>

      {doneId && (
        <div className="card success">
          <span className="success-icon"><Icon name="check" size={18} strokeWidth={2} /></span>
          <span>העדכון נשמר במסלול.</span>
          <Link to={`/applications/${doneId}`}>למסך המועמדות</Link>
        </div>
      )}

      <div className="paste-box">
        <div className="channel-picker" role="radiogroup" aria-label="ערוץ">
          {['email', 'whatsapp', 'phone'].map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={channel === c}
              className={`chip chip-channel tone-${c} ${channel === c ? 'active' : ''}`}
              onClick={() => setChannel(c)}
            >
              <Icon name={CHANNELS[c].icon} size={17} /> {CHANNELS[c].label}
            </button>
          ))}
        </div>

        <div className="bubble">
          <textarea
            rows={6}
            aria-label="תוכן ההודעה"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="לדוגמה: היי, כאן יוסי מאלביט. נשמח לתאם איתך ראיון שני ביום ראשון הקרוב..."
          />
        </div>

        <button className="btn btn-primary btn-block" disabled={!text.trim()} onClick={analyze}>
          <Icon name="sparkle" size={18} /> סדרי לי את זה
        </button>
      </div>

      {suggestion && (
        <div className="card suggestion" ref={suggestionRef}>
          <div className="suggestion-head">
            <span className="suggestion-icon"><Icon name="sparkle" size={18} /></span>
            <h2 className="section-title no-margin">זיהיתי את זה</h2>
          </div>

          {!editing ? (
            <dl className="suggestion-list">
              <dt>מועמדות</dt>
              <dd><strong>{targetApp?.company}</strong> · {targetApp?.role}</dd>
              <dt>שלב</dt>
              <dd className="stage-change">
                <span className={`badge tone-${targetApp?.stage}`}>{stageLabel(targetApp?.stage)}</span>
                {suggestion.stage !== targetApp?.stage && (
                  <>
                    <Icon name="forward" size={16} />
                    <span className={`badge tone-${suggestion.stage}`}>{stageLabel(suggestion.stage)}</span>
                  </>
                )}
              </dd>
              <dt>אירוע חדש</dt>
              <dd className="suggestion-event">
                <ChannelIcon channel={suggestion.channel} size="sm" />
                <span>
                  <span className="muted small">{formatDate(suggestion.date)}</span>
                  <br />
                  {suggestion.summary}
                </span>
              </dd>
            </dl>
          ) : (
            <div className="form">
              <label>
                מועמדות
                <select value={suggestion.appId} onChange={setField('appId')}>
                  {applications.map((a) => (
                    <option key={a.id} value={a.id}>{a.company} – {a.role}</option>
                  ))}
                </select>
              </label>
              <div className="form-row">
                <label>
                  שלב
                  <select value={suggestion.stage} onChange={setField('stage')}>
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </label>
                <label>
                  תאריך
                  <input type="date" value={suggestion.date} onChange={setField('date')} />
                </label>
              </div>
              <label>
                סיכום
                <textarea rows={3} value={suggestion.summary} onChange={setField('summary')} />
              </label>
            </div>
          )}

          <div className="actions">
            <button className="btn btn-primary" onClick={confirm} disabled={!suggestion.summary.trim()}>
              <Icon name="check" size={18} strokeWidth={2} /> אישור
            </button>
            {!editing && (
              <button className="btn btn-secondary" onClick={() => setEditing(true)}>
                <Icon name="edit" size={18} /> תיקון
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
