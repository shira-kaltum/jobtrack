// Upcoming interviews and calls, from the sample data (the sidebar counter and the calendar page)
import { startOfDay, workWeek } from './dates.js'

/** All upcoming events, soonest first: [{ type, at, location, app }] */
export function upcomingEvents(applications, now = new Date()) {
  const today = startOfDay(now)
  return applications
    .filter((app) => app.nextEvent && new Date(app.nextEvent.at) >= today)
    .map((app) => ({ ...app.nextEvent, app }))
    .sort((a, b) => new Date(a.at) - new Date(b.at))
}

/** The events from today until the end of this week (Saturday), like the home "השבוע" card */
export function eventsThisWeek(applications, now = new Date()) {
  const weekEnd = workWeek(now)[5]
  weekEnd.setDate(weekEnd.getDate() + 2) // up to the start of Sunday
  return upcomingEvents(applications, now).filter((event) => new Date(event.at) < weekEnd)
}