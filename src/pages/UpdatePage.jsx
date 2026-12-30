import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getApplication } from '../data/applications.js'
import { useUpdateFlow } from '../hooks/useUpdateFlow.js'
import { cssTime, prefersReducedMotion } from '../utils/motion.js'
import Navbar from '../components/Navbar/Navbar.jsx'
import Button from '../components/Button/Button.jsx'
import { CHANNEL_OPTIONS, channelPlaceholder } from '../data/channels.js'
import UpdateSheet from '../components/UpdateSheet/UpdateSheet.jsx'
import UpdateSuggestion from '../components/UpdateSuggestion/UpdateSuggestion.jsx'
import PickApplication from '../components/PickApplication/PickApplication.jsx'
import Icon from '../components/Icon.jsx'
import ReadingLine from '../components/ReadingLine/ReadingLine.jsx'
import UpdateScene from '../components/UpdateScene/UpdateScene.jsx'
import FileDrop from '../components/FileDrop/FileDrop.jsx'
import Recorder from '../components/Recorder/Recorder.jsx'
import './UpdatePage.css'

const TITLE = 'זיהוי ועדכון'

// Sample messages to try the detection with (dummy content)
const SAMPLES = [
  { channel: 'whatsapp', text: 'היי, כאן יוסי מאלביט. שמחים לשלוח לך הצעת עבודה, הפרטים המלאים במייל.' },
  { channel: 'email', text: 'שלום מ-Fiverr, נשמח לקבוע איתך שיחת היכרות טלפונית השבוע.' },
  { channel: 'phone', text: 'דיברתי עם איתי ממאנדיי, הזמינו אותי לראיון במשרד ביום חמישי ב-11:00' },
]

// The three ways a message comes in
const METHODS = [
  { id: 'paste', label: 'להדביק' },
  { id: 'file', label: 'להעלות קובץ' },
  { id: 'record', label: 'להקליט' },
]

// DUMMY: what a file "says" when the AI reads it – a letter (PDF, Word) or a screenshot of a chat
const FILE_TEXTS = {
  pdf: 'היי, כאן יוסי מאלביט. שמחים לשלוח לך הצעת עבודה, הפרטים המלאים במייל.',
  word: 'היי, כאן יוסי מאלביט. שמחים לשלוח לך הצעת עבודה, הפרטים המלאים במייל.',
  image: 'שלום מ-Fiverr, נשמח לקבוע איתך שיחת היכרות טלפונית השבוע.',
}

// She explains the page in her bubble, one step at a time; each step marks its part of the page
const GUIDE = [
  { text: 'קודם מדביקים הודעה, מעלים קובץ, או מקליטים סיכום של שיחה.', part: 'box' },
  { text: 'ג׳ובטרק מזהה את החברה, השלב והמועד.', part: 'detect' },
  { text: 'בסוף את מאשרת, או מתקנת אם צריך.', part: 'approve' },
]
const GUIDE_SEEN = 'jobtrack-update-guide'

function guideSeen() {
  try {
    return localStorage.getItem(GUIDE_SEEN) === '1'
  } catch {
    return true
  }
}

function rememberGuide() {
  try {
    localStorage.setItem(GUIDE_SEEN, '1')
  } catch {
    // no storage: the explanation may show again next time
  }
}

/**
 * Update page: "מה קיבלת?" – the message box is the heart of the page, big. Three ways in (a demo,
 * no real AI, upload or speech to text): להדביק (a message from email, WhatsApp or a call),
 * להעלות קובץ (drag, choose or Ctrl+V a PDF, an image, a screenshot or Word – the AI "reads" it)
 * and להקליט (the microphone, asked for only on that click; after stopping, a sample transcript).
 * Next to the box she stands big and reacts to the way chosen; she explains the page herself in
 * her bubble, step by step, marking each part (on the first visit by herself, later with "?").
 * The confirm window always opens after detection: nothing is saved without "כן, לעדכן".
 * For one known application, the application page opens UpdateModal instead.
 */
export default function UpdatePage() {
  const navigate = useNavigate()
  const location = useLocation()
  // From the home screen ("איך היה הראיון ב-Wix?" → "לעדכן"): the application is already chosen
  const [presetId, setPresetId] = useState(location.state?.appId ?? null)
  const preset = presetId ? getApplication(presetId) : null
  const flow = useUpdateFlow({ app: preset })
  const [mail, setMail] = useState({ from: '', subject: '' })
  const [method, setMethod] = useState('paste')
  const [file, setFile] = useState(null)
  const [recorder, setRecorder] = useState('idle')
  const tabRefs = useRef([])
  const methodRefs = useRef([])
  const textRef = useRef(null)

  const isMail = flow.channel === 'email'
  const tabIndex = CHANNEL_OPTIONS.findIndex((c) => c.id === flow.channel)
  const methodIndex = METHODS.findIndex((m) => m.id === method)

  // Her explanation: by herself on the first visit, then only with "?"
  const [guide, setGuide] = useState(() => (guideSeen() ? null : 0)) // a step, GUIDE.length = "יאללה, נסי!"
  useEffect(() => {
    if (guide === 0) rememberGuide()
    if (guide === null || prefersReducedMotion()) return undefined
    const timer = setTimeout(
      () => setGuide((g) => (g === null ? null : g < GUIDE.length ? g + 1 : null)),
      cssTime('--update-guide-step'),
    )
    return () => clearTimeout(timer)
  }, [guide])
  // Once she starts (another way in, typing, a file, recording, detecting) the explanation steps aside
  const doing = `${method}|${file?.name ?? ''}|${flow.text}|${recorder}|${flow.loading}`
  const lastDoing = useRef(doing)
  useEffect(() => {
    if (lastDoing.current === doing) return
    lastDoing.current = doing
    setGuide(null)
  }, [doing])
  const marked = guide !== null && guide < GUIDE.length ? GUIDE[guide].part : null
  const ring = (part) => marked === part && <span className="update-guide-ring" aria-hidden="true" />

  // A screenshot pasted anywhere on the page (Ctrl+V) goes in as a file
  useEffect(() => {
    function onPaste(e) {
      const image = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'))
      if (!image || flow.loading) return
      e.preventDefault()
      setMethod('file')
      setFile({ name: image.name && image.name !== 'image.png' ? image.name : 'צילום מסך.png', size: image.size, kind: 'image' })
    }
    document.addEventListener('paste', onPaste)
    return () => document.removeEventListener('paste', onPaste)
  }, [flow.loading])

  // Arrow keys move between tabs (RTL: left = next)
  function arrowTabs(e, index, list, choose, refs) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (index + step + list.length) % list.length
    choose(list[next].id)
    refs.current[next]?.focus()
  }

  function submit(e) {
    e.preventDefault()
    if (method === 'file') {
      flow.setChannel(file.kind === 'image' ? 'whatsapp' : 'email')
      flow.detect(`${file.name}`, FILE_TEXTS[file.kind])
    } else {
      flow.detect(method === 'paste' && isMail ? `${mail.from}\n${mail.subject}` : '')
    }
  }

  const canDetect =
    method === 'file' ? Boolean(file) : method === 'record' ? recorder === 'done' && flow.text.trim() !== '' : true

  // What she says when she is not explaining: about the way chosen and what happens now
  let says
  if (flow.loading) says = method === 'file' ? `קוראת את ${file.name}…` : 'קוראת… עוד רגע.'
  else if (method === 'file') says = file ? `קיבלתי את ${file.name}. אפשר לזהות.` : 'העלי קובץ או צילום מסך, ואני אקרא אותו.'
  else if (method === 'record')
    says =
      recorder === 'recording'
        ? 'מקשיבה…'
        : recorder === 'done'
          ? 'רשמתי. אפשר לבדוק את הטקסט ולזהות.'
          : recorder === 'denied'
            ? 'לא הצלחתי לשמוע. אפשר גם לכתוב.'
            : 'ספרי לי בקול מה היה בשיחה.'
  else says = flow.text.trim() ? 'נראה טוב. עכשיו זיהוי ועדכון.' : 'הדביקי כאן הודעה ממייל, מוואטסאפ או משיחה.'
  if (guide !== null) says = guide < GUIDE.length ? GUIDE[guide].text : 'יאללה, נסי!'

  const bubble = (
    <>
      <p className="update-says" aria-live="polite">
        {says}
      </p>
      <div className="update-says-actions">
        {guide !== null && (
          <button
            type="button"
            className="update-says-button"
            onClick={() => setGuide(guide < GUIDE.length ? guide + 1 : null)}
          >
            {guide < GUIDE.length ? 'הבא' : 'סגירה'}
          </button>
        )}
        <button
          type="button"
          className="update-says-help"
          onClick={() => setGuide(0)}
          aria-label="איך זה עובד? הסבר קצר"
        >
          ?
        </button>
      </div>
    </>
  )

  return (
    <div className="update">
      <Navbar title={TITLE} />

      <header className="update-intro">
        <h1 className="update-title">מה קיבלת?</h1>
        <p className="update-subtitle">הודעה, קובץ או הקלטה – ונציע לאיזו מועמדות ולאיזה שלב זה שייך</p>
      </header>

      <div className="update-layout">
        <form className="update-card glass" onSubmit={submit}>
          {preset && (
            <p className="update-preset">
              <span>
                עדכון ל-<strong>{preset.company}</strong>
              </span>
              <button type="button" className="update-preset-clear" onClick={() => setPresetId(null)}>
                מועמדות אחרת
              </button>
            </p>
          )}

          <div className="update-methods" role="tablist" aria-label="איך להכניס את ההודעה">
            {METHODS.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => (methodRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`update-method-${m.id}`}
                aria-selected={method === m.id}
                aria-controls="update-method-panel"
                tabIndex={method === m.id ? 0 : -1}
                className={`update-method ${method === m.id ? 'is-active' : ''}`}
                onClick={() => setMethod(m.id)}
                onKeyDown={(e) => arrowTabs(e, methodIndex, METHODS, setMethod, methodRefs)}
                disabled={flow.loading}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div
            id="update-method-panel"
            role="tabpanel"
            aria-labelledby={`update-method-${method}`}
            className="update-box"
          >
            {ring('box')}
            {method === 'paste' && (
              <>
                <div className="update-tabs" role="tablist" aria-label="מאיפה ההודעה">
                  {CHANNEL_OPTIONS.map((c, i) => (
                    <button
                      key={c.id}
                      ref={(el) => (tabRefs.current[i] = el)}
                      type="button"
                      role="tab"
                      id={`update-tab-${c.id}`}
                      aria-selected={flow.channel === c.id}
                      aria-controls="update-panel"
                      tabIndex={flow.channel === c.id ? 0 : -1}
                      className={`update-tab ${flow.channel === c.id ? 'is-active' : ''}`}
                      onClick={() => flow.setChannel(c.id)}
                      onKeyDown={(e) => arrowTabs(e, tabIndex, CHANNEL_OPTIONS, flow.setChannel, tabRefs)}
                      disabled={flow.loading}
                    >
                      <Icon name={c.icon} strokeWidth={1.8} />
                      {c.label}
                    </button>
                  ))}
                </div>

                <div
                  id="update-panel"
                  role="tabpanel"
                  aria-labelledby={`update-tab-${flow.channel}`}
                  className={`update-compose is-${flow.channel}`}
                >
                  {isMail && (
                    <div className="update-mail-head">
                      <label className="update-mail-row">
                        <span className="update-mail-key">מאת</span>
                        <input
                          className="update-mail-input"
                          value={mail.from}
                          onChange={(e) => setMail({ ...mail, from: e.target.value })}
                          placeholder="למשל noa@wix.com"
                          disabled={flow.loading}
                        />
                      </label>
                      <label className="update-mail-row">
                        <span className="update-mail-key">נושא</span>
                        <input
                          className="update-mail-input"
                          value={mail.subject}
                          onChange={(e) => setMail({ ...mail, subject: e.target.value })}
                          placeholder="נושא המייל"
                          disabled={flow.loading}
                        />
                      </label>
                    </div>
                  )}
                  <textarea
                    ref={textRef}
                    className="update-text"
                    aria-label={isMail ? 'גוף המייל' : flow.channel === 'phone' ? 'סיכום השיחה' : 'ההודעה'}
                    placeholder={channelPlaceholder(flow.channel)}
                    value={flow.text}
                    onChange={(e) => flow.setText(e.target.value)}
                    disabled={flow.loading}
                  />
                  {flow.loading && <ReadingLine />}
                </div>
              </>
            )}

            {method === 'file' && (
              <FileDrop file={file} onFile={setFile} onClear={() => setFile(null)} loading={flow.loading} />
            )}

            {method === 'record' && (
              <div className="update-record">
                <Recorder
                  disabled={flow.loading}
                  onState={setRecorder}
                  onTranscript={(text) => {
                    flow.setChannel('phone')
                    flow.setText(text)
                  }}
                />
                {recorder === 'done' && (
                  <div className="update-compose is-phone">
                    <textarea
                      className="update-text is-transcript"
                      aria-label="מה נאמר בשיחה (מההקלטה)"
                      value={flow.text}
                      onChange={(e) => flow.setText(e.target.value)}
                      disabled={flow.loading}
                    />
                    {flow.loading && <ReadingLine />}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="update-card-foot">
            <p className="update-privacy">
              {ring('approve')}
              ההצעה נפתחת לאישור שלך. שום דבר לא נשמר בלי האישור שלך.
            </p>
            <span className="update-submit-wrap">
              {ring('detect')}
              <Button type="submit" variant="accent" loading={flow.loading} disabled={!canDetect} className="update-submit">
                {flow.loading ? 'מזהה' : 'זיהוי ועדכון'}
              </Button>
            </span>
          </div>
        </form>

        <aside className="update-side">
          {/* She stands next to the box, reacts to the way chosen and explains the page */}
          <UpdateScene method={method} text={flow.text} loading={flow.loading} recording={recorder === 'recording'}>
            {bubble}
          </UpdateScene>
          <SampleMessages
            onPick={(sample) => {
              setMethod('paste')
              flow.setChannel(sample.channel)
              flow.setText(sample.text)
              requestAnimationFrame(() => textRef.current?.focus())
            }}
            disabled={flow.loading}
          />
        </aside>
      </div>

      {flow.step === 'suggestion' && (
        <UpdateSheet
          app={flow.result.app}
          titleId="update-suggestion-title"
          onClose={flow.backToCompose}
        >
          <UpdateSuggestion
            key={flow.result.app.id}
            result={flow.result}
            text={flow.sent}
            channel={flow.channel}
            onCancel={flow.backToCompose}
            onChangeApp={flow.changeApp}
            onSave={(approved) => {
              const fromStage = flow.result.fromStage
              flow.save(approved)
              // The application's page shows "עודכן" and fills its path from the old stage to the new one
              navigate(`/applications/${approved.app.id}`, { state: { updated: true, fromStage } })
            }}
          />
        </UpdateSheet>
      )}

      {flow.step === 'error' && (
        <UpdateSheet
          title="לא מצאנו בהודעה שם של חברה"
          subtitle="בחרי לאיזו מועמדות היא שייכת"
          titleId="update-pick-title"
          onClose={flow.backToCompose}
        >
          <PickApplication text={flow.sent} onPick={flow.pick} onBack={flow.backToCompose} />
        </UpdateSheet>
      )}

      {/* "החלפה" on the application row: pick another application for the same message */}
      {flow.step === 'pick' && (
        <UpdateSheet
          title="לאיזו מועמדות זה שייך?"
          subtitle="בחרי מועמדות אחרת להודעה"
          titleId="update-pick-title"
          icon="briefcase"
          onClose={flow.backToSuggestion}
        >
          <PickApplication
            text={flow.sent}
            current={flow.result.app.id}
            onPick={flow.pick}
            onBack={flow.backToSuggestion}
            backLabel="חזרה להצעה"
          />
        </UpdateSheet>
      )}
    </div>
  )
}

/* ---------- "נסי עם הודעה לדוגמה": fills the text box ---------- */

function SampleMessages({ onPick, disabled }) {
  return (
    <section className="update-samples glass" aria-labelledby="update-samples-title">
      <h2 id="update-samples-title" className="update-aside-title">
        אין הודעה כרגע? נסי דוגמה
      </h2>
      <ul className="update-samples-list">
        {SAMPLES.map((sample) => {
          const channel = CHANNEL_OPTIONS.find((c) => c.id === sample.channel)
          return (
            <li key={sample.text}>
              <button type="button" className="update-sample" onClick={() => onPick(sample)} disabled={disabled}>
                <span className="update-sample-icon" aria-hidden="true">
                  <Icon name={channel.icon} strokeWidth={1.8} />
                </span>
                <span className="update-sample-text">
                  <span className="update-sample-channel">{channel.label}</span>
                  <span className="update-sample-message">{sample.text}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
