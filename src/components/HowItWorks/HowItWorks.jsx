import { useEffect, useId, useRef, useState } from 'react'
import { StoryCard } from '../MessDemo/MessDemo.jsx'
import Icon from '../Icon.jsx'
import Peep from '../Peep/Peep.jsx'
import { STEP_CARD } from '../../data/messStories.js'
import { cssTime, prefersReducedMotion } from '../../utils/motion.js'
import './HowItWorks.css'

// One small story in three steps: the same WhatsApp from Monday
const MESSAGE = [
  { text: 'היי, כאן איתי מ-' },
  { text: 'Monday', tag: 'חברה: Monday' },
  { text: '. אפשר לדבר ' },
  { text: 'מחר', tag: 'מחר' },
  { text: ' ' },
  { text: 'ב-2', tag: '14:00' },
  { text: '?' },
]
const FULL_TEXT = MESSAGE.map((part) => part.text).join('')
const TAGS = MESSAGE.filter((part) => part.tag)

const STEPS = [
  { title: 'מדביקים', text: 'מעתיקים את ההודעה, מכל מקום שהיא הגיעה.', pose: 'phone' },
  { title: 'ג׳ובטרק מזהה', text: 'החברה, השלב והתאריך מסומנים בתוך ההודעה.', pose: 'read' },
  { title: 'את מאשרת', text: 'בלחיצה אחת הכל נכנס לכרטיס של המועמדות.', pose: 'jump' },
]

// Step 1: the message is "typed" into the box, letter by letter
function Typing() {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? FULL_TEXT.length : 0))
  useEffect(() => {
    if (count >= FULL_TEXT.length) return undefined
    const timer = setTimeout(() => setCount((n) => n + 1), cssTime('--how-type'))
    return () => clearTimeout(timer)
  }, [count])
  return (
    <div className="how-paste">
      <span className="how-paste-label">ההודעה שקיבלת</span>
      <p className="how-paste-box">
        {FULL_TEXT.slice(0, count)}
        <span className="how-caret" />
      </p>
    </div>
  )
}

// Step 2: a scanning line passes over the message; Monday, מחר and ב-2 are marked one after another
// and jump into small tags
function Scan() {
  let found = -1
  return (
    <div className="how-scan">
      <p className="how-bubble">
        <span className="how-scan-line" />
        {MESSAGE.map((part, i) => {
          if (!part.tag) return part.text
          found += 1
          return (
            <mark key={i} className="how-mark" style={{ '--n': found }}>
              {part.text}
            </mark>
          )
        })}
      </p>
      <div className="how-tags">
        {TAGS.map((part, n) => (
          <span key={part.tag} className="how-tag" style={{ '--n': n }}>
            {part.tag}
          </span>
        ))}
      </div>
    </div>
  )
}

// Step 3: the tags join the tidy card, "כן, לעדכן" is pressed, and a check appears
function Approve() {
  return (
    <div className="how-approve">
      <div className="how-tags is-joining">
        {TAGS.map((part, n) => (
          <span key={part.tag} className="how-tag" style={{ '--n': n }}>
            {part.tag}
          </span>
        ))}
      </div>
      <div className="how-card-wrap">
        <StoryCard story={STEP_CARD} className="how-card" />
        <span className="how-check">
          <Icon name="check" strokeWidth={2.5} />
        </span>
      </div>
      <span className="how-yes">כן, לעדכן</span>
    </div>
  )
}

const SCENES = [Typing, Scan, Approve]

/**
 * "איך זה עובד" on the landing page, interactive. Desktop: the three steps in a list on one side,
 * a big window that shows the chosen step on the other (it stays in place while scrolling). Phone:
 * three buttons in a row (1, 2, 3) and the window under them. Choosing a step shows it; without a
 * choice the steps change by themselves every 4 seconds (not with reduced motion, and not after a
 * choice, while the pointer or the focus is on it). The woman is in the window, doing the step:
 * pasting from her phone, reading with focus, jumping with joy. The window is decoration; the
 * step's sentence is plain text.
 * hero: at the top of the landing page, next to the title – the three steps as small tabs in one
 * row ("1. מדביקים"; on the phone 1, 2, 3), the step's sentence under them, and a low window.
 */
export default function HowItWorks({ hero = false }) {
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [paused, setPaused] = useState(false)
  const rootRef = useRef(null)
  const id = useId()

  useEffect(() => {
    if (chosen || paused || prefersReducedMotion()) return undefined
    const timer = setTimeout(() => setActive((i) => (i + 1) % STEPS.length), cssTime('--how-step'))
    return () => clearTimeout(timer)
  }, [active, chosen, paused])

  function choose(i) {
    setChosen(true)
    setActive(i)
  }

  // Arrow keys move between the steps (a tab list)
  function onKeyDown(e) {
    const next = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = (active + next + STEPS.length) % STEPS.length
    choose(i)
    rootRef.current?.querySelectorAll('[role=tab]')[i]?.focus()
  }

  const Scene = SCENES[active]
  const step = STEPS[active]

  return (
    <div
      className={`how${hero ? ' is-hero' : ''}${chosen ? ' is-chosen' : ''}`}
      ref={rootRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="how-steps" role="tablist" aria-label="שלושת הצעדים" onKeyDown={onKeyDown}>
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`how-step${i === active ? ' is-active' : ''}`}
            onClick={() => choose(i)}
          >
            <span className="how-step-number">{i + 1}</span>
            {hero && (
              <span className="how-step-short" aria-hidden="true">
                {i + 1}. {s.title}
              </span>
            )}
            <span className="how-step-words">
              <span className="how-step-title">{s.title}</span>
              <span className="how-step-text">{s.text}</span>
            </span>
          </button>
        ))}
      </div>

      {hero && (
        <p className="how-hero-text" aria-live="polite">
          {step.text}
        </p>
      )}

      <div className="how-window" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        {!hero && (
          <p className="how-window-text">
            {active + 1}. {step.title}: {step.text}
          </p>
        )}
        <div key={active} className={`how-stage is-step-${active + 1}`} aria-hidden="true">
          <Scene />
          <Peep className="how-peep" pose={step.pose} desk={step.pose !== 'jump'} />
        </div>
      </div>
    </div>
  )
}
