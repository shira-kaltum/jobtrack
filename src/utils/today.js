// Small things kept only for today (localStorage): the answer to "איך את מרגישה היום?" and the
// task she marked as done. Tomorrow they are gone, so the question comes back.

function dayKey(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// The value saved today under `name`, or null (another day, nothing saved, or no storage)
export function readToday(name, now = new Date()) {
  try {
    const saved = JSON.parse(localStorage.getItem(`jobtrack-${name}`))
    return saved?.day === dayKey(now) ? saved.value : null
  } catch {
    return null
  }
}

export function saveToday(name, value, now = new Date()) {
  try {
    localStorage.setItem(`jobtrack-${name}`, JSON.stringify({ day: dayKey(now), value }))
  } catch {
    // no storage (private mode): it is just not remembered
  }
}

// The part of the day: morning (until 12:00), noon (12:00–18:00) or evening (from 18:00).
// /home?time=morning|noon|evening shows another part, for the demo.
export function partOfDay(now = new Date(), demo = null) {
  if (['morning', 'noon', 'evening'].includes(demo)) return demo
  const hour = now.getHours()
  if (hour < 12) return 'morning'
  return hour < 18 ? 'noon' : 'evening'
}
