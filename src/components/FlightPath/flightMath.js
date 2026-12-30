// The math behind the flight line: a smooth curve through a few points, a little off like a line
// drawn with a pen, and where along it a point is (for the plane and the stops).
// Plain math, no measuring in the page, so it works the same before and after the page is drawn.

// The same "random" numbers every time for the same seed, so a line never changes between visits
function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Between every two points, one more point a little to the side: the line wobbles like a hand.
// Returns the points and, for each original point, its place in the new list.
function sketch(points, wobble, seed) {
  const random = seeded(seed)
  const out = []
  const places = []
  points.forEach(([x, y], i) => {
    places.push(out.length)
    out.push({ x, y })
    const next = points[i + 1]
    if (!next || !wobble) return
    const dx = next[0] - x
    const dy = next[1] - y
    const length = Math.hypot(dx, dy)
    if (length < wobble * 8) return
    const t = 0.35 + random() * 0.3
    const side = (random() * 2 - 1) * wobble
    out.push({ x: x + dx * t - (dy / length) * side, y: y + dy * t + (dx / length) * side })
  })
  return { points: out, places }
}

const STEPS = 24 // samples per curve, to know its length

function bezier(s, t) {
  const u = 1 - t
  return {
    x: u * u * u * s.p1.x + 3 * u * u * t * s.c1.x + 3 * u * t * t * s.c2.x + t * t * t * s.p2.x,
    y: u * u * u * s.p1.y + 3 * u * u * t * s.c1.y + 3 * u * t * t * s.c2.y + t * t * t * s.p2.y,
  }
}

function bezierSlope(s, t) {
  const u = 1 - t
  return {
    x: 3 * u * u * (s.c1.x - s.p1.x) + 6 * u * t * (s.c2.x - s.c1.x) + 3 * t * t * (s.p2.x - s.c2.x),
    y: 3 * u * u * (s.c1.y - s.p1.y) + 6 * u * t * (s.c2.y - s.c1.y) + 3 * t * t * (s.p2.y - s.c2.y),
  }
}

const round = (n) => Math.round(n * 10) / 10

/**
 * points: [[x, y], …] in the drawing's units. wobble: how far the line may stray (0 = smooth).
 * Returns { d, total, at(length) → { x, y, dx, dy }, lengthAt(pointIndex) }.
 */
export function buildFlight(points, { wobble = 0, seed = 1 } = {}) {
  const { points: pts, places } = sketch(points, wobble, seed)
  const segments = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const segment = {
      p1,
      c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
      p2,
    }
    // Lengths along the curve at every sample
    const table = [0]
    let last = p1
    for (let k = 1; k <= STEPS; k++) {
      const point = bezier(segment, k / STEPS)
      table.push(table[k - 1] + Math.hypot(point.x - last.x, point.y - last.y))
      last = point
    }
    segment.table = table
    segment.length = table[STEPS]
    segments.push(segment)
  }

  const starts = []
  let total = 0
  for (const s of segments) {
    starts.push(total)
    total += s.length
  }

  const d =
    `M${round(pts[0].x)} ${round(pts[0].y)}` +
    segments
      .map((s) => ` C${round(s.c1.x)} ${round(s.c1.y)} ${round(s.c2.x)} ${round(s.c2.y)} ${round(s.p2.x)} ${round(s.p2.y)}`)
      .join('')

  function at(length) {
    if (!segments.length) return { x: pts[0].x, y: pts[0].y, dx: -1, dy: 0 }
    const clamped = Math.min(Math.max(length, 0), total)
    let i = segments.length - 1
    while (i > 0 && starts[i] > clamped) i--
    const s = segments[i]
    const local = clamped - starts[i]
    let k = 1
    while (k < STEPS && s.table[k] < local) k++
    const before = s.table[k - 1]
    const span = s.table[k] - before || 1
    const t = (k - 1 + (local - before) / span) / STEPS
    const point = bezier(s, t)
    const slope = bezierSlope(s, Math.min(Math.max(t, 0.001), 0.999))
    return { x: point.x, y: point.y, dx: slope.x, dy: slope.y }
  }

  const lengthAt = (index) => starts[places[index]] ?? total

  return { d, total, at, lengthAt }
}

// A wobbly line between two points, for short strokes (the ground under a landed plane)
export function sketchLine(from, to, seed = 3) {
  return buildFlight([from, to], { wobble: 1.2, seed }).d
}
