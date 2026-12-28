import { useState } from 'react'
import Icon from '../Icon.jsx'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import './LandingDemo.css'

/**
 * A live preview of the app for the landing page (for show only: sample data, no clicks, no real AI).
 * A small home screen (a few table rows and the upcoming-interview card) tells the app's story
 * in one loop of about 9 seconds: a WhatsApp message slides in, the AI's suggestion appears under it,
 * a check mark as if the user approved, the company's row moves to ראיון (blue dot), and the
 * upcoming-interview card changes to the new date. Then everything quietly returns to the start
 * and the same happens with the next company.
 *
 * All the motion is in LandingDemo.css. Each loop is one CSS animation; when it ends, the next
 * story is drawn (the `key` starts the animations again). Under prefers-reduced-motion there is
 * no animation at all, so the end of the first story is shown, still.
 */

// The rows of the small table; `stage` and `dot` are where each row starts
const ROWS = [
  { company: 'Wix', role: 'מעצבת UX', stage: 'שיחה', dot: 'call' },
  { company: 'Monday', role: 'אנליסטית', stage: 'הוגש', dot: 'submitted' },
  { company: 'Riskified', role: 'מעצבת מוצר', stage: 'ראיון', dot: 'interview' },
  { company: 'Fiverr', role: 'מוצר ג׳וניור', stage: 'הצעה', dot: 'offer' },
]

// The interview the card shows before the message comes in
const FIRST_INTERVIEW = { date: '31 בדצמבר', time: '12:00', company: 'Riskified' }

// One story per loop, one after another
const STORIES = [
  { company: 'Wix', message: 'היי שירה, נשמח לזמן אותך לראיון ביום שני ב-10:00', date: '28 בדצמבר', time: '10:00' },
  { company: 'Monday', message: 'היי שירה, נשמח לזמן אותך לראיון ביום רביעי ב-14:00', date: '30 בדצמבר', time: '14:00' },
]

const DESCRIPTION =
  'הדגמה של ג׳ובטרק: הודעת וואטסאפ מזמינה לראיון, ה-AI מציע להעביר את המועמדות לשלב ראיון, ' +
  'המשתמשת מאשרת, השורה בטבלת המועמדויות עוברת לשלב ראיון, וכרטיס הראיון הקרוב מתעדכן לתאריך החדש.'

function InterviewCardText({ date, time, company }) {
  return (
    <>
      <span className="demo-card-date">{date}</span>
      <span className="demo-card-when">
        {company} בשעה {time}
      </span>
    </>
  )
}

// Other props (e.g. data-reveal) go to the panel
export default function LandingDemo({ className = '', ...rest }) {
  const [loop, setLoop] = useState(0)
  const story = STORIES[loop % STORIES.length]

  // The loop's timer animation ended: start the next story
  function handleAnimationEnd(event) {
    if (event.target === event.currentTarget && event.animationName === 'demo-loop') {
      setLoop((current) => current + 1)
    }
  }

  return (
    <div className={`demo-panel ${className}`} role="img" aria-label={DESCRIPTION} {...rest}>
      <div key={loop} className="demo" onAnimationEnd={handleAnimationEnd}>
        {/* Front layer: the message and the AI's suggestion */}
        <div className="demo-chat">
          <p className="demo-message">
            <span className="demo-message-source">וואטסאפ</span>
            {story.message}
          </p>
          <p className="demo-suggestion">
            <span>
              {story.company} · מעבר לשלב ראיון
            </span>
            <span className="demo-check">
              <Icon name="check" strokeWidth={2.5} />
            </span>
          </p>
        </div>

        {/* Back layer: a small home screen with the applications table */}
        <div className="demo-screen">
          <p className="demo-screen-title">כל המועמדויות</p>
          <ul className="demo-rows">
            {ROWS.map((row) => (
              <li key={row.company} className={`demo-row${row.company === story.company ? ' is-updating' : ''}`}>
                <CompanyLogo company={row.company} />
                <span className="demo-row-company">
                  {row.company}
                  <span className="role-line">{row.role}</span>
                </span>
                <span className={`demo-stage dot-${row.dot}`}>
                  <span className="demo-dot" />
                  <span className="demo-swap">
                    <span className="demo-stage-old">{row.stage}</span>
                    {row.company === story.company && <span className="demo-stage-new">ראיון</span>}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Middle layer: the upcoming-interview card */}
        <div className="demo-card">
          <span className="demo-card-label">
            <span className="demo-dot dot-interview" />
            הראיון הקרוב
          </span>
          <span className="demo-swap">
            <span className="demo-card-old">
              <InterviewCardText {...FIRST_INTERVIEW} />
            </span>
            <span className="demo-card-new">
              <InterviewCardText date={story.date} time={story.time} company={story.company} />
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
