import Peep from '../Peep/Peep.jsx'
import { needsFollowUp, STAGE_LABELS } from '../../data/applications.js'
import { daysSince, daysText, isSameDay, relativeDay, timeAgo, timeOf, timeRange } from '../../utils/dates.js'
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

function countText(n) {
  if (n === 0) return 'אין מועמדויות'
  return n === 1 ? 'מועמדות אחת' : `${n} מועמדויות`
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
 * What today is about, in this order: an interview today (she stands at her laptop, its screen
 * shows the company, the hour, the place and who she meets), an application that waits long for
 * an answer (she sits with her phone), or nothing urgent (she leans back with coffee).
 */
function dayScene(applications, now) {
  const today = applications.find(
    (app) => app.nextEvent?.type === 'interview' && isSameDay(app.nextEvent.at, now),
  )
  if (today) {
    const event = today.nextEvent
    return {
      pose: 'ready',
      text: 'היום זה היום. את מוכנה.',
      prop: 'laptop',
      title: today.company,
      lines: [timeRange(event.at, event.endAt), event.address || event.location, event.with && `עם ${event.with.name}`],
    }
  }
  const waiting = applications
    .filter((app) => needsFollowUp(app, now))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
  if (waiting.length) {
    const app = waiting[0]
    return {
      pose: 'phone',
      text: `${app.company} עוד לא ענו. אולי שווה להזכיר להם?`,
      prop: 'phone',
      title: app.company,
      lines: [`${daysText(daysSince(app.updatedAt, now))} בלי תשובה`],
    }
  }
  return { pose: 'calm', text: 'הכל במקום. אפשר לנשום.', prop: 'laptop', title: 'הכל במקום', lines: [] }
}

/**
 * Home: the woman, big, in her scene next to the heading – the heart of the page. She reacts:
 * - focus: the application under the mouse (or keyboard) in the table – she looks at it, and her
 *   bubble says one short sentence about it;
 * - filter: { stage, count } – a stage filter was chosen: she straightens up and smiles;
 * - tip: the index of a tip – she was clicked (onTip), her bubble shows a short tip.
 * Her sentence is plain text (read by screen readers, polite); the drawing is aria-hidden, and she
 * is a button ("טיפ קצר") so she can be clicked with the keyboard too.
 */
export default function HomeScene({ applications, now, focus = null, filter = null, tip = null, onTip, className = '' }) {
  const scene = dayScene(applications, now)
  let text = scene.text
  if (focus) text = rowLine(focus, now)
  else if (tip !== null) text = TIPS[tip % TIPS.length]
  else if (filter) text = `${countText(filter.count)} בשלב ${STAGE_LABELS[filter.stage]}. ${FILTER_LINES[filter.stage]}`

  return (
    <div className={`home-scene is-${scene.pose} ${className}`}>
      <p className="home-bubble" aria-live="polite">
        {text}
      </p>
      <div className="home-scene-stage">
        <button type="button" className="home-scene-peep-button" onClick={onTip} aria-label="טיפ קצר">
          <Peep
            className="home-scene-peep"
            pose={scene.pose}
            desk={scene.pose !== 'ready'}
            lifted={Boolean(filter) && !focus}
            look={focus ? 1 : 0}
            style={{ '--look-y': focus ? 1 : 0 }}
          />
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
