import { useEffect, useState } from 'react'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { MESS_STORIES, PIECE_SOURCES } from '../../data/messStories.js'
import { cssTime } from '../../utils/motion.js'
import './MessDemo.css'

const LABEL =
  'מייל, הודעת וואטסאפ, פתק, שיחה שלא נענתה ותזכורת ביומן מפוזרים בבלגן, ומתאספים לכרטיס מועמדות אחד מסודר.'

// Where each piece lies in the mess: its offset from the middle (% of the demo's width and height)
// and its tilt. m…: the phone, where only the first three pieces are shown.
const SLOTS = [
  { dx: -20, dy: -30, r: -4, mdx: -12, mdy: -27 },
  { dx: 21, dy: -13, r: 3, mdx: 14, mdy: 0 },
  { dx: -17, dy: 13, r: 2.5, mdx: -10, mdy: 27 },
  { dx: 19, dy: 27, r: -3 },
  { dx: -3, dy: 36, r: 1.5 },
]

/**
 * One piece of the mess: a small paper with where it came from (מייל, וואטסאפ, פתק …) and its text.
 * parts: instead of text, pieces of text, some marked (what JobTrack found: company, stage, date).
 */
export function MessPiece({ kind, from, text, parts, className = '', style }) {
  return (
    <div className={`mess-piece is-${kind} ${className}`} style={style}>
      <span className="mess-piece-source">
        {PIECE_SOURCES[kind]}
        {from && ` · ${from}`}
      </span>
      <span className="mess-piece-text">
        {parts
          ? parts.map((part, i) =>
              part.mark ? (
                <mark key={i} className={`mess-mark is-${part.mark}`}>
                  {part.text}
                </mark>
              ) : (
                part.text
              ),
            )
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
 * The landing page's demo, from mess to order: four or five pieces of the search float about,
 * tilted, some over each other; after a moment they glide to one place and disappear into a clean
 * application card, whose fields appear one after another. After a quiet pause everything goes
 * back to the mess, and the next round tells it with other pieces and another company.
 * Decoration: role="img" with one sentence; the pieces are aria-hidden.
 * Reduced motion: only the tidy card, still.
 * Phases: mess → gather → order → leave → enter (the next round, still gathered) → mess …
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
    if (phase === 'gather') after(cssTime('--mess-gather') * 0.7, () => setPhase('order'))
    if (phase === 'order') after(cssTime('--mess-hold'), () => setPhase('leave'))
    if (phase === 'leave') {
      after(cssTime('--mess-leave'), () => {
        setRound((r) => (r + 1) % MESS_STORIES.length)
        setPhase('enter')
      })
    }
    // The next round's pieces are drawn in the middle first, then glide out to the mess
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
      {!reduceMotion && (
        <div className="mess-pieces" aria-hidden="true">
          {story.pieces.map((piece, i) => {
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
      )}
      <div className="mess-card-place" aria-hidden="true">
        <StoryCard story={story} still={reduceMotion} className="mess-card" />
      </div>
    </div>
  )
}
