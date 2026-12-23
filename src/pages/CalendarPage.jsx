import { Link } from 'react-router-dom'
import { applications } from '../data/applications.js'
import { upcomingEvents } from '../utils/calendar.js'
import { dayLetter, isSameDay, shortDate, startOfDay, timeOf } from '../utils/dates.js'
import StageTag from '../components/StageTag/StageTag.jsx'
import { CompanyLogo } from '../components/ApplicationCard/ApplicationCard.jsx'
import Icon from '../components/Icon.jsx'
import './CalendarPage.css'

const EVENT_LABELS = { interview: 'ראיון', screening: 'שיחה' }

// "היום · יום ד' 23.12", "מחר · יום ה' 24.12", "יום ו' 25.12"
function dayTitle(date, now) {
  const tomorrow = startOfDay(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const day = `יום ${dayLetter(date)}' ${shortDate(date)}`
  if (isSameDay(date, now)) return `היום · ${day}`
  if (isSameDay(date, tomorrow)) return `מחר · ${day}`
  return day
}

/** יומן: the upcoming interviews and calls, grouped by day (sample data, read only) */
export default function CalendarPage() {
  const now = new Date()
  const events = upcomingEvents(applications, now)

  // Group by day, keeping the order (events are sorted)
  const days = []
  for (const event of events) {
    const last = days[days.length - 1]
    if (last && isSameDay(last.date, event.at)) last.events.push(event)
    else days.push({ date: event.at, events: [event] })
  }

  return (
    <div className="calendar">
      <p className="calendar-intro">
        {events.length > 0
          ? `${events.length} ראיונות ושיחות קרובים`
          : 'אין ראיונות או שיחות קרובים. כשיגיע זימון, הוא יופיע כאן.'}
      </p>

      <div className="calendar-days">
        {days.map((day) => (
          <section key={day.date} className="calendar-day glass" aria-label={dayTitle(day.date, now)}>
            <h2 className={`calendar-day-title ${isSameDay(day.date, now) ? 'is-today' : ''}`}>
              {dayTitle(day.date, now)}
            </h2>
            <ul className="calendar-list">
              {day.events.map((event) => (
                <li key={event.app.id}>
                  <Link to={`/applications/${event.app.id}`} className="calendar-item">
                    <span className="calendar-time">{timeOf(event.at)}</span>
                    <CompanyLogo company={event.app.company} />
                    <span className="calendar-text">
                      <span className="calendar-company">{event.app.company}</span>
                      <span className="calendar-meta">
                        <Icon name="pin" strokeWidth={1.8} />
                        {event.location}
                      </span>
                    </span>
                    <StageTag stage={event.type}>{EVENT_LABELS[event.type]}</StageTag>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}