import Peep from '../Peep/Peep.jsx'
import { needsFollowUp, STAGE_LABELS } from '../../data/applications.js'
import { daysSince, daysText, isSameDay, relativeDay, timeAgo, timeOf } from '../../utils/dates.js'
import { dayScene } from './dayScene.js'
import './HomeScene.css'

const EVENT_LABELS = { interview: 'ראיון', screening: 'שיחה' }

// Short tips she gives when she is clicked, one after another
const TIPS = [
  'אחרי ראיון, הודעת תודה קצרה באותו יום עושה רושם.',
  'שבוע בלי תשובה? מותר לשאול בנימוס מה המצב.',
  'כדאי לשמור את מודעת המשרה. היא נעלמת בדיוק כשצריך אותה.',
  'לפני שיחה, שלוש דוגמאות מהעבודה שלך מספיקות.',
  'יום בלי עדכונים הוא גם יום. ממשיכות מחר.',
]

// What she says when a filter of a stage is chosen
const FILTER_LINES = {
  applied: 'עכשיו מחכים בסבלנות.',
  screening: 'כדאי להכין שתי שאלות.',
  interview: 'מחזיקה לך אצבעות.',
  offer: 'רגע לחגוג.',
  rejected: 'גם זה חלק מהדרך.',
}

// "איך את מרגישה היום?" – the three answers, each with a small face drawn in her line
const MOODS = [
  { id: 'tired', label: 'עייפה' },
  { id: 'ok', label: 'בסדר' },
  { id: 'energized', label: 'מלאת אנרגיה' },
]

// Her pose in each part of the day: stretching with coffee, working at the laptop, resting by a lamp
const PART_POSES = { morning: 'stretch', noon: 'read', evening: 'calm' }
const POSES = ['stretch', 'read', 'calm', 'jump', 'five']

function countText(n) {
  if (n === 0) return 'אין מועמדויות'
  return n === 1 ? 'מועמדות אחת' : `${n} מועמדויות`
}

// Her moment after an answer or a done task: the sentence (the pose is chosen below)
function momentText(moment, waitingCount) {
  if (moment === 'tired') return 'יום עייף? יש רק דבר אחד חשוב היום. את השאר נעשה מחר.'
  if (moment === 'ok') return 'יופי. בואי נעשה דבר אחד קטן ונמשיך.'
  if (moment === 'energized') {
    if (waitingCount === 0) return 'יאללה! זה יום טוב להוסיף מועמדות חדשה.'
    if (waitingCount === 1) return 'יאללה! יש מועמדות אחת שמחכה להודעה ממך.'
    return `יאללה! יש ${waitingCount} מועמדויות שמחכות להודעה ממך.`
  }
  if (moment === 'done') return 'כל הכבוד. צעד אחד קדימה.'
  return null
}

/** One short sentence about one application (the row under the mouse or the keyboard). */
function rowLine(app, now) {
  const event = app.nextEvent
  if (event && new Date(event.at) >= now) {
    const when = isSameDay(event.at, now) ? 'היום' : relativeDay(event.at)
    return `${app.company}? ה${EVENT_LABELS[event.type]} ${when} ב-${timeOf(event.at)}`
  }
  if (needsFollowUp(app, now)) return `${app.company} לא ענו כבר ${daysText(daysSince(app.updatedAt, now))}`
  if (app.stage === 'offer') return `${app.company} הציעו לך משרה. מגיע לך.`
  if (app.stage === 'rejected') return `${app.company} לא הפעם. ממשיכות.`
  return `${app.company}: ${STAGE_LABELS[app.stage]}, עודכן ${timeAgo(app.updatedAt, now)}`
}

/**
 * Home: the woman, big, in her scene next to the heading – the heart of the page.
 * - part: 'morning' | 'noon' | 'evening' – her pose and what is around her (a cup of coffee,
 *   the laptop, a lamp). In the evening she says it is enough for today; on an interview day she
 *   asks how it went, with "לעדכן" (onInterviewUpdate).
 * - mood: { asking, answered } – "איך את מרגישה היום?" with three answers (onMood); "לשנות"
 *   asks again (onAskAgain).
 * - moment: 'tired' | 'ok' | 'energized' | 'done' – her short reaction (a pose and a sentence);
 *   'done' (today's task) – a high five and a little confetti.
 * - focus: the application under the mouse or the keyboard – she looks at it and says a sentence
 *   about it, only while it is there. filter: { stage, count } – she straightens up and smiles.
 *   tip: she was clicked (onTip) – a short tip.
 * Her sentence, the answers and the buttons are plain text; the drawing is aria-hidden.
 */
export default function HomeScene({
  applications,
  now,
  part,
  mood = { asking: false, answered: false },
  onMood,
  onAskAgain,
  moment = null,
  waitingCount = 0,
  onInterviewUpdate,
  focus = null,
  filter = null,
  tip = null,
  onTip,
  className = '',
}) {
  const scene = dayScene(applications, now)
  // Evening on an interview day: the interview is over – how did it go?
  const askInterview = part === 'evening' && scene.kind === 'interview'

  let text = part === 'evening' ? 'מספיק להיום. עשית מספיק.' : scene.text
  if (askInterview) text = `איך היה הראיון ב-${scene.app.company}?`
  const asking = mood.asking && !focus && !moment
  if (focus) text = rowLine(focus, now)
  else if (moment) text = momentText(moment, waitingCount)
  else if (tip !== null) text = TIPS[tip % TIPS.length]
  else if (filter) text = `${countText(filter.count)} בשלב ${STAGE_LABELS[filter.stage]}. ${FILTER_LINES[filter.stage]}`
  else if (asking) text = 'איך את מרגישה היום?'

  let pose = PART_POSES[part]
  if (moment === 'tired') pose = 'calm'
  if (moment === 'energized') pose = 'jump'
  if (moment === 'done') pose = 'five'
  const showUpdate = askInterview && !focus && !moment && tip === null && !filter && !asking

  return (
    <div className={`home-scene is-${pose} is-${part} is-day-${scene.kind} ${className}`}>
      <div className="home-bubble-row">
        <div className="home-bubble">
          <p className="home-bubble-text" aria-live="polite">
            {text}
          </p>
          {asking && (
            <div className="home-moods" role="group" aria-label="איך את מרגישה היום?">
              {MOODS.map((m) => (
                <button key={m.id} type="button" className="home-mood" onClick={() => onMood(m.id)}>
                  <MoodFace mood={m.id} />
                  {m.label}
                </button>
              ))}
            </div>
          )}
          {showUpdate && (
            <button type="button" className="home-bubble-action" onClick={() => onInterviewUpdate(scene.app)}>
              לעדכן
            </button>
          )}
        </div>
        {!asking && mood.answered && (
          <button type="button" className="home-mood-change" onClick={onAskAgain} aria-label="לשנות את התשובה: איך את מרגישה היום">
            לשנות
          </button>
        )}
      </div>
      <div className="home-scene-stage">
        {part === 'evening' && <Lamp />}
        <button type="button" className="home-scene-peep-button" onClick={onTip} aria-label="טיפ קצר">
          <Peep
            className="home-scene-peep"
            pose={pose}
            poses={POSES}
            desk
            face={moment === 'ok' ? 'bright' : null}
            nod={moment === 'ok'}
            lifted={Boolean(filter) && !focus && !moment}
            look={focus ? 1 : 0}
            style={{ '--look-y': focus ? 1 : 0 }}
          />
          {moment === 'done' && <Confetti />}
        </button>
        <div className={`home-prop is-${scene.prop}`}>
          <div className="home-prop-screen">
            <span className="home-prop-title">{scene.title}</span>
            {scene.lines.filter(Boolean).map((line) => (
              <span key={line} className="home-prop-line">
                {line}
              </span>
            ))}
          </div>
          {scene.prop === 'laptop' && <span className="home-prop-base" aria-hidden="true" />}
        </div>
      </div>
    </div>
  )
}

/* A small face in her pen line, next to each answer (not an emoji) */
const FACE_LINES = {
  tired: 'M8.5 11 Q10 12 11.5 11 M14.5 11 Q16 12 17.5 11 M10 17.5 H16',
  ok: 'M9.5 10.5 V11.5 M16.5 10.5 V11.5 M9.5 16 Q13 18.5 16.5 16',
  energized: 'M8.5 11.5 Q10 9.5 11.5 11.5 M14.5 11.5 Q16 9.5 17.5 11.5 M8.5 15 Q13 21 17.5 15 Z',
}

function MoodFace({ mood }) {
  return (
    <svg className="home-mood-face" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
      <circle className="home-mood-head" cx="13" cy="13" r="10.5" />
      <path className="home-mood-line" d={FACE_LINES[mood]} />
    </svg>
  )
}

/* Evening: a small desk lamp next to her, its light on */
function Lamp() {
  return (
    <svg className="home-lamp" viewBox="0 0 70 110" aria-hidden="true" focusable="false">
      <circle className="home-lamp-glow" cx="30" cy="58" r="30" />
      <path className="home-lamp-ink" d="M18 106 H50 L46 100 H22 Z" />
      <path className="home-lamp-line" d="M34 100 L40 62 L22 38" />
      <path className="home-lamp-shade" d="M10 44 L26 24 L44 40 Z" />
      <path className="home-lamp-line" d="M22 46 L18 54" />
    </svg>
  )
}

/* A task done: small pieces of confetti in the palette's colors fly out around her */
const CONFETTI = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2
  return { x: Math.cos(angle), y: Math.sin(angle) - 0.4, r: (i * 47) % 180 }
})

function Confetti() {
  return (
    <span className="home-confetti" aria-hidden="true">
      {CONFETTI.map((c, i) => (
        <i key={i} style={{ '--cx': c.x.toFixed(2), '--cy': c.y.toFixed(2), '--cr': `${c.r}deg` }} />
      ))}
    </span>
  )
}
