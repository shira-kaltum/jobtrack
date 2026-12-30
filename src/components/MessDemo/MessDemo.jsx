import { useEffect, useState } from 'react'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import Peep from '../Peep/Peep.jsx'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { MESS_STORIES, PIECE_SOURCES } from '../../data/messStories.js'
import { cssTime } from '../../utils/motion.js'
import './MessDemo.css'

// The woman's two poses here (components/Peep): frustrated in the mess, calm with the tidy card
const POSES = ['upset', 'calm']

const LABEL = 'אישה מתוסכלת מבלגן של הודעות ופתקים, שנרגעת כשג׳ובטרק מסדרת הכל במחשב.'

// Where each piece lies in the mess: its offset from the middle (% of the scene's width and height)
// and its tilt, all a little different. m…: the phone, where only the first three pieces are shown.
const SLOTS = [
  { dx: -27, dy: -36, r: -6, mdx: -25, mdy: -34 },
  { dx: 12, dy: -38, r: 4, mdx: 27, mdy: 18 },
  { dx: 33, dy: 36, r: -8, mdx: -26, mdy: 38 },
  { dx: -32, dy: 38, r: 5 },
  { dx: -6, dy: 42, r: -3 },
]

/* ---------- Pen marks on the pieces (drawn by hand, they fade away when put in order) ---------- */

const PEN_PATHS = {
  // a loop around a number, not quite closed
  circle: 'M10 24 C6 10 38 3 68 4 C92 6 99 20 91 31 C80 41 30 41 12 33 C4 28 6 19 18 13',
  // a word crossed out, twice, not straight
  strike: 'M2 22 C30 17 62 27 98 18 M5 27 C38 21 70 25 96 23',
}

function PenMark({ kind }) {
  return (
    <svg className={`mess-dirt mess-pen is-${kind}`} viewBox="0 0 100 40" preserveAspectRatio="none">
      <path d={PEN_PATHS[kind]} />
    </svg>
  )
}

/** The dirt that comes with each kind of piece: a coffee stain, creases, tape, a torn edge. */
function PieceDirt({ kind }) {
  if (kind === 'mail') return <span className="mess-dirt mess-stain" />
  if (kind === 'whatsapp') return <span className="mess-dirt mess-tape" />
  if (kind === 'calendar') {
    return (
      <svg className="mess-dirt mess-torn" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 0 V5 L6 8 L11 3 L17 9 L24 4 L30 8 L37 2 L44 7 L50 4 L57 9 L63 3 L70 8 L76 4 L83 9 L89 3 L95 7 L100 4 V0 Z" />
      </svg>
    )
  }
  if (kind === 'note') {
    return (
      <>
        {/* Crumpled, as if it was in a pocket: fold lines and light and dark patches */}
        <span className="mess-dirt mess-crumple">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 34 L38 46 L100 28 M22 100 L38 46 L52 0 M38 46 L74 100 M64 34 L100 70" />
          </svg>
        </span>
        {/* "!!" written by hand in the corner */}
        <svg className="mess-dirt mess-bang" viewBox="0 0 24 28">
          <path d="M6 3 C5 9 6 14 7 19 M15 2 C15 8 16 13 17 18" />
          <circle cx="7.5" cy="24" r="1.4" />
          <circle cx="17.5" cy="23" r="1.4" />
        </svg>
      </>
    )
  }
  return null
}

/**
 * One piece of the mess: a small paper with where it came from (מייל, וואטסאפ, פתק …) and its text,
 * used and a little dirty. parts: instead of text, pieces of text – some marked (what JobTrack found:
 * company, stage, date) or with a pen mark (a word crossed out, a number circled).
 * clean: without the dirt (as JobTrack reads it).
 */
export function MessPiece({ kind, from, text, parts, clean = false, className = '', style }) {
  return (
    <div className={`mess-piece is-${kind} ${className}`} style={style}>
      {!clean && <PieceDirt kind={kind} />}
      <span className="mess-piece-source">
        {PIECE_SOURCES[kind]}
        {from && ` · ${from}`}
      </span>
      <span className="mess-piece-text">
        {parts
          ? parts.map((part, i) => {
              if (part.mark) {
                return (
                  <mark key={i} className={`mess-mark is-${part.mark}`}>
                    {part.text}
                  </mark>
                )
              }
              if (part.pen && !clean) {
                return (
                  <span key={i} className="mess-pen-place">
                    {part.text}
                    <PenMark kind={part.pen} />
                  </span>
                )
              }
              return part.text
            })
          : text}
      </span>
    </div>
  )
}

/** The tidy application card the pieces become. checked: a ✓ (approved). still: all fields shown. */
export function StoryCard({ story, checked = false, still = false, className = '' }) {
  const fields = [
    <span key="who" className="story-card-who">
      <CompanyLogo company={story.company} />
      <span>
        <strong className="story-card-company">{story.company}</strong>
        <span className="role-line">{story.role}</span>
      </span>
    </span>,
    <span key="stage" className={`story-card-stage is-${story.stage}`}>
      {story.stageLabel}
    </span>,
    <span key="when">{story.when}</span>,
    <span key="contact">איש קשר: {story.contact}</span>,
    <span key="updated" className="story-card-updated">
      {story.updated}
    </span>,
  ]
  return (
    <div className={`story-card${still ? ' is-still' : ''} ${className}`}>
      {checked && (
        <span className="story-card-check">
          <Icon name="check" strokeWidth={2.5} />
        </span>
      )}
      {fields.map((field, i) => (
        <span key={field.key} className="story-card-field" style={{ '--i': i }}>
          {field}
        </span>
      ))}
    </div>
  )
}

/**
 * The landing page's demo, from mess to order: a young woman at a desk, frustrated, with used and
 * dirty pieces of the search all around her and an empty laptop screen. After a moment the pieces
 * fly into the screen and straighten on the way (creases, stains, the torn edge and the scribbles
 * fade away); a clean card appears on the screen, a soft shine passes over it and its fields come in
 * one after another, and she calms down with a cup of coffee. After a quiet pause everything goes back
 * to the mess, and the next round tells it with other pieces and another company.
 * Decoration: role="img" with one sentence; everything inside is aria-hidden.
 * Reduced motion: only the calm moment with the tidy card, still.
 * Phases: mess → gather → order → leave → enter (the next round, still in the screen) → mess …
 */
export default function MessDemo({ className = '', ...rest }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState('mess')
  const story = MESS_STORIES[round]

  useEffect(() => {
    if (reduceMotion) return undefined
    let timer = 0
    let frame = 0
    const after = (time, then) => {
      timer = setTimeout(then, time)
    }
    if (phase === 'mess') after(cssTime('--mess-wait'), () => setPhase('gather'))
    // The card starts to appear while the last pieces are still arriving
    if (phase === 'gather') after(cssTime('--mess-gather') * 0.8, () => setPhase('order'))
    if (phase === 'order') after(cssTime('--mess-hold'), () => setPhase('leave'))
    if (phase === 'leave') {
      after(cssTime('--mess-leave'), () => {
        setRound((r) => (r + 1) % MESS_STORIES.length)
        setPhase('enter')
      })
    }
    // The next round's pieces are drawn in the screen first, then fly out to the mess
    if (phase === 'enter') {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setPhase('mess'))
      })
    }
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [phase, reduceMotion])

  const shown = reduceMotion ? 'still' : phase
  // She calms down when the card is on the screen (and is calm when nothing moves)
  const calm = shown === 'order' || shown === 'still'

  return (
    <div className={`mess is-${shown} ${className}`} role="img" aria-label={LABEL} {...rest}>
      <div className="mess-scene" aria-hidden="true">
        <svg className="mess-desk" viewBox="0 0 100 4" preserveAspectRatio="none">
          <path d="M0 2 C30 1.4 70 2.6 100 1.8" />
        </svg>
        <Peep className="mess-person" poses={POSES} pose={calm ? 'calm' : 'upset'} desk />
        <div className="mess-laptop">
          <div className="mess-screen">
            <span className="mess-screen-glow" />
            <div className="mess-card-place">
              <StoryCard story={story} still={reduceMotion} className="mess-card" />
              <span className="mess-shine" />
            </div>
          </div>
          <svg className="mess-laptop-base" viewBox="0 0 100 14" preserveAspectRatio="none">
            <path d="M5 1 H95 L100 13 H0 Z" />
          </svg>
        </div>

        {!reduceMotion &&
          story.pieces.map((piece, i) => {
            const slot = SLOTS[i]
            return (
              <div
                key={`${round}-${i}`}
                className={`mess-slot${slot.mdx === undefined ? ' is-extra' : ''}`}
                style={{
                  '--i': i,
                  '--dx': slot.dx,
                  '--dy': slot.dy,
                  '--r': `${slot.r}deg`,
                  '--mdx': slot.mdx ?? 0,
                  '--mdy': slot.mdy ?? 0,
                }}
              >
                <MessPiece {...piece} />
              </div>
            )
          })}
      </div>
    </div>
  )
}
