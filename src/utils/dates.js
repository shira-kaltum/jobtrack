// Hebrew date helpers for the UI

const DAY_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']

export function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function isSameDay(a, b) {
  return startOfDay(a).getTime() === startOfDay(b).getTime()
}

function daysBetween(from, to) {
  return Math.round((startOfDay(to) - startOfDay(from)) / 86400000)
}

// 'א' for Sunday … 'ש' for Saturday
export function dayLetter(date) {
  return DAY_LETTERS[new Date(date).getDay()]
}

// 'HH:MM'
export function timeOf(date) {
  const d = new Date(date)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

// '10:00–10:45' (or just '10:00' when there is no end time)
export function timeRange(start, end) {
  return end ? `${timeOf(start)}–${timeOf(end)}` : timeOf(start)
}

// How long, in words: 'יום', 'יומיים', 'שבוע', 'שבועיים', '5 ימים'
export function daysText(days) {
  if (days === 1) return 'יום'
  if (days === 2) return 'יומיים'
  if (days === 7) return 'שבוע'
  if (days === 14) return 'שבועיים'
  return `${days} ימים`
}

// '12.11'
export function shortDate(date) {
  const d = new Date(date)
  return `${d.getDate()}.${d.getMonth() + 1}`
}

// '12.11.2026'
export function fullDate(date) {
  return `${shortDate(date)}.${new Date(date).getFullYear()}`
}

// Whole days from `date` until today (0 = today)
export function daysSince(date, now = new Date()) {
  return Math.max(0, daysBetween(date, now))
}

// "היום", "אתמול", "לפני יומיים", "לפני שבוע", "לפני 4 שבועות", …
export function timeAgo(date, now = new Date()) {
  const days = daysBetween(date, now)
  if (days <= 0) return 'היום'
  if (days === 1) return 'אתמול'
  if (days === 2) return 'לפני יומיים'
  if (days < 7) return `לפני ${days} ימים`
  const weeks = Math.floor(days / 7)
  if (weeks === 1) return 'לפני שבוע'
  if (weeks === 2) return 'לפני שבועיים'
  if (days < 30) return `לפני ${weeks} שבועות`
  const months = Math.floor(days / 30)
  return months === 1 ? 'לפני חודש' : `לפני ${months} חודשים`
}

// "היום 10:00", "מחר 14:00", "יום ו' 14:00", or "23.12 · 11:00" for later dates
export function eventWhen(date, now = new Date()) {
  const days = daysBetween(now, date)
  const time = timeOf(date)
  if (days === 0) return `היום ${time}`
  if (days === 1) return `מחר ${time}`
  if (days > 1 && days < 7) return `יום ${dayLetter(date)}' ${time}`
  const d = new Date(date)
  return `${d.getDate()}.${d.getMonth() + 1} · ${time}`
}

// "היום", "מחר", or the weekday ("יום ה'")
export function relativeDay(date, now = new Date()) {
  const days = daysBetween(now, date)
  if (days === 0) return 'היום'
  if (days === 1) return 'מחר'
  return `יום ${dayLetter(date)}'`
}

// "23 בדצמבר"
const LONG_DATE = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long' })
export function longDate(date) {
  return LONG_DATE.format(new Date(date))
}

// Six days (Sunday–Friday) of the current week; on Saturday, the coming week
export function workWeek(now = new Date()) {
  const start = startOfDay(now)
  const weekday = start.getDay() // 0 = Sunday … 6 = Saturday
  // Back to this week's Sunday; on Saturday jump forward to tomorrow's Sunday
  start.setDate(start.getDate() + (weekday === 6 ? 1 : -weekday))
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}
