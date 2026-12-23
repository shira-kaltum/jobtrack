import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { applications } from '../../data/applications.js'
import { dayKey, dayTitle, eventsByDay, monthGrid } from '../../utils/calendar.js'
import { isSameDay, timeOf } from '../../utils/dates.js'
import StageTag from '../StageTag/StageTag.jsx'
import Icon from '../Icon.jsx'
import useExitAnimation from '../../hooks/useExitAnimation.js'
import './MiniCalendar.css'

const WEEKDAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']
const monthName = new Intl.DateTimeFormat('he-IL', { month: 'long', year: 'numeric' })
const dayName = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long' })
const EVENT_LABELS = { interview: 'ראיון', screening: 'שיחה' }

/**
 * A small month calendar for the sidebar. Today has a dark pink circle; a day with an interview or call
 * has a dot under its number. Clicking such a day opens a small window next to the sidebar with
 * that day's events (time, company, stage); an event opens its application.
 * The window closes with X, Escape, or a click outside it.
 */
export default function MiniCalendar() {
  const today = new Date()
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [open, setOpen] = useState(null) // { date, top } – the day whose window is open
  const rootRef = useRef(null)
  const popoverRef = useRef(null)
  const openerRef = useRef(null)
  useExitAnimation(popoverRef, Boolean(open))

  const events = useMemo(() => eventsByDay(applications), [])
  const cells = monthGrid(month)
  const openEvents = open ? events.get(dayKey(open.date)) ?? [] : []

  function close({ restoreFocus = false } = {}) {
    setOpen(null)
    if (restoreFocus) openerRef.current?.focus()
  }

  function toggleDay(date, button) {
    if (open && isSameDay(open.date, date)) return close()
    openerRef.current = button
    // The window sits next to the sidebar, level with the top of the calendar
    setOpen({ date, top: rootRef.current.getBoundingClientRect().top })
  }

  function changeMonth(step) {
    setOpen(null)
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + step, 1))
  }

  // Close on a click outside the window (a click on another day switches days instead), and on Escape
  useEffect(() => {
    if (!open) return
    popoverRef.current?.querySelector('.mini-cal-close')?.focus()
    const onPointer = (e) => {
      if (popoverRef.current?.contains(e.target) || e.target.closest('.mini-cal-day.has-events')) return
      setOpen(null)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(null)
        openerRef.current?.focus()
      }
    }
    const onResize = () => setOpen(null)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <section className="mini-cal" ref={rootRef} aria-labelledby="mini-cal-title">
      <div className="mini-cal-head">
        <button type="button" className="mini-cal-arrow" onClick={() => changeMonth(-1)} aria-label="החודש הקודם">
          <Icon name="chevronRight" strokeWidth={2} />
        </button>
        <h2 id="mini-cal-title" className="mini-cal-title" aria-live="polite">
          {monthName.format(month)}
        </h2>
        <button type="button" className="mini-cal-arrow" onClick={() => changeMonth(1)} aria-label="החודש הבא">
          <Icon name="chevronLeft" strokeWidth={2} />
        </button>
      </div>

      <div className="mini-cal-grid">
        {WEEKDAYS.map((letter) => (
          <span key={letter} className="mini-cal-weekday" aria-hidden="true">
            {letter}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`blank-${i}`} className="mini-cal-blank" />
          const dayEvents = events.get(dayKey(date))
          const isToday = isSameDay(date, today)
          const className = `mini-cal-day ${isToday ? 'is-today' : ''} ${dayEvents ? 'has-events' : ''}`
          if (!dayEvents) {
            return (
              <span key={date.getDate()} className={className} aria-current={isToday ? 'date' : undefined}>
                {date.getDate()}
              </span>
            )
          }
          const isOpen = open && isSameDay(open.date, date)
          const summary = dayEvents.map((e) => `${EVENT_LABELS[e.type]} ב-${e.app.company}`).join(', ')
          return (
            <button
              key={date.getDate()}
              type="button"
              className={`${className} ${isOpen ? 'is-open' : ''}`}
              aria-current={isToday ? 'date' : undefined}
              aria-expanded={Boolean(isOpen)}
              aria-haspopup="dialog"
              aria-label={`${dayName.format(date)}: ${summary}`}
              onClick={(e) => toggleDay(date, e.currentTarget)}
            >
              {date.getDate()}
              <span className="mini-cal-dot" aria-hidden="true" />
            </button>
          )
        })}
      </div>

      {open && (
        <div
          ref={popoverRef}
          className="mini-cal-popover"
          role="dialog"
          aria-labelledby="mini-cal-popover-title"
          style={{ top: open.top }}
        >
          <div className="mini-cal-popover-head">
            <h3 id="mini-cal-popover-title" className="mini-cal-popover-title">
              {dayTitle(open.date, today)}
            </h3>
            <button
              type="button"
              className="mini-cal-close"
              onClick={() => close({ restoreFocus: true })}
              aria-label="סגירה"
            >
              <Icon name="close" strokeWidth={2} />
            </button>
          </div>
          <ul className="mini-cal-events">
            {openEvents.map((event) => (
              <li key={event.app.id}>
                <Link to={`/applications/${event.app.id}`} className="mini-cal-event" onClick={() => setOpen(null)}>
                  <span className="mini-cal-time">{timeOf(event.at)}</span>
                  <span className="mini-cal-company">{event.app.company}</span>
                  <StageTag stage={event.type} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
