import { useEffect, useId, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import './Peep.css'

/*
 * The woman of JobTrack's story: a young, responsible student looking seriously for her first job.
 * Drawn in a black pen line whose width changes a little (an SVG filter draws it twice, each a little
 * moved): thicker outlines, thinner details. The same young woman everywhere on the site: the
 * landing page, the login pages and inside the app.
 * Slim, with narrow shoulders and a long neck (.peep-body is narrowed by --peep-body-scale); dark
 * brown hair in a low ponytail over her shoulder, with a few loose strands; thin glasses; a blue
 * button-up shirt under a light, open yellow jacket; the strap of a lilac shoulder bag.
 * Flat fills from the palette, on purpose; her face is white, drawn with lines. Every line has
 * fill="none". Decoration only: always aria-hidden.
 * She sits at a desk (desk: the line under her) or stands (ready).
 */

// ---------- Her body, the same in every pose ----------

// Her hair behind her head: down to her nape, seen beside her face
const HAIR_BACK =
  'M78 92 C74 64 88 52 101 52 C116 52 128 64 123 92 C122 100 118 104 113 104 L87 104 C82 104 79 100 78 92 Z'
// A low ponytail, falling forward over her shoulder, with its band
const PONYTAIL = 'M110 100 C121 102 128 112 127 126 C126 136 122 143 117 148 C118 135 116 119 106 106 Z'
const HAIR_BAND = 'M108 101 L113 99 L114 104 L109 106 Z'
const SHIRT =
  'M44 232 C42 196 42 160 52 140 C60 126 78 119 93 117 L100 128 L107 117 C122 119 140 126 148 140 C158 160 158 196 156 232 Z'
const NECK = 'M94 98 V119 L100 128 L106 119 V98 Z'
// The white collar of her shirt, the buttons down its front, and her open jacket over it
const COLLAR_LEFT = 'M93 116 L87 127 L99 131 Z'
const COLLAR_RIGHT = 'M107 116 L113 127 L101 131 Z'
const PLACKET = 'M100 131 V232'
const BUTTONS = [152, 174, 196, 218]
const JACKET_LEFT = 'M44 232 C42 196 42 160 52 140 C60 127 75 121 89 118 L78 147 L86 152 L84 232 Z'
const JACKET_RIGHT = 'M156 232 C158 196 158 160 148 140 C140 127 125 121 111 118 L122 147 L114 152 L116 232 Z'
// The strap of her shoulder bag, across her chest
const STRAP = 'M128 121 L137 126 L68 232 L57 232 Z'
// Thin glasses: two round lenses, the bridge, and the arms to her ears
const GLASSES =
  'M87.2 86.5 A5.3 5.3 0 1 0 97.8 86.5 A5.3 5.3 0 1 0 87.2 86.5 M102.2 86.5 A5.3 5.3 0 1 0 112.8 86.5 A5.3 5.3 0 1 0 102.2 86.5 M97.8 86 Q100 84.6 102.2 86 M87.2 85.6 L82 84.4 M112.8 85.6 L118 84.4'
// The hair over her head, with a side part and a fringe swept to one side (not a closed cap)
const HAIR_CAP = 'M80 90 C76 66 87 56 101 56 C116 56 125 66 121 88 C119 79 116 73 110 68 C103 74 92 76 85 75 C82 80 81 85 80 90 Z'
const STRANDS =
  'M108 58 C104 64 98 70 90 74 M112 60 C110 64 108 66 106 69 M81 88 C79 94 80 99 82 103 M121 86 C123 92 122 98 120 102'
const NOSE = 'M100 88 Q98.5 92 101 93'

// ---------- Her faces: brows, eyes and mouth that show what she feels ----------

const FACES = {
  // hope: brows a little raised, gentle eyes, a soft smile
  soft: 'M88 78 Q92 75.5 96 77 M104 77 Q108 75.5 112 78 M90.5 86 Q92.5 84 94.5 86 M105.5 86 Q107.5 84 109.5 86 M95 96 Q100 100 105 96',
  // a little happier (register: a piece went into her folder)
  warm: 'M88 77 Q92 74.5 96 76 M104 76 Q108 74.5 112 77 M90.5 86.5 Q92.5 84 94.5 86.5 M105.5 86.5 Q107.5 84 109.5 86.5 M94 95.5 Q100 101 106 95.5',
  // brows up, smiling eyes, a bigger smile (after a form was sent; register: everything is in)
  bright: 'M88 76 Q92 73 96 75 M104 75 Q108 73 112 76 M90 87 Q92.5 83.5 95 87 M105 87 Q107.5 83.5 110 87 M93 95 Q100 103 107 95',
  // confused, not angry: one brow up, a slightly crooked mouth
  puzzled:
    'M88 80 Q92 79 96 80 M104 76 Q108 72.5 112 75.5 M90.5 86 Q92.5 84 94.5 86 M105.5 86 Q107.5 84 109.5 86 M95 98 Q98 96 101 97.5 Q104 99 106 96',
  // frustrated: brows pulled together, eyes squeezed shut, a wavy mouth
  upset:
    'M88 78 L96 82 M112 78 L104 82 M100 77 V80 M90 84.5 L95 86.5 L90 88.5 M110 84.5 L105 86.5 L110 88.5 M94 98 Q96 96 98 98 Q100 100 102 98 Q104 96 106 99',
  // calm: eyes closed and content, a smile
  calm: 'M88 79 Q92 76.5 96 78 M104 78 Q108 76.5 112 79 M90.5 86 Q92.5 88 94.5 86 M105.5 86 Q107.5 88 109.5 86 M94 95 Q100 101 106 95',
  // "oops": one brow up, a small sideways smile
  oops: 'M88 79 Q92 77 96 79 M104 76 Q108 73 112 76 M90.5 86 Q92.5 84 94.5 86 M105.5 86 Q107.5 84 109.5 86 M95 97 Q101 100 106 95',
  // looking down at her phone, a small patient smile
  down: 'M88 79 Q92 77 96 78.5 M104 78.5 Q108 77 112 79 M90.5 88 Q92.5 90 94.5 88 M105.5 88 Q107.5 90 109.5 88 M96 97 Q100 99 104 97',
  // reading with focus: brows a little lowered, eyes down on the screen, a small straight mouth
  focus:
    'M88 79 Q92 78 96 79.5 M104 79.5 Q108 78 112 79 M90.5 87 Q92.5 89.5 94.5 87 M105.5 87 Q107.5 89.5 109.5 87 M97 97 Q100 98 103 97',
  // asleep, a little sad but calm: eyes closed, a small quiet mouth
  sleep: 'M88 80 Q92 79 96 80.5 M104 80.5 Q108 79 112 80 M90.5 86.5 Q92.5 88.5 94.5 86.5 M105.5 86.5 Q107.5 88.5 109.5 86.5 M97 97.5 Q100 96.5 103 97.5',
  // joy: smiling eyes, an open smile
  joy: 'M88 76 Q92 73 96 75 M104 75 Q108 73 112 76 M90 87 Q92.5 83.5 95 87 M105 87 Q107.5 83.5 110 87 M93 94 Q100 105 107 94 Z',
}

// ---------- Arms (long coral sleeves) and hands with simple fingers ----------

function Hand({ d, fingers }) {
  return (
    <>
      <path className="peep-ink" d={d} />
      <path className="peep-detail" d={fingers} />
    </>
  )
}

function ArmDownLeft() {
  return (
    <>
      <path className="peep-ink is-shirt" d="M52 138 C42 162 40 194 46 222 L60 222 C58 196 60 170 66 150 Z" />
      <Hand
        d="M44 220 C44 214 52 212 60 214 C66 216 68 222 64 226 C58 230 48 230 44 226 Z"
        fingers="M50 222 L50 228 M55 221 L55 228 M60 221 L59 227"
      />
    </>
  )
}

function ArmDownRight() {
  return (
    <>
      <path className="peep-ink is-shirt" d="M148 138 C158 162 160 194 154 222 L140 222 C142 196 140 170 134 150 Z" />
      <Hand
        d="M156 220 C156 214 148 212 140 214 C134 216 132 222 136 226 C142 230 152 230 156 226 Z"
        fingers="M150 222 L150 228 M145 221 L145 228 M140 221 L141 227"
      />
    </>
  )
}

// The right arm bent up; its hand holds something at her chest from the side
const ARM_HOLD_RIGHT =
  'M148 138 C162 156 168 182 162 196 C156 208 140 196 130 182 L136 172 C144 182 150 188 152 184 C156 174 150 158 138 148 Z'

function HoldingHand() {
  return (
    <Hand
      d="M124 164 C132 160 140 166 138 176 C136 184 128 186 124 184 Z"
      fingers="M126 168 H134 M126 173 H135 M126 178 H134"
    />
  )
}

// One hand down, the other holding something at her chest (a cup, a phone)
function Holding({ children }) {
  return (
    <>
      <ArmDownLeft />
      <path className="peep-ink is-shirt" d={ARM_HOLD_RIGHT} />
      {children}
      <HoldingHand />
    </>
  )
}

function Cup() {
  return (
    <>
      <path className="peep-ink is-pink" d="M106 156 H128 L126 184 H108 Z" />
      <path className="peep-detail" d="M112 150 C109 146 115 144 112 140 M120 150 C117 146 123 144 120 140" />
    </>
  )
}

function ArmsUp() {
  return (
    <>
      <path className="peep-ink is-shirt" d="M56 136 C46 118 40 94 40 70 L52 68 C54 92 60 112 68 128 Z" />
      <path className="peep-ink is-shirt" d="M144 136 C154 118 160 94 160 70 L148 68 C146 92 140 112 132 128 Z" />
      <Hand d="M38 70 C36 58 40 50 46 50 C52 50 56 58 54 70 Z" fingers="M42 52 L42 60 M46 50 L46 59 M50 52 L50 60" />
      <Hand
        d="M162 70 C164 58 160 50 154 50 C148 50 144 58 146 70 Z"
        fingers="M158 52 L158 60 M154 50 L154 59 M150 52 L150 60"
      />
    </>
  )
}

function Sparkle({ x, y, size = 1 }) {
  const s = 14 * size
  return (
    <path
      d={`M${x} ${y - s} Q${x + s * 0.15} ${y - s * 0.15} ${x + s} ${y} Q${x + s * 0.15} ${y + s * 0.15} ${x} ${y + s} Q${x - s * 0.15} ${y + s * 0.15} ${x - s} ${y} Q${x - s * 0.15} ${y - s * 0.15} ${x} ${y - s} Z`}
    />
  )
}

// ---------- Register: the folder in her hands, and the pieces that go into it ----------

// Each field of the form sends one piece into the folder: the name a crumpled, torn yellow note,
// the e-mail a pink envelope with a coffee ring, the password a WhatsApp bubble over a missed-call
// slip. They are used and dirty – stains, pen scribbles, crossed-out words, pieces over each other,
// at odd angles – the mess JobTrack tidies up. Until then they float slowly around her, waiting.
// Three loose scraps (a crossed-out paper, a torn calendar reminder, a missed-call slip) keep the
// story going without the form: every few seconds one drifts slowly into the folder, which swallows
// it, and a second later a new dirty scrap comes in from the side. When all the fields are filled,
// the scraps still out fly in one after another and the folder closes. (x, y: where; s: size;
// r: tilt; field: which field sends it in.) They all fly to the folder's mouth (100, 150).
const MOUTH = { x: 100, y: 150 }
const PIECES = [
  { id: 'scrap', x: 46, y: 30, s: 1.25, r: 14 },
  { id: 'note', field: 'note', x: 24, y: 72, s: 1.5, r: -18 },
  { id: 'cal', x: 146, y: 14, s: 1.2, r: -10 },
  { id: 'mail', field: 'mail', x: 174, y: 46, s: 1.5, r: 14 },
  { id: 'call', x: 16, y: 128, s: 1.25, r: 18 },
  { id: 'chat', field: 'chat', x: 180, y: 108, s: 1.5, r: -12 },
]
const FIELDS = ['note', 'mail', 'chat']
const SCRAPS = ['scrap', 'cal', 'call']
const WANDER_EVERY = 3500 // ms between two scraps going in (the drift itself: --peep-wander)
const RESPAWN_AFTER = 1000 // ms until a new scrap comes

function PieceShape({ id }) {
  if (id === 'scrap') {
    return (
      <>
        <path className="peep-ink" d="M-14 -10 L12 -12 L14 9 L-13 11 L-11 6 L-14 2 L-11 -3 Z" />
        <path className="peep-detail" d="M-8 -5 C-5 -9 -2 -1 1 -5 C4 -9 7 -1 9 -5 M-8 3 H8 M-9 3.5 L9 2" />
      </>
    )
  }
  if (id === 'cal') {
    return (
      <>
        <path className="peep-ink" d="M-14 -11 H14 V9 L10 7 L6 11 L2 8 L-2 11 L-6 8 L-10 11 L-14 8 Z" />
        <path className="peep-ink is-lilac" d="M-14 -11 H14 V-5 H-14 Z" />
        <path className="peep-detail" d="M-9 0 H9 M-9 4 H3" />
        <circle className="peep-stain" cx="8" cy="3" r="4" />
      </>
    )
  }
  if (id === 'call') {
    return (
      <>
        <path className="peep-ink is-pink" d="M-14 -9 L13 -10 L14 9 L-13 10 Z" />
        <path className="peep-detail" d="M-9 -3 C-9 -6 -6 -6 -6 -3 L-4 0 L-7 2 C-6 4 -4 6 -2 7 L0 4 L3 6 C3 9 0 9 -2 8 M3 -3 H10 M3 1 H9" />
      </>
    )
  }
  if (id === 'mail') {
    return (
      <>
        {/* a torn lilac scrap under it */}
        <path className="peep-ink is-lilac" d="M-22 2 L-6 -2 L-4 14 L-8 12 L-12 16 L-16 13 L-21 15 Z" />
        <rect className="peep-ink is-pink" x="-18" y="-12" width="36" height="24" rx="1.5" />
        <path className="peep-detail" d="M-18 -12 L0 3 L18 -12" />
        <circle className="peep-stain" cx="9" cy="5" r="6.5" />
        <path className="peep-detail" d="M-15 8 C-15 3 -4 3 -4 8 C-4 12 -15 12 -14 7" />
      </>
    )
  }
  if (id === 'chat') {
    return (
      <>
        {/* a missed-call slip under the bubble, its number circled */}
        <path className="peep-ink" d="M-4 4 L22 1 L23 17 L-3 19 Z" />
        <path className="peep-detail" d="M1 9 H18 M1 13 H12 M-1 12 C-1 6 15 5 15 11" />
        <path className="peep-ink is-green" d="M-18 -13 H16 V7 H-4 L-11 14 V7 H-18 Z" />
        <path className="peep-detail" d="M-12 -6 H10 M-12 0 H4 M-13 0.5 L6 -1.5" />
      </>
    )
  }
  return (
    <>
      {/* a crumpled note with a torn bottom edge, "!!", a crossed-out word and a coffee stain */}
      <path
        className="peep-ink is-yellow"
        d="M-16 -15 L13 -16 L16 3 L12 7 L15 11 L9 14 L5 11 L0 16 L-5 12 L-10 16 L-15 12 Z"
      />
      <path className="peep-detail" d="M-16 -4 L-2 1 L16 -8 M-2 1 L-5 14 M4 -16 L1 -4" />
      <path className="peep-detail" d="M-11 -10 H0 M-11 -6 H3 M-12 -5.5 L4 -7 M7 -11 V-5 M7 -2 V-1 M10 -11 V-5 M10 -2 V-1" />
      <circle className="peep-stain" cx="-7" cy="6" r="5.5" />
    </>
  )
}

function Folder({ collect }) {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  const inside = FIELDS.filter((field) => collect[field]).length
  const all = still || inside === FIELDS.length
  // The loose scraps: floating, going in slowly, gone (inside), or a new one coming from the side
  const [scraps, setScraps] = useState(() =>
    Object.fromEntries(SCRAPS.map((id) => [id, { phase: 'float', gen: 0 }])),
  )
  const [gulps, setGulps] = useState(0)
  const nextScrap = useRef(0)
  const timers = useRef([])
  const allRef = useRef(all)

  useEffect(() => {
    allRef.current = all
  }, [all])

  // Every few seconds one floating scrap starts its slow way into the folder (one at a time)
  useEffect(() => {
    if (all) return undefined
    const loop = setInterval(() => {
      setScraps((s) => {
        if (SCRAPS.some((id) => s[id].phase !== 'float')) return s
        const id = SCRAPS[nextScrap.current % SCRAPS.length]
        nextScrap.current += 1
        return { ...s, [id]: { ...s[id], phase: 'going' } }
      })
    }, WANDER_EVERY)
    return () => clearInterval(loop)
  }, [all])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const onAnimationEnd = (e) => {
    const id = e.target.dataset?.scrap
    if (!id) return
    if (e.animationName === 'peep-piece-in' && scraps[id].phase === 'going') {
      // in: the folder swallows it, and a moment later a new dirty scrap comes from the side
      setScraps((s) => ({ ...s, [id]: { ...s[id], phase: 'gone' } }))
      setGulps((g) => g + 1)
      timers.current.push(
        setTimeout(() => {
          if (allRef.current) return
          setScraps((s) => (s[id].phase === 'gone' ? { ...s, [id]: { phase: 'coming', gen: s[id].gen + 1 } } : s))
        }, RESPAWN_AFTER),
      )
    } else if (e.animationName === 'peep-piece-come') {
      setScraps((s) => ({ ...s, [id]: { ...s[id], phase: 'float' } }))
    }
  }

  // When all the fields are filled, the scraps still out fly in one after another
  let k = 0
  const pieceClass = (piece) => {
    if (piece.field) return collect[piece.field] || still ? ' is-in' : ''
    const { phase } = scraps[piece.id]
    if (phase === 'gone') return ' is-gone'
    if (all) return ' is-in is-last'
    return phase === 'float' ? '' : ` is-${phase}`
  }

  return (
    <g onAnimationEnd={onAnimationEnd}>
      <FolderPart inside={inside} gulps={gulps}>
        <path className="peep-ink is-yellow" d="M44 150 H82 L90 142 H156 V214 H44 Z" />
      </FolderPart>
      {/* The pieces keep their own shape: this group undoes her narrow body (--peep-body-scale) */}
      <g className="peep-unnarrow">
        {PIECES.map((piece, i) => {
          const scrap = !piece.field && scraps[piece.id]
          const cls = pieceClass(piece)
          const order = cls.includes('is-last') ? k++ : 0
          // a scrap that comes back is a new one: the next shape of the scraps
          const shape = scrap ? SCRAPS[(SCRAPS.indexOf(piece.id) + scrap.gen) % SCRAPS.length] : piece.id
          return (
            <g key={piece.id} transform={`translate(${piece.x} ${piece.y}) scale(${piece.s})`}>
              <g
                key={scrap ? scrap.gen : 0}
                className={`peep-piece${cls}`}
                data-scrap={scrap ? piece.id : undefined}
                style={{
                  '--i': i,
                  '--k': order,
                  '--side': piece.x < MOUTH.x ? -1 : 1,
                  '--tx': `${(MOUTH.x - piece.x) / piece.s}px`,
                  '--ty': `${(MOUTH.y - piece.y) / piece.s}px`,
                  '--r': `${piece.r}deg`,
                }}
              >
                <g className="peep-piece-float">
                  <PieceShape id={shape} />
                </g>
              </g>
            </g>
          )
        })}
      </g>
      <FolderPart inside={inside} gulps={gulps}>
        <path className="peep-ink is-yellow" d="M38 164 H162 L156 222 H44 Z" />
        <path className="peep-detail" d="M86 194 H114" />
      </FolderPart>
      {/* Everything is in: the folder closes neatly, a small blue check on it */}
      <g className="peep-folder-lid" opacity="0">
        <path className="peep-ink is-yellow" d="M42 146 H158 L162 166 H38 Z" />
        <path className="peep-mark" d="M93 184 L98 189 L108 178" />
      </g>
    </g>
  )
}

// The folder swallows with a small squash: once when a field's piece reaches it (outer group, after
// the flight), once when a loose scrap goes in (inner group, right away). A new key restarts it.
function FolderPart({ inside, gulps, children }) {
  return (
    <g key={`f-${inside}`} className={`peep-folder${inside ? ' is-gulping' : ''}`}>
      <g key={`s-${gulps}`} className={`peep-folder${gulps ? ' is-gulping-now' : ''}`}>
        {children}
      </g>
    </g>
  )
}

// ---------- Her legs (when she stands or walks on the application's path, or sits on a bench) ----------

function Legs({ kind }) {
  if (kind === 'armchair') {
    return (
      <>
        {/* a soft pink armchair: its high back behind her, the arms at her sides, the seat under her */}
        <path className="peep-ink is-pink" d="M26 124 C26 98 46 92 100 92 C154 92 174 98 174 124 V236 H26 Z" />
        <path className="peep-ink is-pink" d="M8 180 C8 166 32 166 32 180 V262 H8 Z" />
        <path className="peep-ink is-pink" d="M168 180 C168 166 192 166 192 180 V262 H168 Z" />
        <path className="peep-ink is-pink" d="M30 228 H170 V262 H30 Z" />
        <path className="peep-line" d="M18 262 V280 M182 262 V280" />
        {/* her legs, seated: the knees forward, the feet on the floor */}
        <path className="peep-ink is-lilac" d="M64 232 H98 L96 264 H68 Z" />
        <path className="peep-ink is-lilac" d="M102 232 H136 L132 264 H104 Z" />
        <path className="peep-ink" d="M66 262 H96 C98 270 92 274 84 274 H62 C58 274 58 266 66 262 Z" />
        <path className="peep-ink" d="M104 262 H134 C142 266 142 274 138 274 H116 C108 274 102 270 104 262 Z" />
      </>
    )
  }
  if (kind === 'sit') {
    return (
      <>
        {/* a park bench behind her legs */}
        <path className="peep-ink is-yellow" d="M6 224 H194 V238 H6 Z" />
        <path className="peep-line" d="M20 238 V302 M180 238 V302 M10 214 H190" />
        <path className="peep-ink is-lilac" d="M64 228 H98 L96 292 H70 Z" />
        <path className="peep-ink is-lilac" d="M102 228 H136 L130 292 H104 Z" />
        <path className="peep-ink" d="M68 290 H96 C98 298 92 302 84 302 H64 C60 302 60 294 68 290 Z" />
        <path className="peep-ink" d="M104 290 H132 C140 294 140 302 136 302 H116 C108 302 102 298 104 290 Z" />
      </>
    )
  }
  return (
    <>
      <g className="peep-leg is-left">
        <path className="peep-ink is-lilac" d="M62 226 H98 L96 300 H72 Z" />
        <path className="peep-ink" d="M70 298 H96 C98 306 92 310 84 310 H62 C58 310 58 302 70 298 Z" />
      </g>
      <g className="peep-leg is-right">
        <path className="peep-ink is-lilac" d="M102 226 H138 L128 300 H104 Z" />
        <path className="peep-ink" d="M104 298 H130 C142 302 142 310 138 310 H116 C108 310 102 306 104 298 Z" />
      </g>
    </>
  )
}

// ---------- The poses: the face, the arms and small touches around her ----------

const POSES = {
  // Landing, the mess: both hands holding her head (it trembles), a nerve cloud above her (coral)
  upset: {
    face: 'upset',
    shake: true,
    arms: () => (
      <>
        <path
          className="peep-ink is-shirt"
          d="M54 140 C38 132 30 112 36 96 C40 86 50 78 60 74 L66 82 C58 86 52 92 50 100 C48 112 54 124 64 132 Z"
        />
        <path
          className="peep-ink is-shirt"
          d="M146 140 C162 132 170 112 164 96 C160 86 150 78 140 74 L134 82 C142 86 148 92 150 100 C152 112 146 124 136 132 Z"
        />
        <Hand d="M62 72 C66 64 78 64 82 70 C84 78 80 86 72 86 C66 86 62 80 62 72 Z" fingers="M68 68 L72 76 M74 66 L77 74" />
        <Hand
          d="M138 72 C134 64 122 64 118 70 C116 78 120 86 128 86 C134 86 138 80 138 72 Z"
          fingers="M132 68 L128 76 M126 66 L123 74"
        />
      </>
    ),
    around: () => (
      <g className="peep-warm">
        <path d="M66 30 A10 10 0 0 1 74 14 A12 12 0 0 1 96 8 A12 12 0 0 1 118 12 A10 10 0 0 1 124 30 A8 8 0 0 1 114 38 H74 A8 8 0 0 1 66 30 Z" />
        <path d="M80 26 L85 19 L90 26 L95 19 L100 26 L105 19 L110 26 L115 19" />
        <path d="M34 66 L25 61 M32 78 L22 78 M166 66 L175 61 M168 78 L178 78" />
      </g>
    ),
  },
  // Calm: one hand down, a cup of coffee in the other, leaning back, a small sparkle
  calm: {
    face: 'calm',
    tilt: -5,
    breath: true,
    arms: () => (
      <Holding>
        <Cup />
      </Holding>
    ),
    around: () => (
      <g className="peep-blue">
        <Sparkle x={166} y={62} />
        <Sparkle x={186} y={38} size={0.45} />
      </g>
    ),
  },
  // Register, a new start: looking forward with a small smile, breathing slowly, holding the folder
  // that the pieces of her search go into (one for each field of the form)
  collect: {
    face: 'soft',
    breath: true,
    arms: ({ collect }) => (
      <>
        <path className="peep-ink is-shirt" d="M52 138 C42 156 38 176 40 192 L52 194 C52 178 56 162 64 150 Z" />
        <path className="peep-ink is-shirt" d="M148 138 C158 156 162 176 160 192 L148 194 C148 178 144 162 136 150 Z" />
        <Folder collect={collect} />
        <Hand
          d="M36 186 C34 196 38 206 46 206 L50 204 L50 188 C46 184 40 184 36 186 Z"
          fingers="M40 192 H48 M40 198 H48"
        />
        <Hand
          d="M164 186 C166 196 162 206 154 206 L150 204 L150 188 C154 184 160 184 164 186 Z"
          fingers="M160 192 H152 M160 198 H152"
        />
      </>
    ),
  },
  // Login, "I'm in good hands": calm, a small smile, a cup of coffee
  trust: {
    face: 'soft',
    tilt: -3,
    breath: true,
    arms: () => (
      <Holding>
        <Cup />
      </Holding>
    ),
  },
  // Forgot the password: scratching her head with a small smile
  scratch: {
    face: 'oops',
    tilt: 4,
    arms: () => (
      <>
        <ArmDownLeft />
        <path
          className="peep-ink is-shirt"
          d="M146 140 C162 130 168 110 160 94 C154 82 142 72 130 66 L124 74 C136 80 146 90 150 100 C154 114 148 126 136 132 Z"
        />
        <g className="peep-scratching">
          <Hand d="M112 64 C112 54 124 50 130 56 C134 62 130 70 122 70 Z" fingers="M117 56 L120 64 M123 54 L125 62" />
          <path className="peep-detail" d="M134 44 L138 38 M128 40 L129 33 M140 50 L146 46" />
        </g>
      </>
    ),
  },
  // Home, an interview today: standing, both hands tugging her shirt straight – excited, ready
  ready: {
    face: 'bright',
    breath: true,
    arms: () => (
      <>
        <path className="peep-ink is-shirt" d="M52 138 C44 160 46 184 56 200 L68 194 C60 180 60 162 64 148 Z" />
        <path className="peep-ink is-shirt" d="M148 138 C156 160 154 184 144 200 L132 194 C140 180 140 162 136 148 Z" />
        <g className="peep-tugging">
          <Hand d="M52 198 C56 190 68 192 70 198 C70 206 62 210 56 206 Z" fingers="M58 199 L58 206 M63 198 L63 207" />
          <Hand
            d="M148 198 C144 190 132 192 130 198 C130 206 138 210 144 206 Z"
            fingers="M142 199 L142 206 M137 198 L137 207"
          />
        </g>
      </>
    ),
    around: () => <path className="peep-detail" d="M66 60 L58 54 M64 72 L55 72 M134 60 L142 54" />,
  },
  // Home, an application waits for an answer: sitting, looking at her phone patiently
  phone: {
    face: 'down',
    tilt: 4,
    breath: true,
    arms: () => (
      <Holding>
        <rect className="peep-ink is-lilac" x="106" y="146" width="22" height="36" rx="3" />
        <rect className="peep-ink" x="109" y="150" width="16" height="25" rx="1.5" />
      </Holding>
    ),
  },
  // Reading with focus (the AI reads a message; the landing page's "ג׳ובטרק מזהה"): leaning forward,
  // her forearms on the desk, her eyes on the screen
  read: {
    face: 'focus',
    head: 'translate(0 5)',
    breath: true,
    arms: () => (
      <>
        <path
          className="peep-ink is-shirt"
          d="M52 138 C42 160 42 190 50 204 C60 214 78 214 92 212 L92 200 C80 202 66 200 62 194 C58 180 60 160 66 150 Z"
        />
        <path
          className="peep-ink is-shirt"
          d="M148 138 C158 160 158 190 150 204 C140 214 122 214 108 212 L108 200 C120 202 134 200 138 194 C142 180 140 160 134 150 Z"
        />
        <Hand d="M88 198 C96 195 101 201 99 209 C97 214 89 214 87 210 Z" fingers="M90 202 H97 M90 206 H98" />
        <Hand d="M112 198 C104 195 99 201 101 209 C103 214 111 214 113 210 Z" fingers="M110 202 H103 M110 206 H102" />
      </>
    ),
  },
  // Adding an application: sitting at the desk, writing in her notebook (on her side, to the left):
  // one forearm on the desk, the other hand moves the pen (.peep-pen-hand) while a field is filled
  write: {
    face: 'focus',
    head: 'translate(-2 5)',
    tilt: -5,
    breath: true,
    arms: () => (
      <>
        <path
          className="peep-ink is-shirt"
          d="M148 138 C158 160 158 190 150 204 C140 214 122 214 108 212 L108 200 C120 202 134 200 138 194 C142 180 140 160 134 150 Z"
        />
        <Hand d="M112 198 C104 195 99 201 101 209 C103 214 111 214 113 210 Z" fingers="M110 202 H103 M110 206 H102" />
        <path className="peep-ink is-shirt" d="M52 138 C40 160 30 186 18 204 L30 212 C42 196 56 176 64 150 Z" />
        <g className="peep-pen-hand">
          <path className="peep-ink is-lilac" d="M20 186 L25 189 L9 219 L5 217 Z" />
          <Hand d="M12 206 C16 198 28 198 30 206 C30 214 22 218 16 214 Z" fingers="M17 207 L17 213 M22 206 L22 214" />
        </g>
      </>
    ),
  },
  // The update page: sitting at the desk, one hand reaching to the laptop on her side (to the left),
  // pasting the message she got
  paste: {
    face: 'soft',
    head: 'translate(-2 2)',
    breath: true,
    arms: () => (
      <>
        <path
          className="peep-ink is-shirt"
          d="M148 138 C158 160 158 190 150 204 C140 214 122 214 108 212 L108 200 C120 202 134 200 138 194 C142 180 140 160 134 150 Z"
        />
        <Hand d="M112 198 C104 195 99 201 101 209 C103 214 111 214 113 210 Z" fingers="M110 202 H103 M110 206 H102" />
        <path className="peep-ink is-shirt" d="M52 138 C40 158 26 180 12 194 L22 204 C38 192 56 174 64 150 Z" />
        <g className="peep-pen-hand">
          <Hand d="M2 196 C6 188 18 188 20 196 C20 204 12 208 6 204 Z" fingers="M7 197 L7 203 M12 196 L12 204" />
        </g>
      </>
    ),
  },
  // Saved: the notebook is closed, both forearms resting on it, a big smile
  done: {
    face: 'bright',
    breath: true,
    arms: () => (
      <>
        <path
          className="peep-ink is-shirt"
          d="M52 138 C42 160 42 190 50 204 C60 214 78 214 92 212 L92 200 C80 202 66 200 62 194 C58 180 60 160 66 150 Z"
        />
        <path
          className="peep-ink is-shirt"
          d="M148 138 C158 160 158 190 150 204 C140 214 122 214 108 212 L108 200 C120 202 134 200 138 194 C142 180 140 160 134 150 Z"
        />
        <Hand d="M88 198 C96 195 101 201 99 209 C97 214 89 214 87 210 Z" fingers="M90 202 H97 M90 206 H98" />
        <Hand d="M112 198 C104 195 99 201 101 209 C103 214 111 214 113 210 Z" fingers="M110 202 H103 M110 206 H102" />
      </>
    ),
    around: () => (
      <g className="peep-blue">
        <Sparkle x={40} y={44} size={0.5} />
        <Sparkle x={164} y={50} size={0.7} />
      </g>
    ),
  },
  // The archive: asleep, her head resting on a neat stack of closed folders on the desk, her arms
  // around it, a small "Z" floating up. Her neck and collar are hidden (she leans forward).
  sleep: {
    // Her head lies sideways on her folded arms (her cheek on her arm), on a neat stack of closed
    // folders; her rounded back behind, a strand of hair falling over her sleeve, eyes closed
    face: 'sleep',
    head: 'translate(24 55)',
    tilt: -75,
    view: '0 64 200 168', // only the lower part of the drawing (her head is down)
    breath: true,
    noPonytail: true,
    torso: () => (
      <>
        <path className="peep-ink is-shirt" d="M38 210 C34 170 58 136 102 134 C146 136 168 170 162 210 Z" />
        <path className="peep-ink is-strap" d="M60 146 C90 156 124 176 150 200 L144 208 C118 186 86 166 56 156 Z" />
      </>
    ),
    arms: () => (
      <>
        <g className="peep-stack">
          <path className="peep-ink is-lilac" d="M46 214 H154 Q157 214 157 217 V227 Q157 230 154 230 H46 Q43 230 43 227 V217 Q43 214 46 214 Z" />
          <path className="peep-ink is-pink" d="M52 201 H150 Q153 201 153 204 V212 Q153 215 150 215 H52 Q49 215 49 212 V204 Q49 201 52 201 Z" />
          <path className="peep-detail" d="M60 214 V210 H80 V214 M120 230 V226 H140 V230" />
        </g>
        {/* her arms folded on the folders: the far one under, the near one on top */}
        <path
          className="peep-ink is-shirt"
          d="M40 196 C32 184 38 170 54 170 L146 175 C156 176 158 190 150 192 L56 200 C48 201 42 200 40 196 Z"
        />
        <Hand d="M148 176 C156 174 162 180 160 186 C158 191 151 192 148 190 Z" fingers="M152 180 H158 M152 185 H158" />
        <path
          className="peep-ink is-shirt"
          d="M162 198 C170 186 164 174 148 175 L52 182 C42 183 40 197 50 199 L146 205 C156 205 160 203 162 198 Z"
        />
        <Hand d="M52 183 C44 181 38 187 40 193 C42 198 49 199 52 197 Z" fingers="M48 187 H42 M48 192 H42" />
      </>
    ),
    around: () => (
      <>
        {/* a strand of her hair falling over her sleeve */}
        <path className="peep-ink is-hair" d="M72 150 C62 156 58 170 62 186 C66 180 70 173 78 166 Z" />
        <g className="peep-zz">
          <path className="peep-line" d="M124 126 H131 L124 134 H131" />
          <path className="peep-line" d="M138 104 H148 L138 115 H148" />
          <path className="peep-line" d="M156 78 H169 L156 92 H169" />
        </g>
      </>
    ),
  },
  // The profile: standing proudly next to her charts, one arm up pointing at them (to her right),
  // a big smile
  point: {
    face: 'bright',
    tilt: 4,
    breath: true,
    arms: () => (
      <>
        <ArmDownLeft />
        <path className="peep-ink is-shirt" d="M148 138 C162 128 172 118 182 106 L192 116 C182 128 168 140 152 152 Z" />
        <path className="peep-ink" d="M190 102 L196 93 Q199 90 201 93 L196 104 Z" />
        <Hand d="M180 106 C184 98 194 99 196 106 C197 113 190 118 184 116 Z" fingers="M184 108 H192 M184 112 H191" />
      </>
    ),
    around: () => (
      <g className="peep-blue">
        <Sparkle x={176} y={80} size={0.55} />
      </g>
    ),
  },
  // Home, in the morning: sitting at her desk, one arm stretching up over her head, her coffee in
  // the other hand, eyes closed for a moment
  stretch: {
    face: 'calm',
    tilt: -6,
    breath: true,
    arms: () => (
      <>
        <path className="peep-ink is-shirt" d="M56 136 C46 118 42 94 46 70 C50 60 62 52 74 50 L76 62 C66 64 60 70 58 78 C58 96 62 114 68 128 Z" />
        <Hand d="M72 46 C80 40 90 44 90 52 C90 60 82 64 76 62 Z" fingers="M78 46 L82 54 M84 45 L86 53" />
        <path className="peep-ink is-shirt" d={ARM_HOLD_RIGHT} />
        <Cup />
        <HoldingHand />
      </>
    ),
    around: () => <path className="peep-detail" d="M30 44 L22 40 M28 56 L19 56 M34 32 L28 25" />,
  },
  // Home, a task done: a high five – one arm up to the side with an open hand, a big smile
  five: {
    face: 'joy',
    hop: true,
    arms: () => (
      <>
        <ArmDownLeft />
        <path className="peep-ink is-shirt" d="M148 138 C160 124 168 104 170 84 L158 82 C156 100 150 116 136 128 Z" />
        <Hand
          d="M154 84 C150 72 154 58 164 58 C174 58 178 72 174 84 Z"
          fingers="M158 62 L158 72 M163 59 L163 71 M168 59 L168 71 M173 62 L172 72"
        />
      </>
    ),
    around: () => <path className="peep-detail" d="M182 54 L190 48 M184 68 L193 68 M180 40 L185 32" />,
  },
  // The update page, a file: holding a page at her chest and reading it
  sheet: {
    face: 'focus',
    head: 'translate(0 4)',
    breath: true,
    arms: () => (
      <Holding>
        <path className="peep-ink" d="M98 146 L134 142 L138 190 L102 194 Z" />
        <path className="peep-detail" d="M106 156 L128 153 M107 164 L130 161 M108 172 L126 170 M109 180 L131 177" />
      </Holding>
    ),
  },
  // The update page, recording: one hand cupped by her ear, listening, a soft smile
  listen: {
    face: 'soft',
    tilt: 6,
    breath: true,
    arms: () => (
      <>
        <ArmDownLeft />
        <path className="peep-ink is-shirt" d="M148 138 C160 124 158 104 144 92 L134 100 C142 108 144 120 136 128 Z" />
        <Hand d="M126 74 C132 68 142 72 142 82 C142 92 134 96 128 92 Z" fingers="M130 78 L138 77 M130 83 L139 83" />
      </>
    ),
    around: () => <path className="peep-detail" d="M150 62 C156 66 156 74 150 78 M158 56 C167 63 167 77 158 84" />,
  },
  // Walking on the application's path, arms down, a small smile
  walk: {
    face: 'soft',
    arms: () => (
      <>
        <ArmDownLeft />
        <ArmDownRight />
      </>
    ),
  },
  // Joy after an update to שיחה or ראיון: arms up, she jumps for a moment
  jump: {
    face: 'joy',
    hop: true,
    arms: () => <ArmsUp />,
  },
  // A job offer: arms up with great joy, small sparkles twinkling around her
  cheer: {
    face: 'joy',
    arms: () => <ArmsUp />,
    around: () => (
      <g className="peep-warm peep-twinkle">
        <Sparkle x={22} y={40} size={0.8} />
        <Sparkle x={180} y={34} />
        <Sparkle x={100} y={22} size={0.5} />
        <Sparkle x={176} y={110} size={0.45} />
        <Sparkle x={24} y={112} size={0.4} />
      </g>
    ),
  },
  // Rejected: not sad – one hand gently on her heart, a small smile
  heart: {
    face: 'calm',
    tilt: -4,
    breath: true,
    arms: () => (
      <>
        <ArmDownRight />
        <path
          className="peep-ink is-shirt"
          d="M52 138 C42 156 46 176 60 180 C74 184 96 172 112 160 L106 150 C92 160 76 168 68 166 C62 164 62 154 66 146 Z"
        />
        <Hand d="M104 148 C112 142 122 146 122 154 C122 162 114 166 106 164 Z" fingers="M110 150 L116 152 M108 155 L116 157" />
      </>
    ),
  },
}

// Her head. .peep-head lifts a little after a form was sent, or turns to the form and tilts when a
// field shows an error. .peep-face: her face for the pose, and the faces it can change to – hidden
// by the opacity attribute too, so she never looks puzzled by mistake while the styles load.
function Head({ part, face, ponytail = true }) {
  // translate: her head sits a little higher, on a longer neck
  if (part === 'back') {
    return (
      <g className="peep-head">
        <g transform="translate(0 -4)">
          <path className="peep-ink is-hair" d={HAIR_BACK} />
        </g>
      </g>
    )
  }
  return (
    <g className="peep-head">
      <g transform="translate(0 -4)">
      {ponytail && <path className="peep-ink is-hair" d={PONYTAIL} />}
      {ponytail && <path className="peep-ink is-lilac" d={HAIR_BAND} />}
      <ellipse className="peep-ink" cx="100" cy="84" rx="19" ry="23" />
      <path className="peep-ink is-hair" d={HAIR_CAP} />
      <path className="peep-detail" d={STRANDS} />
      {/* Her eyes, brows, nose and mouth move a little to where she looks (--look) */}
      <g className="peep-features">
        <path className="peep-detail" d={NOSE} />
        <path className="peep-line peep-face is-base" d={FACES[face]} />
        <path className="peep-line peep-face is-warm" d={FACES.warm} opacity="0" />
        <path className="peep-line peep-face is-bright" d={FACES.bright} opacity="0" />
        <path className="peep-line peep-face is-puzzled" d={FACES.puzzled} opacity="0" />
        <path className="peep-detail peep-glasses" d={GLASSES} />
      </g>
      </g>
    </g>
  )
}

// Her torso: the blue shirt with its white collar and buttons, the open yellow jacket, the bag strap
function Torso() {
  return (
    <g className="peep-body">
      <path className="peep-ink is-blouse" d={SHIRT} />
      <path className="peep-ink" d={NECK} />
      <path className="peep-detail" d={PLACKET} />
      {BUTTONS.map((y) => (
        <circle key={y} className="peep-ink" cx="100" cy={y} r="1.6" />
      ))}
      <path className="peep-ink is-shirt" d={JACKET_LEFT} />
      <path className="peep-ink is-shirt" d={JACKET_RIGHT} />
      <path className="peep-ink" d={COLLAR_LEFT} />
      <path className="peep-ink" d={COLLAR_RIGHT} />
      <path className="peep-ink is-strap" d={STRAP} />
    </g>
  )
}

function Pose({ name, on, collect, legs }) {
  const p = POSES[name]
  const headProps = p.shake
    ? { className: 'peep-shake' }
    : p.tilt || p.head
      ? { transform: [p.head, p.tilt && `rotate(${p.tilt} 100 108)`].filter(Boolean).join(' ') }
      : {}
  // Alive: a very slow breath, or a short jump of joy
  const life = [p.breath && 'peep-breathing', p.hop && 'peep-hopping'].filter(Boolean).join(' ')
  return (
    <g className={`peep-pose is-${name}${on ? ' is-on' : ''}`}>
      <g className={life || undefined}>
        {legs && <Legs kind={legs} />}
        <g {...headProps}>
          <Head part="back" />
        </g>
        {p.torso ? <g className="peep-body">{p.torso()}</g> : <Torso />}
        <g {...headProps}>
          <Head face={p.face} ponytail={!p.noPonytail} />
        </g>
        {/* her arms (the jacket's yellow sleeves) and what she holds, narrowed with her body */}
        <g className="peep-body">{p.arms({ collect })}</g>
        {p.around?.()}
      </g>
    </g>
  )
}

/**
 * The woman, decoration only (aria-hidden).
 * pose: the pose shown now. poses: all the poses she may take here – they fade softly into each
 *   other (opacity), e.g. ['upset', 'calm'] on the landing page. desk: the desk line under her.
 * face: 'warm' | 'bright' – a happier face for the same pose.
 * lifted: a small motion of hope – she lifts her head and smiles (after a form was sent).
 * puzzled: confused, not angry – she turns her head to the form, tilts it, and a small question
 *   mark appears next to her (only while the form shows an error).
 * collect (register): { note, mail, chat } – which pieces are already in her folder; when all are,
 *   the folder closes and she breathes out in relief.
 * look: -1 … 1 – she turns her head and eyes a little to the left (-1) or the right (1); the CSS
 *   variable --look-y (0 … 1, in style) makes her look down.
 * nod: she nods twice (she agrees with what she sees). style: extra CSS variables.
 * A pose may show only part of the drawing (view, e.g. asleep: her head is down) – size her by it.
 * legs: 'stand' | 'sit' | 'armchair' – her whole body, with legs (the application's path), seated on a
 *   bench, or seated in a soft armchair (the profile);
 *   walking: her legs step.
 */
export default function Peep({
  pose,
  poses = [pose],
  desk = false,
  face = null,
  lifted = false,
  puzzled = false,
  collect = {},
  look = 0,
  nod = false,
  legs = null,
  walking = false,
  style,
  className = '',
}) {
  const pen = `peep-pen-${useId().replace(/:/g, '')}`
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  // Reduced motion: the pieces are already in the folder, and it is closed
  const closed = pose === 'collect' && (still || FIELDS.every((field) => collect[field]))
  const view = legs === 'armchair' ? '0 -8 200 292' : legs ? '0 -8 200 322' : (POSES[pose]?.view ?? '0 -8 200 240')
  const classes = [
    'peep',
    face && `face-${face}`,
    lifted && 'is-lifted',
    puzzled && 'is-puzzled',
    closed && 'is-closed',
    nod && 'is-nodding',
    walking && 'is-walking',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <svg
      className={classes}
      viewBox={view}
      aria-hidden="true"
      focusable="false"
      style={{ '--look': look, ...style }}
    >
      <defs>
        {/* A pen line whose width changes: the drawing twice, each moved a little differently –
            where the two meet the line is thin, where they part it gets thicker */}
        <filter id={pen} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="wave" />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="1.6" result="one" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="1" seed="9" result="wave2" />
          <feDisplacementMap in="SourceGraphic" in2="wave2" scale="2.2" result="two" />
          <feMerge>
            <feMergeNode in="two" />
            <feMergeNode in="one" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${pen})`}>
        {poses.map((name) => (
          <Pose key={name} name={name} on={name === pose} collect={collect} legs={legs} />
        ))}
        {/* a small question mark in pen, on the form's side (hidden unless she is puzzled) */}
        <path
          className="peep-line peep-question"
          d="M150 34 C150 24 166 24 166 34 C166 40 158 42 158 49 M158 56 V57"
          opacity="0"
        />
        {desk && <path className="peep-line peep-desk" d="M0 230 C40 229 120 231 200 229" />}
      </g>
    </svg>
  )
}
