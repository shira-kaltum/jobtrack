// Sample reminders for the bell, built from the dummy data (no backend):
// interviews and calls in the coming week, then applications that wait for a follow-up.
import { needsFollowUp } from '../data/applications.js'
import { dayLetter, daysSince, daysText, isSameDay, startOfDay, timeOf } from './dates.js'

// "ראיון ב-Wix", "שיחה עם Monday"
const EVENT_TEXT = {
  interview: (company) => `ראיון ${withPrefix('ב', company)}`,
  screening: (company) => `שיחה עם ${company}`,
}
const WEEK_DAYS = 7

// Hebrew prefix (ב / מ) before a company name: "באלביט", but "ב-Wix" before Latin letters
export const withPrefix = (prefix, name) => (/^[A-Za-z0-9]/.test(name) ? `${prefix}-${name}` : `${prefix}${name}`)

// "היום ב-10:00", "מחר ב-14:00", "ביום ה' ב-11:00"
function whenText(date, now) {
  const tomorrow = startOfDay(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const day = isSameDay(date, now) ? 'היום' : isSameDay(date, tomorrow) ? 'מחר' : `ביום ${dayLetter(date)}'`
  return `${day} ב-${timeOf(date)}`
}

/** Returns [{ id, icon, text, meta, to }] – soonest event first, then the longest wait */
export function getReminders(applications, now = new Date()) {
  const until = startOfDay(now)
  until.setDate(until.getDate() + WEEK_DAYS)

  const events = applications
    .filter((app) => app.nextEvent && new Date(app.nextEvent.at) >= startOfDay(now) && new Date(app.nextEvent.at) < until)
    .sort((a, b) => new Date(a.nextEvent.at) - new Date(b.nextEvent.at))
    .map((app) => ({
      id: `event-${app.id}`,
      icon: 'calendar',
      text: `${EVENT_TEXT[app.nextEvent.type](app.company)} ${whenText(app.nextEvent.at, now)}`,
      meta: app.nextEvent.address || app.nextEvent.location,
      to: `/applications/${app.id}`,
    }))

  const followUps = applications
    .filter((app) => needsFollowUp(app, now))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
    .map((app) => ({
      id: `check-${app.id}`,
      icon: 'bell',
      text: `${app.company} לא ענו כבר ${daysText(daysSince(app.updatedAt, now))}`,
      meta: 'אולי שווה לשלוח להם הודעה קצרה?',
      to: `/applications/${app.id}`,
    }))

  return [...events, ...followUps]
}