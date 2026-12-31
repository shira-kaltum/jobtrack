import { useState } from 'react'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import { STEP_CARD } from '../../data/messStories.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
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
const LETTERS = MESSAGE.reduce((sum, part) => sum + part.text.length, 0)

// Step 1: the WhatsApp bubble, typed letter by letter (each letter its own fade-in)
function Bubble() {
  let n = 0
  return (
    <p className="how-bubble is-typed">
      {MESSAGE.map((part, i) => (
        <span key={i}>
          {[...part.text].map((letter) => {
            n += 1
            return (
              <span
                key={n}
                className="how-letter"
                style={{ '--i': n }}
                data-last={n === LETTERS ? '' : undefined}
              >
                {letter}
              </span>
            )
          })}
        </span>
      ))}
    </p>
  )
}

// Step 2: the same message; a scan line passes, then the company, the day and the hour turn yellow
function Marked() {
  let k = 0
  return (
    <p className="how-bubble is-marked">
      {MESSAGE.map((part, i) => {
        if (!part.mark) return part.text
        k += 1
        return (
          <mark key={i} className="how-mark" style={{ '--k': k }} data-last={k === 3 ? '' : undefined}>
            {part.text}
          </mark>
        )
      })}
    </p>
  )
}

// Step 3: the tidy card pops in, its lines come one after another, then the check is written
function Card() {
  return (
    <div className="how-card">
      <CompanyLogo company={STEP_CARD.company} />
      <span className="how-card-text">
        <strong className="how-card-line" style={{ '--k': 0 }}>
          {STEP_CARD.company}
        </strong>
        <span className="how-card-line how-card-when" style={{ '--k': 1 }}>
          {STEP_CARD.stageLabel} · {STEP_CARD.when}
        </span>
      </span>
      <span className="how-check" data-last="">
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
 * picture, played in order – the bubble is typed, the words are marked, the card pops in and its
 * check is written. The playing step's number grows a little; the steps not reached yet are pale.
 * After all three, a rest (--how-rest), then everything starts again. A click on a step plays it
 * again; while the mouse is over the area the loop waits (the playing step still ends). Each step
 * ends with the animationend of its [data-last] element; all times are CSS variables.
 * Reduced motion: all three in their final state, still, no loop. The pictures are aria-hidden.
 */
export default function HowItWorks({ titleId }) {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  // reached: how many steps have been shown; playing: the step playing now (null between)
  const [state, setState] = useState({ reached: 0, playing: 0, run: 0, resting: false })
  const [hovered, setHovered] = useState(false)

  const play = (i) => setState((s) => ({ reached: Math.max(s.reached, i), playing: i, run: s.run + 1, resting: false }))
  // Go on from where it is: the next step, or the rest after all three
  const goOn = (s) =>
    s.reached < STEPS.length
      ? { ...s, playing: s.reached, run: s.run + 1, resting: false }
      : { ...s, playing: null, resting: true }

  const onAnimationEnd = (e) => {
    if (e.target === e.currentTarget && e.animationName === 'how-rest') {
      setState((s) => ({ reached: 0, playing: 0, run: s.run + 1, resting: false }))
      return
    }
    if (!e.target.hasAttribute('data-last')) return
    const index = Number(e.target.closest('[data-index]')?.dataset.index)
    setState((s) => {
      if (index !== s.playing) return s
      const done = { ...s, reached: Math.max(s.reached, index + 1), playing: null }
      return hovered ? done : goOn(done)
    })
  }

  const onPointerEnter = (e) => e.pointerType === 'mouse' && setHovered(true)
  const onPointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return
    setHovered(false)
    setState((s) => (s.playing === null ? goOn(s) : s))
  }

  // Reduced motion: nothing to play, so the titles are plain text
  const Title = still ? 'p' : 'button'

  return (
    <div
      className="how"
      data-resting={!still && state.resting && !hovered ? '' : undefined}
      onAnimationEnd={still ? undefined : onAnimationEnd}
      onPointerEnter={still ? undefined : onPointerEnter}
      onPointerLeave={still ? undefined : onPointerLeave}
    >
      <h2 id={titleId} className="how-title">
        איך זה עובד
      </h2>
      <ol className="how-steps">
        {STEPS.map(({ title, picture }, i) => {
          const playing = !still && state.playing === i
          const waiting = !still && !playing && i >= state.reached
          return (
            <li
              // a new key restarts the step's animations from the beginning
              key={playing ? `${i}-${state.run}` : i}
              data-index={i}
              className={`how-step${playing ? ' is-playing' : ''}${waiting ? ' is-waiting' : ''}`}
              onClick={still ? undefined : () => play(i)}
            >
              <Title type={still ? undefined : 'button'} className="how-step-title">
                <span className="how-step-number" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <span className="visually-hidden">{i + 1}. </span>
                  {title}
                </span>
              </Title>
              <div className="how-picture" aria-hidden="true">
                {picture}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
