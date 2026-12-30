import { useEffect, useId, useState } from 'react'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { MESS_STORIES, PIECE_SOURCES } from '../../data/messStories.js'
import { cssTime } from '../../utils/motion.js'
import './MessDemo.css'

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
 * The woman at the desk, drawn in a thin black pen line, a little imperfect (an SVG filter moves the
 * line a little). Two poses that fade into each other:
 * frustrated – both hands on her head, brows pulled together, a crooked mouth, her head trembling,
 * and a small curly nerve cloud above her (mustard);
 * calm – her hands down, leaning back with a cup of coffee, smiling, a small sparkle next to her (blue).
 * Her head: long hair behind her shoulders, a side-swept fringe over her forehead.
 */
const HAIR_BACK =
  'M72 96 C70 70 84 58 102 58 C122 58 134 72 132 98 C134 120 140 144 146 166 C134 172 124 168 120 160 L80 160 C76 168 64 172 54 166 C60 144 68 120 72 96 Z'
const TORSO =
  'M60 230 C58 196 58 172 70 158 C80 150 90 146 100 146 C110 146 120 150 130 158 C142 172 142 196 140 230 Z'
const NECK = 'M93 128 V147 M107 128 V147 M88 148 Q100 160 112 148'
const HAIR_FRONT =
  'M74 100 C72 76 86 62 104 62 C120 62 132 74 128 94 C122 82 108 76 96 82 C88 86 80 94 74 100 Z'
const FACES = {
  // brows pulled together, eyes squeezed shut, a crooked mouth
  upset:
    'M83 89 L96 94 M117 89 L104 94 M100 87 V91 M86 98 L93 101 L86 104 M114 98 L107 101 L114 104 M90 118 Q93 115 96 118 Q99 121 102 118 Q105 115 110 119',
  // soft brows, eyes closed and content, a smile
  calm: 'M84 90 Q90 86 96 89 M104 89 Q110 86 116 90 M86 101 Q90 104 94 101 M106 101 Q110 104 114 101 M90 114 Q100 123 110 114',
}

function MessHead({ mood, part }) {
  if (part === 'back') return <path className="mess-ink" d={HAIR_BACK} />
  return (
    <>
      <ellipse className="mess-ink" cx="100" cy="102" rx="25" ry="29" />
      <path className="mess-ink" d={HAIR_FRONT} />
      <path className="mess-line" d="M104 64 C100 70 94 76 86 84" />
      <path className="mess-line" d={FACES[mood]} />
    </>
  )
}

function MessPerson() {
  const pen = `mess-pen-${useId().replace(/:/g, '')}`
  return (
    <svg className="mess-person" viewBox="0 -8 200 240">
      <defs>
        <filter id={pen} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#${pen})`}>
        {/* Frustrated */}
        <g className="mess-pose is-upset">
          <g className="mess-head-shake">
            <MessHead part="back" />
          </g>
          <path className="mess-ink" d={TORSO} />
          <path className="mess-line" d={NECK} />
          <g className="mess-head-shake">
            <MessHead mood="upset" />
          </g>
          {/* both hands holding her head */}
          <path className="mess-ink" d="M66 152 C50 146 40 128 44 110 C47 96 58 86 68 80 L76 88 C66 96 58 104 56 114 C55 126 62 138 74 146 Z" />
          <path className="mess-ink" d="M134 152 C150 146 160 128 156 110 C153 96 142 86 132 80 L124 88 C134 96 142 104 144 114 C145 126 138 138 126 146 Z" />
          <ellipse className="mess-ink" cx="72" cy="80" rx="8" ry="11" transform="rotate(-20 72 80)" />
          <ellipse className="mess-ink" cx="128" cy="80" rx="8" ry="11" transform="rotate(20 128 80)" />
          {/* nerves: a small curly cloud with a scribble, and tension marks */}
          <g className="mess-nerves">
            <path d="M66 32 A10 10 0 0 1 74 16 A12 12 0 0 1 96 10 A12 12 0 0 1 118 14 A10 10 0 0 1 124 32 A8 8 0 0 1 114 40 H74 A8 8 0 0 1 66 32 Z" />
            <path d="M80 28 L85 21 L90 28 L95 21 L100 28 L105 21 L110 28 L115 21" />
            <path d="M42 74 L33 69 M40 86 L30 86 M158 74 L167 69 M160 86 L170 86" />
          </g>
        </g>

        {/* Calm */}
        <g className="mess-pose is-calm">
          <g transform="rotate(-5 100 130)">
            <MessHead part="back" />
          </g>
          <path className="mess-ink" d={TORSO} />
          <path className="mess-line" d={NECK} />
          <g transform="rotate(-5 100 130)">
            <MessHead mood="calm" />
          </g>
          {/* one hand down on the desk, the other holding a cup of coffee */}
          <path className="mess-ink" d="M70 158 C60 176 58 200 62 228 L74 228 C72 204 72 184 78 168 Z" />
          <path className="mess-ink" d="M130 156 C146 166 154 188 148 202 C142 210 128 200 118 188 L124 180 C132 190 140 194 142 190 C146 180 140 168 128 164 Z" />
          <g className="mess-calm-touch">
            <path className="mess-cup" d="M104 172 H124 L122 192 H106 Z M123 176 C130 176 130 186 122 186" />
            <path d="M110 166 C107 162 113 160 110 156 M117 166 C114 162 120 160 117 156" />
            <path className="mess-sparkle" d="M164 56 Q166 68 178 70 Q166 72 164 84 Q162 72 150 70 Q162 68 164 56 Z M184 40 Q185 45 190 46 Q185 47 184 52 Q183 47 178 46 Q183 45 184 40 Z" />
          </g>
        </g>

        <path className="mess-line mess-person-desk" d="M0 230 C40 229 120 231 200 229" />
      </g>
    </svg>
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

  return (
    <div className={`mess is-${shown} ${className}`} role="img" aria-label={LABEL} {...rest}>
      <div className="mess-scene" aria-hidden="true">
        <svg className="mess-desk" viewBox="0 0 100 4" preserveAspectRatio="none">
          <path d="M0 2 C30 1.4 70 2.6 100 1.8" />
        </svg>
        <MessPerson />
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
