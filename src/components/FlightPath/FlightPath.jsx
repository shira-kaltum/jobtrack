import { useLayoutEffect, useMemo, useRef } from 'react'
import PaperPlane from '../PaperPlane/PaperPlane.jsx'
import { buildFlight, sketchLine } from './flightMath.js'
import { cssEase, cssTime, easeFunction, prefersReducedMotion } from '../../utils/motion.js'
import './FlightPath.css'

const DEG = 180 / Math.PI

// The plane's place and turn for a direction of flight. Its nose follows the line, and it is never
// upside down: flying right it is mirrored instead (the plane is drawn with its nose to the left).
function planeTransform(x, y, dx, dy, scale, flip = dx > 0) {
  const angle = Math.atan2(dy, dx) * DEG + 180
  return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale} ${flip ? -scale : scale})`
}

function unit(dx, dy) {
  const length = Math.hypot(dx, dy) || 1
  return { x: dx / length, y: dy / length }
}

// "Up" next to a direction of flight: the side of the line that faces the top of the screen
function upOf(forward) {
  const a = { x: forward.y, y: -forward.x }
  return a.y < 0 || (a.y === 0 && a.x < 0) ? a : { x: -a.x, y: -a.y }
}

// After landing the plane rests a little forward and down from the end of its line,
// its nose a little down
const LAND_TILT = 0.09

/**
 * The flight line: one thin blue line, a little uneven as if drawn with a pen, that draws itself
 * (stroke-dashoffset) while the paper plane flies along it. Mustard stops on the way.
 *
 * Props:
 * - points: [[x, y], …] the way, in the drawing's units; width, height: the drawing's size
 * - progress: how much of the way is flown, 0–1. A new value: the line draws on to it (or back)
 * - start: where the line is when it first appears (default: progress – it does not move)
 * - progressAt, startAt: the same, as the index of a point in \points\ (e.g. a station);
 *   2.5 is halfway between points 2 and 3
 * - pace: 'whole' – `duration` is the time of any move; 'distance' – it is the time of the whole way
 * - stops: [{ at: index in points, label?, side?: 'below' | 'above' }] – dots (and labels) on the way;
 *   a dot fills and its label appears when the line reaches it
 * - plane (default true), planeScale; road: the way still ahead, in a faint line
 * - mood: the plane's moment at the end of the line – 'loop' (a small loop of joy), 'sparkle'
 *   (a little mustard sparkle where the line ends), 'land' (it comes down slowly and rests)
 * - play: true – the mood plays when the line arrives; false – its end is shown, still
 * - land: [forward, down] – where a landed plane rests, from the end of the line (× planeScale)
 * - vanish: the plane fades away over the last part of the way (it flies off)
 * - wobble, seed: how uneven the line is (0 = smooth), and which unevenness
 * - labelsHidden (default true): the whole drawing is decoration (aria-hidden). false: the labels
 *   are real text for screen readers, the drawing itself stays hidden
 * - onArrive: called once the line (and its mood) has arrived
 * Reduced motion: everything is shown at its end, nothing moves.
 */
export default function FlightPath({
  points,
  width,
  height,
  progress: progressValue = 1,
  start: startValue,
  progressAt,
  startAt,
  pace = 'whole',
  stops = [],
  plane = true,
  planeScale = 1,
  road = false,
  mood = null,
  play = false,
  land = [22, 10],
  vanish = false,
  wobble = 3,
  seed = 1,
  duration = '--journey-draw',
  delay = null,
  labelsHidden = true,
  className = '',
  style,
  onArrive,
}) {
  const pointsKey = JSON.stringify(points)
  const geo = useMemo(() => buildFlight(JSON.parse(pointsKey), { wobble, seed }), [pointsKey, wobble, seed])
  const stopsKey = stops.map((s) => s.at).join()
  // A point's place on the way (0–1); between two points, e.g. 2.5, the place halfway between them
  const fractionAt = (index) => {
    const low = Math.floor(index)
    const high = Math.ceil(index)
    const length = geo.lengthAt(low) + (geo.lengthAt(high) - geo.lengthAt(low)) * (index - low)
    return length / (geo.total || 1)
  }
  const progress = progressAt != null ? fractionAt(progressAt) : progressValue
  const start = startAt != null ? fractionAt(startAt) : startValue

  const lineRef = useRef(null)
  const planeRef = useRef(null)
  const groundRef = useRef(null)
  const sparkleRef = useRef(null)
  const stopRefs = useRef([])
  const labelRefs = useRef([])
  const shown = useRef(start ?? progress)
  const moodDone = useRef(false)
  const arriveRef = useRef(onArrive)
  arriveRef.current = onArrive

  // The end of the line, its direction, and where a mood happens
  const [landForward, landDown] = land
  const end = useMemo(() => {
    const at = geo.at(progress * geo.total)
    const forward = unit(at.dx, at.dy)
    const up = upOf(forward)
    const side = Math.sign(forward.x) || -1
    return {
      ...at,
      forward,
      up,
      flip: at.dx > 0,
      land: { x: at.x + side * landForward * planeScale, y: at.y + landDown * planeScale, dx: side, dy: LAND_TILT },
      sparkle: {
        x: at.x + forward.x * 15 * planeScale + up.x * 12 * planeScale,
        y: at.y + forward.y * 15 * planeScale + up.y * 12 * planeScale,
      },
    }
  }, [geo, progress, planeScale, landForward, landDown])

  useLayoutEffect(() => {
    const fractions = stopsKey ? stopsKey.split(',').map((i) => geo.lengthAt(Number(i)) / geo.total) : []
    const reduce = prefersReducedMotion()
    const ease = easeFunction()
    let frame = 0

    const setPlane = (x, y, dx, dy, flip) => {
      planeRef.current?.setAttribute('transform', planeTransform(x, y, dx, dy, planeScale, flip))
    }

    const paint = (value, moving) => {
      const line = lineRef.current
      if (line) {
        line.style.strokeDashoffset = String(1 - value)
        line.style.opacity = value > 0.002 ? '' : '0'
      }
      const at = geo.at(value * geo.total)
      setPlane(at.x, at.y, at.dx, at.dy)
      if (vanish && planeRef.current) planeRef.current.style.opacity = String(Math.min(1, (1 - value) / 0.3))
      fractions.forEach((fraction, i) => {
        const reached = value >= fraction - 0.001
        const dot = stopRefs.current[i]
        if (dot && dot.classList.contains('is-reached') !== reached) {
          dot.classList.toggle('is-reached', reached)
          if (reached && moving) {
            dot.animate([{ transform: 'scale(0.3)' }, { transform: 'scale(1)' }], {
              duration: cssTime('--motion-popup'),
              easing: cssEase(),
            })
          }
        }
        labelRefs.current[i]?.classList.toggle('is-reached', reached)
      })
    }

    // The end of a mood, still
    const paintMoodEnd = () => {
      if (mood === 'land') {
        setPlane(end.land.x, end.land.y, end.land.dx, end.land.dy)
        groundRef.current?.classList.add('is-shown')
      }
      if (mood === 'sparkle') sparkleRef.current?.classList.add('is-shown')
    }

    const finish = () => {
      moodDone.current = true
      paintMoodEnd()
      arriveRef.current?.()
    }

    // A moment over `time` ms: each frame gets the eased progress 0–1
    const run = (time, onFrame, done) => {
      let t0 = null
      const step = (now) => {
        if (t0 === null) t0 = now
        const t = Math.min((now - t0) / time, 1)
        onFrame(ease(t), t)
        if (t < 1) frame = requestAnimationFrame(step)
        else done()
      }
      frame = requestAnimationFrame(step)
    }

    const arrive = () => {
      if (!mood || !play || reduce || moodDone.current) return finish()
      if (mood === 'sparkle') {
        sparkleRef.current?.classList.add('is-shown', 'is-playing')
        return finish()
      }
      if (mood === 'loop') {
        const radius = 15 * planeScale
        const { forward, up, flip } = end
        const center = { x: end.x + up.x * radius, y: end.y + up.y * radius }
        return run(
          cssTime('--journey-loop'),
          (k) => {
            const a = k * Math.PI * 2
            const x = center.x + radius * (-up.x * Math.cos(a) + forward.x * Math.sin(a))
            const y = center.y + radius * (-up.y * Math.cos(a) + forward.y * Math.sin(a))
            setPlane(x, y, forward.x * Math.cos(a) + up.x * Math.sin(a), forward.y * Math.cos(a) + up.y * Math.sin(a), flip)
          },
          finish,
        )
      }
      // land: slowly forward and down, the nose coming level
      const from = unit(end.dx, end.dy)
      return run(
        cssTime('--journey-land'),
        (k) => {
          setPlane(
            end.x + (end.land.x - end.x) * k,
            end.y + (end.land.y - end.y) * k * k,
            from.x + (end.land.dx - from.x) * k,
            from.y + (end.land.dy - from.y) * k,
          )
        },
        finish,
      )
    }

    const from = shown.current
    const to = progress
    const wait = delay && !reduce ? cssTime(delay) : 0
    if (reduce || Math.abs(to - from) < 0.0005) {
      // Nothing to draw: the mood alone (a plane that lands where it already is)
      shown.current = to
      paint(to, false)
      const later = mood && play && !moodDone.current && wait > 0
      const timer = later ? setTimeout(arrive, wait) : 0
      if (!later) arrive()
      return () => {
        clearTimeout(timer)
        cancelAnimationFrame(frame)
      }
    }

    const time = cssTime(duration) * (pace === 'distance' ? Math.abs(to - from) : 1)
    paint(from, false)
    const timer = setTimeout(
      () =>
        run(
          time,
          (k) => {
            shown.current = from + (to - from) * k
            paint(shown.current, true)
          },
          arrive,
        ),
      wait,
    )
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [geo, progress, stopsKey, planeScale, mood, play, pace, duration, delay, end, vanish])

  const groundD =
    mood === 'land'
      ? sketchLine(
          [end.land.x - 17 * planeScale, end.land.y + 10.5 * planeScale],
          [end.land.x + 17 * planeScale, end.land.y + 10 * planeScale],
          seed + 2,
        )
      : null

  return (
    <div
      className={`flight ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, ...style }}
      aria-hidden={labelsHidden ? true : undefined}
    >
      <svg
        className="flight-svg"
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden={labelsHidden ? undefined : true}
        focusable="false"
      >
        {road && <path className="flight-road" d={geo.d} />}
        <path ref={lineRef} className="flight-line" d={geo.d} pathLength="1" />
        {stops.map((stop, i) => {
          const at = geo.at(geo.lengthAt(stop.at))
          return (
            <circle
              key={stop.at}
              ref={(el) => (stopRefs.current[i] = el)}
              className="flight-stop"
              cx={at.x}
              cy={at.y}
              r={stop.size ?? 4}
            />
          )
        })}
        {groundD && <path ref={groundRef} className="flight-ground" d={groundD} />}
        {mood === 'sparkle' && (
          <g transform={`translate(${end.sparkle.x.toFixed(1)} ${end.sparkle.y.toFixed(1)}) scale(${planeScale})`}>
            <g ref={sparkleRef} className="flight-sparkle">
              <path d="M0 -8 L0.4 -2.6 M0.2 2.8 L0 8 M-8 0.2 L-2.6 0 M2.7 -0.2 L8 0 M-4.8 -4.6 L-2.6 -2.5 M2.6 2.5 L4.7 4.8 M-4.6 4.8 L-2.5 2.6 M2.5 -2.6 L4.8 -4.6" />
            </g>
          </g>
        )}
        {plane && (
          <g ref={planeRef} className="flight-plane">
            <PaperPlane as="g" />
          </g>
        )}
      </svg>

      {stops.some((s) => s.label) && (
        <ol className="flight-labels">
          {stops.map((stop, i) => {
            if (!stop.label) return null
            const at = geo.at(geo.lengthAt(stop.at))
            return (
              <li
                key={stop.at}
                ref={(el) => (labelRefs.current[i] = el)}
                className={`flight-label is-${stop.side ?? 'below'}`}
                style={{ left: `${(at.x / width) * 100}%`, top: `${(at.y / height) * 100}%` }}
              >
                {stop.label}
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
