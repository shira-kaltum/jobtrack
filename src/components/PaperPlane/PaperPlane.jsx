import { buildFlight, sketchLine } from '../FlightPath/flightMath.js'
import './PaperPlane.css'

/*
 * The paper plane of the journey: a thin black sketch, no face and no colors, filled with the
 * paper color so a line behind it does not show through. Its nose points left (forward in RTL),
 * around the point 0,0, about 28 units long.
 */
function PlaneShape() {
  return (
    <>
      {/* The near wing: nose → tail tip → the fold → back to the nose */}
      <path
        className="paper-plane-sheet"
        d="M-17 0 C-8 -3.6 3 -8.2 13 -11.6 C10.4 -7.4 7.8 -3.4 5.2 0.7 C-2 0.9 -10 0.4 -17 0 Z"
      />
      {/* The keel under it, a little apart from the nose, as if drawn in a second stroke */}
      <path className="paper-plane-sheet" d="M-16 0.9 C-8 2.6 0.5 5.4 7.6 8.8 C6.8 6.1 6 3.4 5.2 1" />
      {/* The far wing's edge, seen over the near one, and the middle fold */}
      <path className="paper-plane-crease" d="M-9.5 -2.6 C-2.5 -5.2 4.5 -8 11 -10.4" />
      <path className="paper-plane-crease" d="M-15.4 0.4 C-6 0.8 0 1 5.2 0.8" />
    </>
  )
}

// The sheet on its way to becoming a plane (the add-application steps), in a 40×40 box around 0,0
const FOLDS = {
  // A flat sheet with a faint line down the middle
  flat: (
    <>
      <path
        className="paper-plane-sheet"
        d="M-9 -12.6 C-3 -12.9 3 -12.4 9.2 -12.8 C9 -4 9.3 4 9 12.6 C3 12.9 -3 12.5 -9.1 12.8 C-8.9 4 -9.2 -4 -9 -12.6 Z"
      />
      <path className="paper-plane-crease is-faint" d="M0 -12.2 C0.2 -4 -0.2 4 0 12.2" />
    </>
  ),
  // The two top corners folded to the middle
  corners: (
    <>
      <path
        className="paper-plane-sheet"
        d="M0 -13.2 C3 -10 6 -7 9 -4 C9.1 2 8.9 7 9 12.6 C3 12.8 -3 12.5 -9 12.7 C-9.1 7 -8.9 2 -9 -4 C-6 -7 -3 -10 0 -13.2 Z"
      />
      <path className="paper-plane-crease" d="M-9 -4 C-6 -1.4 -3 0.6 0 3 M9 -4 C6 -1.4 3 0.6 0 3" />
      <path className="paper-plane-crease is-faint" d="M0 -12.8 C0.2 -4 -0.2 4 0 12.2" />
    </>
  ),
  // Folded once more: a narrow dart
  dart: (
    <>
      <path
        className="paper-plane-sheet"
        d="M0 -15 C2 -7 4 1 6 9 C4 8 2 7 0 6 C-2 7 -4 8 -6 9 C-4 1 -2 -7 0 -15 Z"
      />
      <path className="paper-plane-crease" d="M0 -14.4 C0.2 -5 -0.2 0 0 6" />
    </>
  ),
  // Ready: the plane, its nose a little up
  ready: (
    <g transform="rotate(12)">
      <PlaneShape />
    </g>
  ),
}

const FOLD_ORDER =['flat', 'corners', 'dart', 'ready']

// The circle the plane flies around on empty screens and the 404 page
const CIRCLE_RADIUS = 28
// From just behind the plane, clockwise, most of the way around; the radius a little uneven, like a hand
const CIRCLE_TRAIL = buildFlight(
  Array.from({ length: 16 }, (_, i) => {
    const angle = ((-90 + 22 + i * 18) * Math.PI) / 180
    const radius = CIRCLE_RADIUS + Math.sin(i * 1.7) * 0.7
    return [Math.cos(angle) * radius, Math.sin(angle) * radius]
  }),
).d

const GROUND = sketchLine([-18, 11], [17, 10.6])

/**
 * The paper plane, on its own (an <svg>) or inside FlightPath's drawing (as="g").
 *
 * Props:
 * - pose: 'fly' (default), 'rest' (landed, on a short grey ground line – the archive),
 *   'circle' (flies around a hand-drawn circle – empty screens and 404)
 * - fold: for 'fly' on its own – 'flat' | 'corners' | 'dart' | 'ready' (default); a change of fold
 *   fades from one shape to the next
 * - takeoff: true → the plane flies up and away, leaving a short line behind it
 * Always decoration: aria-hidden.
 */
export default function PaperPlane({ as = 'svg', pose = 'fly', fold = 'ready', takeoff = false, className = '' }) {
  if (as === 'g') {
    return (
      <g className="paper-plane">
        <PlaneShape />
      </g>
    )
  }

  if (pose === 'rest') {
    return (
      <svg className={`paper-plane is-rest ${className}`} viewBox="-20 -14 40 28" aria-hidden="true" focusable="false">
        <path className="paper-plane-ground" d={GROUND} />
        <g transform="translate(0 4) rotate(-5)">
          <PlaneShape />
        </g>
      </svg>
    )
  }

  if (pose === 'circle') {
    return (
      <svg className={`paper-plane is-circle ${className}`} viewBox="-40 -40 80 80" aria-hidden="true" focusable="false">
        <g className="paper-plane-orbit">
          <path className="paper-plane-trail" d={CIRCLE_TRAIL} />
          <g transform={`translate(0 ${-CIRCLE_RADIUS}) scale(0.8)`}>
            <PlaneShape />
          </g>
        </g>
      </svg>
    )
  }

  return (
    <svg
      className={`paper-plane is-fly${takeoff ? ' is-taking-off' : ''} ${className}`}
      viewBox="-20 -20 40 40"
      aria-hidden="true"
      focusable="false"
    >
      {/* After take-off: a short line that the plane draws behind it */}
      <path className="paper-plane-wake" d="M2 2 C-8 0 -16 -8 -30 -22" pathLength="1" />
      <g className="paper-plane-body">
        {FOLD_ORDER.map((name) => (
          <g key={name} className={`paper-plane-fold${name === fold ? ' is-shown' : ''}`}>
            {/* The paper shapes a little larger, so the sheet is as big as the plane it becomes */}
            {name === 'ready' ? FOLDS[name] : <g transform="scale(1.25)">{FOLDS[name]}</g>}
          </g>
        ))}
      </g>
    </svg>
  )
}
