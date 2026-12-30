import { needsFollowUp } from '../../data/applications.js'
import { daysSince, daysText, isSameDay, timeRange } from '../../utils/dates.js'

/**
 * What today is about, in this order: an interview today (her laptop shows the company, the hour,
 * the place and who she meets), an application that waits long for an answer (her phone shows it),
 * or nothing urgent (the laptop says "הכל במקום").
 */
export function dayScene(applications, now) {
  const today = applications.find(
    (app) => app.nextEvent?.type === 'interview' && isSameDay(app.nextEvent.at, now),
  )
  if (today) {
    const event = today.nextEvent
    return {
      kind: 'interview',
      app: today,
      text: 'היום זה היום. את מוכנה.',
      prop: 'laptop',
      title: today.company,
      lines: [timeRange(event.at, event.endAt), event.address || event.location, event.with && `עם ${event.with.name}`],
    }
  }
  const waiting = applications
    .filter((app) => needsFollowUp(app, now))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
  if (waiting.length) {
    const app = waiting[0]
    return {
      kind: 'waiting',
      app,
      text: `${app.company} עוד לא ענו. אולי שווה להזכיר להם?`,
      prop: 'phone',
      title: app.company,
      lines: [`${daysText(daysSince(app.updatedAt, now))} בלי תשובה`],
    }
  }
  return { kind: 'calm', app: null, text: 'הכל במקום. אפשר לנשום.', prop: 'laptop', title: 'הכל במקום', lines: [] }
}
