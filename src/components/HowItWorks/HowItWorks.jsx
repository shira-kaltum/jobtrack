import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import { STEP_CARD } from '../../data/messStories.js'
import './HowItWorks.css'

// One small story in three steps: the same WhatsApp from Monday
const MESSAGE = [
  { text: 'היי, כאן איתי מ-' },
  { text: 'Monday', mark: true },
  { text: '. אפשר לדבר ' },
  { text: 'מחר', mark: true },
  { text: ' ' },
  { text: 'ב-2', mark: true },
  { text: '?' },
]

// Step 1: the WhatsApp bubble as it came
function Bubble() {
  return <p className="how-bubble">{MESSAGE.map((part) => part.text).join('')}</p>
}

// Step 2: the same message, the company, the day and the hour marked
function Marked() {
  return (
    <p className="how-bubble is-marked">
      {MESSAGE.map((part, i) =>
        part.mark ? (
          <mark key={i} className="how-mark">
            {part.text}
          </mark>
        ) : (
          part.text
        ),
      )}
    </p>
  )
}

// Step 3: the tidy card with a check
function Card() {
  return (
    <div className="how-card">
      <CompanyLogo company={STEP_CARD.company} />
      <span className="how-card-text">
        <strong>{STEP_CARD.company}</strong>
        <span className="how-card-when">
          {STEP_CARD.stageLabel} · {STEP_CARD.when}
        </span>
      </span>
      <span className="how-check">
        <Icon name="check" strokeWidth={2.5} />
      </span>
    </div>
  )
}

const STEPS = [
  { title: 'מדביקים', picture: <Bubble /> },
  { title: 'ג׳ובטרק מזהה', picture: <Marked /> },
  { title: 'בלחיצה אחת הכל נכנס לכרטיס המועמדות', picture: <Card /> },
]

/**
 * "איך זה עובד" at the top of the landing page, small: three steps, each with its own small
 * picture – the WhatsApp bubble, the message with the marked words, the card with a check.
 * The pictures are decoration (aria-hidden); the steps are a plain numbered list.
 */
export default function HowItWorks({ titleId }) {
  return (
    <div className="how">
      <h2 id={titleId} className="how-title">
        איך זה עובד
      </h2>
      <ol className="how-steps">
        {STEPS.map(({ title, picture }, i) => (
          <li key={title} className="how-step">
            <p className="how-step-title">
              <span className="how-step-number" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <span className="visually-hidden">{i + 1}. </span>
                {title}
              </span>
            </p>
            <div className="how-picture" aria-hidden="true">
              {picture}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
