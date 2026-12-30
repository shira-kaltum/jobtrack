import { useId } from 'react'
import './Peep.css'

/*
 * The woman of JobTrack's story, drawn in a thin black pen line, a little imperfect (an SVG filter
 * moves the line a little). The same woman on the landing page and the login pages.
 * Her shapes are filled with the page itself (no full colors, no black areas); every line has
 * fill="none". Small touches of color only: mustard for her nerves, blue for coffee and sparkles.
 * Long hair behind her shoulders, a side-swept fringe. She sits at a desk (desk: the line under her).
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
  // open eyes looking forward, a small smile: hope
  soft: 'M84 89 Q90 86 96 88 M104 88 Q110 86 116 89 M88 100 Q90 98 92 100 M108 100 Q110 98 112 100 M93 115 Q100 119 107 115',
  // her head lifted: brows up, smiling eyes, a bigger smile (after a form was sent)
  bright:
    'M84 86 Q90 82 96 85 M104 85 Q110 82 116 86 M86 100 Q90 96 94 100 M106 100 Q110 96 114 100 M90 113 Q100 123 110 113',
  // one brow up, a small sideways smile: "oops"
  oops: 'M84 89 Q90 86 96 89 M104 84 Q110 80 116 84 M88 100 Q90 97 92 100 M108 100 Q110 97 112 100 M92 116 Q101 120 109 112',
  // looking down at her phone, a small patient smile
  down: 'M84 90 Q90 87 96 89 M104 89 Q110 87 116 90 M87 103 Q90 105 93 103 M107 103 Q110 105 113 103 M94 116 Q100 119 106 116',
  // confused, not angry: one brow up, eyes open, a small unsure mouth (a form field is missing)
  puzzled:
    'M84 90 Q90 87 96 90 M104 84 Q110 80 116 84 M88 100 Q90 97 92 100 M108 100 Q110 97 112 100 M94 117 Q98 115 101 117 Q104 119 107 116',
  // eyes closed with joy, an open smile
  joy: 'M84 87 Q90 83 96 86 M104 86 Q110 83 116 87 M86 101 Q90 97 94 101 M106 101 Q110 97 114 101 M89 112 Q100 128 111 112 Z',
}

// Her arms (shapes) and hands
const ARM_DOWN = 'M70 158 C60 176 58 200 62 228 L74 228 C72 204 72 184 78 168 Z'
const ARM_CUP_RIGHT =
  'M130 156 C146 166 154 188 148 202 C142 210 128 200 118 188 L124 180 C132 190 140 194 142 190 C146 180 140 168 128 164 Z'

// Register: the crumpled notes start around her (x, y, tilt r) and fly into the folder in her hands
// (tx, ty: to the folder's mouth)
const NOTES = [
  { x: 34, y: 40, r: -14, tx: 62, ty: 132 },
  { x: 170, y: 30, r: 12, tx: -64, ty: 142 },
  { x: 182, y: 120, r: -8, tx: -76, ty: 52 },
]

function Cup() {
  return (
    <g className="peep-blue">
      <path className="peep-cup" d="M104 172 H124 L122 192 H106 Z M123 176 C130 176 130 186 122 186" />
      <path d="M110 166 C107 162 113 160 110 156 M117 166 C114 162 120 160 117 156" />
    </g>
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

/** Everything that differs from pose to pose: the face, the arms, small touches around her. */
const POSES = {
  // Frustrated: both hands holding her head (it trembles), a nerve cloud above her
  upset: {
    face: 'upset',
    shake: true,
    arms: (
      <>
        <path className="peep-ink" d="M66 152 C50 146 40 128 44 110 C47 96 58 86 68 80 L76 88 C66 96 58 104 56 114 C55 126 62 138 74 146 Z" />
        <path className="peep-ink" d="M134 152 C150 146 160 128 156 110 C153 96 142 86 132 80 L124 88 C134 96 142 104 144 114 C145 126 138 138 126 146 Z" />
        <ellipse className="peep-ink" cx="72" cy="80" rx="8" ry="11" transform="rotate(-20 72 80)" />
        <ellipse className="peep-ink" cx="128" cy="80" rx="8" ry="11" transform="rotate(20 128 80)" />
      </>
    ),
    around: (
      <g className="peep-warm">
        <path d="M66 32 A10 10 0 0 1 74 16 A12 12 0 0 1 96 10 A12 12 0 0 1 118 14 A10 10 0 0 1 124 32 A8 8 0 0 1 114 40 H74 A8 8 0 0 1 66 32 Z" />
        <path d="M80 28 L85 21 L90 28 L95 21 L100 28 L105 21 L110 28 L115 21" />
        <path d="M42 74 L33 69 M40 86 L30 86 M158 74 L167 69 M160 86 L170 86" />
      </g>
    ),
  },
  // Calm: one hand down, a cup of coffee in the other, leaning back, a small sparkle
  calm: {
    face: 'calm',
    tilt: -5,
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d={ARM_DOWN} />
        <path className="peep-ink" d={ARM_CUP_RIGHT} />
      </>
    ),
    around: (
      <>
        <Cup />
        <g className="peep-blue">
          <Sparkle x={164} y={70} />
          <Sparkle x={184} y={46} size={0.45} />
        </g>
      </>
    ),
  },
  // Register, a new start: looking forward with a small smile, breathing slowly in relief, holding the
  // folder that the crumpled notes fly into – at last she collects everything
  collect: {
    face: 'soft',
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d="M70 158 C58 170 52 184 52 196 L62 198 C62 186 68 174 78 166 Z" />
        <path className="peep-ink" d="M130 158 C142 170 148 184 148 196 L138 198 C138 186 132 174 122 166 Z" />
      </>
    ),
    around: (
      <>
        <path className="peep-ink" d="M58 170 H88 L94 164 H142 V214 H58 Z" />
        {NOTES.map((note, i) => (
          <g key={i} transform={`translate(${note.x} ${note.y})`}>
            <g
              className="peep-note"
              style={{ '--i': i, '--tx': `${note.tx}px`, '--ty': `${note.ty}px`, '--r': `${note.r}deg` }}
            >
              <rect x="-11" y="-11" width="22" height="22" />
              <path d="M-11 -3 L2 2 L11 -7 M2 2 L-3 11" />
            </g>
          </g>
        ))}
        <path className="peep-ink" d="M52 180 H148 L142 224 H58 Z" />
        <path className="peep-line" d="M86 200 H114" />
        <ellipse className="peep-ink" cx="55" cy="196" rx="7" ry="9" />
        <ellipse className="peep-ink" cx="145" cy="196" rx="7" ry="9" />
      </>
    ),
  },
  // Welcome back, "I'm in good hands": calm, a small smile, a cup of coffee
  trust: {
    face: 'soft',
    tilt: -3,
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d={ARM_DOWN} />
        <path className="peep-ink" d={ARM_CUP_RIGHT} />
      </>
    ),
    around: <Cup />,
  },
  // Forgot the password: scratching her head with a small smile
  scratch: {
    face: 'oops',
    tilt: 4,
    arms: (
      <>
        <path className="peep-ink" d={ARM_DOWN} />
        <path className="peep-ink" d="M132 154 C152 150 166 130 162 112 C158 98 146 84 132 72 L126 80 C138 92 148 102 150 112 C152 126 142 140 126 146 Z" />
        <g className="peep-scratching">
          <ellipse className="peep-ink" cx="128" cy="72" rx="8" ry="10" transform="rotate(30 128 72)" />
          <path className="peep-line" d="M142 58 L147 52 M135 54 L137 46 M148 66 L155 62" />
        </g>
      </>
    ),
  },
  // Home, an interview today: standing in front of the laptop, both hands tugging her shirt
  // straight – excited, getting ready
  ready: {
    face: 'bright',
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d="M70 158 C60 172 58 190 64 206 L75 203 C70 189 72 175 78 166 Z" />
        <path className="peep-ink" d="M130 158 C140 172 142 190 136 206 L125 203 C130 189 128 175 122 166 Z" />
        <path className="peep-line" d="M66 206 Q100 214 134 206" />
        <g className="peep-tugging">
          <ellipse className="peep-ink" cx="70" cy="207" rx="7" ry="6" />
          <ellipse className="peep-ink" cx="130" cy="207" rx="7" ry="6" />
        </g>
      </>
    ),
    around: (
      <>
        {/* the laptop on a small table next to her, its screen lit in blue */}
        <g className="peep-blue">
          <path className="peep-cup" d="M150 178 L190 172 L192 206 L152 210 Z" />
        </g>
        <path className="peep-line" d="M144 212 H198 M171 212 V230" />
        {/* a little excitement */}
        <path className="peep-line" d="M58 70 L50 64 M56 82 L47 82 M142 70 L150 64" />
      </>
    ),
  },
  // Home, an application waits for an answer: sitting, looking at her phone patiently, a small smile
  phone: {
    face: 'down',
    tilt: 4,
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d={ARM_DOWN} />
        <path className="peep-ink" d={ARM_CUP_RIGHT} />
      </>
    ),
    around: (
      <>
        <rect className="peep-ink" x="105" y="164" width="18" height="30" rx="3" />
        <g className="peep-blue">
          <path d="M110 172 H118 M110 177 H116" />
        </g>
      </>
    ),
  },
  // Joy after an update to שיחה or ראיון: arms up, she jumps for a moment
  jump: {
    face: 'joy',
    hop: true,
    arms: <ArmsUp />,
  },
  // A job offer: arms up with great joy, small mustard sparkles twinkling around her
  cheer: {
    face: 'joy',
    arms: <ArmsUp />,
    around: (
      <g className="peep-warm peep-twinkle">
        <Sparkle x={24} y={60} size={0.8} />
        <Sparkle x={178} y={52} />
        <Sparkle x={100} y={22} size={0.5} />
        <Sparkle x={170} y={128} size={0.45} />
        <Sparkle x={30} y={130} size={0.4} />
      </g>
    ),
  },
  // Rejected: not sad – one hand gently on her heart, a small smile
  heart: {
    face: 'calm',
    tilt: -4,
    breath: true,
    arms: (
      <>
        <path className="peep-ink" d="M130 158 C140 176 142 200 138 228 L126 228 C128 204 128 184 122 168 Z" />
        <path className="peep-ink" d="M70 158 C60 172 62 188 74 192 C86 196 104 186 116 176 L110 168 C100 176 88 182 80 180 C74 178 74 170 78 164 Z" />
        <ellipse className="peep-ink" cx="116" cy="172" rx="9" ry="7" transform="rotate(-20 116 172)" />
      </>
    ),
  },
}

// Both arms up (joy)
function ArmsUp() {
  return (
    <>
      <path className="peep-ink" d="M66 152 C54 140 46 118 44 96 L54 94 C56 114 62 132 74 146 Z" />
      <path className="peep-ink" d="M134 152 C146 140 154 118 156 96 L146 94 C144 114 138 132 126 146 Z" />
      <ellipse className="peep-ink" cx="49" cy="88" rx="8" ry="10" />
      <ellipse className="peep-ink" cx="151" cy="88" rx="8" ry="10" />
    </>
  )
}
// Her head; .peep-head lifts a little after a form was sent and her face brightens (.peep-face),
// or turns to the form and tilts, confused, when a field is missing
function Head({ part, face }) {
  if (part === 'back') {
    return (
      <g className="peep-head">
        <path className="peep-ink" d={HAIR_BACK} />
      </g>
    )
  }
  return (
    <g className="peep-head">
      <ellipse className="peep-ink" cx="100" cy="102" rx="25" ry="29" />
      <path className="peep-ink" d={HAIR_FRONT} />
      <path className="peep-line" d="M104 64 C100 70 94 76 86 84" />
      <path className="peep-line peep-face" d={FACES[face]} />
      <path className="peep-line peep-face is-bright" d={FACES.bright} />
      <path className="peep-line peep-face is-puzzled" d={FACES.puzzled} />
    </g>
  )
}

function Pose({ name, on }) {
  const p = POSES[name]
  const headProps = p.shake
    ? { className: 'peep-shake' }
    : p.tilt
      ? { transform: `rotate(${p.tilt} 100 130)` }
      : {}
  // Alive: a very slow breath, or a short jump of joy
  const life = [p.breath && 'peep-breathing', p.hop && 'peep-hopping'].filter(Boolean).join(' ')
  return (
    <g className={`peep-pose is-${name}${on ? ' is-on' : ''}`}>
      <g className={life || undefined}>
        <g {...headProps}>
          <Head part="back" />
        </g>
        <path className="peep-ink" d={TORSO} />
        <path className="peep-line" d={NECK} />
        <g {...headProps}>
          <Head face={p.face} />
        </g>
        {p.arms}
        {p.around}
      </g>
    </g>
  )
}

/**
 * The woman, decoration only (aria-hidden).
 * pose: the pose shown now. poses: all the poses she may take here – they fade softly into each
 * other (opacity), e.g. ['upset', 'calm'] on the landing page. desk: the desk line under her.
 * lifted: a small motion of hope – she lifts her head and smiles (after a form was sent).
 * puzzled: confused, not angry – she turns her head to the form, tilts it, and a small question
 * mark appears next to her (a field of the form is missing or wrong).
 */
export default function Peep({ pose, poses = [pose], desk = false, lifted = false, puzzled = false, className = '' }) {
  const pen = `peep-pen-${useId().replace(/:/g, '')}`
  return (
    <svg
      className={`peep${lifted ? ' is-lifted' : ''}${puzzled ? ' is-puzzled' : ''} ${className}`}
      viewBox="0 -8 200 240"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={pen} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.8" />
        </filter>
      </defs>
      <g filter={`url(#${pen})`}>
        {poses.map((name) => (
          <Pose key={name} name={name} on={name === pose} />
        ))}
        {/* a small question mark in pen, on the form's side */}
        <path className="peep-line peep-question" d="M158 36 C158 26 174 26 174 36 C174 42 166 44 166 51 M166 58 V59" />
        {desk && <path className="peep-line peep-desk" d="M0 230 C40 229 120 231 200 229" />}
      </g>
    </svg>
  )
}
