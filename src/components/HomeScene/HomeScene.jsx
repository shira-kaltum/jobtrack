import Peep from '../Peep/Peep.jsx'
import { needsFollowUp } from '../../data/applications.js'
import { daysSince, daysText, isSameDay, timeOf } from '../../utils/dates.js'
import './HomeScene.css'

/**
 * Home: the story of today, next to the heading. The woman (Peep), big, and what she is busy with,
 * in this order:
 * - an interview today: she stands at her laptop tugging her shirt straight; the screen shows the
 *   company, the hour and the place;
 * - an application waits long for an answer (as in "כדאי לבדוק"): she sits looking at her phone,
 *   and the phone shows who has not answered and for how long;
 * - nothing urgent: she leans back with a coffee, the laptop next to her says "הכל במקום".
 * Her sentence is in a small speech bubble near her head – the only part screen readers hear;
 * the drawing and the laptop / phone are decoration (aria-hidden).
 */
function dayScene(applications, now) {
  const today = applications.find(
    (app) => app.nextEvent?.type === 'interview' && isSameDay(app.nextEvent.at, now),
  )
  if (today) {
    return {
      pose: 'ready',
      text: 'היום זה היום. את מוכנה.',
      prop: 'laptop',
      lines: [today.company, timeOf(today.nextEvent.at), today.nextEvent.location].filter(Boolean),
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
      lines: [app.company, `${daysText(daysSince(app.updatedAt, now))} בלי תשובה`],
    }
  }
  return { pose: 'calm', text: 'הכל במקום. אפשר לנשום.', prop: 'laptop', lines: ['הכל במקום'] }
}

export default function HomeScene({ applications, now, className = '' }) {
  const scene = dayScene(applications, now)
  const [first, ...rest] = scene.lines
  return (
    <div className={`home-scene is-${scene.pose} ${className}`}>
      <p className="home-bubble">{scene.text}</p>
      <div className="home-scene-stage" aria-hidden="true">
        <Peep className="home-scene-peep" pose={scene.pose} desk={scene.pose !== 'ready'} />
        <div className={`home-prop is-${scene.prop}`}>
          <div className="home-prop-screen">
            <span className="home-prop-title">{first}</span>
            {rest.map((line) => (
              <span key={line} className="home-prop-line">
                {line}
              </span>
            ))}
          </div>
          {scene.prop === 'laptop' && <span className="home-prop-base" />}
        </div>
      </div>
    </div>
  )
}
