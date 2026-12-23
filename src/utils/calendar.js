// Interviews and calls from the sample data, for the sidebar month calendar
import { dayLetter, isSameDay, shortDate, startOfDay } from './dates.js'

/** 'YYYY-M-D' – one key per calendar day */
export function dayKey(date) {
  const d = new Date(date)
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

/** All interviews and calls, grouped by day: Map(dayKey → [{ type, at, location, app }], soonest first) */
export function eventsByDay(applications) {
  const days = new Map()
  applications
    .filter((app) => app.nextEvent)
    .map((app) => ({ ...app.nextEvent, app }))
    .sort((a, b) => new Date(a.at) - new Date(b.at))
    .forEach((event) => {
      const key = dayKey(event.at)
      days.set(key, [...(days.get(key) ?? []), event])
    })
  return days
}

/** The days of `month` laid out in weeks (Sunday first); null fills the blank cells */
export function monthGrid(month) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = Array.from({ length: first.getDay() }, () => null)
  for (let day = 1; day <= count; day++) cells.push(new Date(month.getFullYear(), month.getMonth(), day))
  while (cells.length % 7) cells.push(null)
  return cells
}

/** "היום · יום ד' 23.12", "מחר · יום ה' 24.12", "יום ו' 25.12" */
export function dayTitle(date, now = new Date()) {
  const tomorrow = startOfDay(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const day = `יום ${dayLetter(date)}' ${shortDate(date)}`
  if (isSameDay(date, now)) return `היום · ${day}`
  if (isSameDay(date, tomorrow)) return `מחר · ${day}`
  return day
}
