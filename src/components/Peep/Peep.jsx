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
  // smiling eyes, a smile: looking forward
  smile:
    'M84 88 Q90 84 96 87 M104 87 Q110 84 116 88 M86 101 Q90 97 94 101 M106 101 Q110 97 114 101 M90 114 Q100 123 110 114',
  // one brow up, a small sideways smile: "oops"
  oops: 'M84 89 Q90 86 96 89 M104 84 Q110 80 116 84 M88 100 Q90 97 92 100 M108 100 Q110 97 112 100 M92 116 Q101 120 109 112',
  // eyes closed with joy, an open smile
  joy: 'M84 87 Q90 83 96 86 M104 86 Q110 83 116 87 M86 101 Q90 97 94 101 M106 101 Q110 97 114 101 M89 112 Q100 128 111 112 Z',
}

// Her arms (shapes) and hands
const ARM_DOWN = 'M70 158 C60 176 58 200 62 228 L74 228 C72 204 72 184 78 168 Z'
const ARM_CUP_RIGHT =
  'M130 156 C146 166 154 188 148 202 C142 210 128 200 118 188 L124 180 C132 190 140 194 142 190 C146 180 140 168 128 164 Z'
const ARM_CUP_LEFT =
  'M70 156 C54 166 46 188 52 202 C58 210 72 200 82 188 L76 180 C68 190 60 194 58 190 C54 180 60 168 72 164 Z'

function Cup({ side }) {
  return side === 'left' ? (
    <g className="peep-blue">
      <path className="peep-cup" d="M96 172 H76 L78 192 H94 Z M77 176 C70 176 70 186 78 186" />
      <path d="M90 166 C93 162 87 160 90 156 M83 166 C86 162 80 160 83 156" />
    </g>
  ) : (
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
    arms: (
      <>
        <path className="peep-ink" d={ARM_DOWN} />
        <path className="peep-ink" d={ARM_CUP_RIGHT} />
      </>
    ),
    around: (
      <>
        <Cup side="right" />
        <g className="peep-blue">
          <Sparkle x={164} y={70} />
          <Sparkle x={184} y={46} size={0.45} />
        </g>
      </>
    ),
  },
  // Hope, a new start: smiling, looking forward, her arms open
  hope: {
    face: 'smile',
    tilt: 3,
    arms: (
      <>
        <path className="peep-ink" d="M66 154 C50 150 36 140 26 124 L34 116 C44 130 56 138 72 144 Z" />
        <path className="peep-ink" d="M134 154 C150 150 164 140 174 124 L166 116 C156 130 144 138 128 144 Z" />
        <ellipse className="peep-ink" cx="29" cy="118" rx="7" ry="9" transform="rotate(-30 29 118)" />
        <ellipse className="peep-ink" cx="171" cy="118" rx="7" ry="9" transform="rotate(30 171 118)" />
      </>
    ),
    around: (
      <g className="peep-blue">
        <Sparkle x={36} y={70} size={0.7} />
        <Sparkle x={168} y={62} />
      </g>
    ),
  },
  // Welcome back: a cup of coffee in one hand, waving with the other
  wave: {
    face: 'smile',
    tilt: -3,
    arms: (
      <>
        <path className="peep-ink" d={ARM_CUP_LEFT} />
        <g className="peep-waving">
          <path className="peep-ink" d="M132 154 C150 150 162 136 164 118 C165 106 164 96 162 88 L152 88 C154 98 154 108 152 118 C150 130 140 140 128 146 Z" />
          <ellipse className="peep-ink" cx="157" cy="80" rx="9" ry="11" />
          <path className="peep-line" d="M176 72 Q182 80 176 88 M184 66 Q193 80 184 94" />
        </g>
      </>
    ),
    around: <Cup side="left" />,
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
  // Joy, after a form was sent: both arms up, sparkles
  joy: {
    face: 'joy',
    arms: (
      <>
        <path className="peep-ink" d="M66 152 C54 140 46 118 44 96 L54 94 C56 114 62 132 74 146 Z" />
        <path className="peep-ink" d="M134 152 C146 140 154 118 156 96 L146 94 C144 114 138 132 126 146 Z" />
        <ellipse className="peep-ink" cx="49" cy="88" rx="8" ry="10" />
        <ellipse className="peep-ink" cx="151" cy="88" rx="8" ry="10" />
      </>
    ),
    around: (
      <g className="peep-blue">
        <Sparkle x={26} y={60} size={0.8} />
        <Sparkle x={176} y={54} />
        <Sparkle x={100} y={24} size={0.5} />
      </g>
    ),
  },
}

function Head({ part, face }) {
  if (part === 'back') return <path className="peep-ink" d={HAIR_BACK} />
  return (
    <>
      <ellipse className="peep-ink" cx="100" cy="102" rx="25" ry="29" />
      <path className="peep-ink" d={HAIR_FRONT} />
      <path className="peep-line" d="M104 64 C100 70 94 76 86 84" />
      <path className="peep-line" d={FACES[face]} />
    </>
  )
}

function Pose({ name, on }) {
  const p = POSES[name]
  const headProps = p.shake
    ? { className: 'peep-shake' }
    : p.tilt
      ? { transform: `rotate(${p.tilt} 100 130)` }
      : {}
  return (
    <g className={`peep-pose is-${name}${on ? ' is-on' : ''}`}>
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
  )
}

/**
 * The woman, decoration only (aria-hidden).
 * pose: the pose shown now. poses: all the poses she may take here – they fade softly into each
 * other (opacity), e.g. ['hope', 'joy'] for the register page. desk: the desk line under her.
 */
export default function Peep({ pose, poses = [pose], desk = false, className = '' }) {
  const pen = `peep-pen-${useId().replace(/:/g, '')}`
  return (
    <svg className={`peep ${className}`} viewBox="0 -8 200 240" aria-hidden="true" focusable="false">
      <defs>
        <filter id={pen} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#${pen})`}>
        {poses.map((name) => (
          <Pose key={name} name={name} on={name === pose} />
        ))}
        {desk && <path className="peep-line peep-desk" d="M0 230 C40 229 120 231 200 229" />}
      </g>
    </svg>
  )
}
