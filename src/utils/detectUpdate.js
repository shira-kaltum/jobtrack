// DUMMY "AI": simple text rules that stand in for the real AI (Edge Function) later.
// Finds the application by company name, guesses the new stage and pulls out a date, time and place.

import { applications, STAGE_ORDER } from '../data/applications.js'
import { dayLetter, shortDate } from './dates.js'

const HEBREW_DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת']

const PLACES = ['הרצליה', 'תל אביב', 'תל-אביב', 'חיפה', 'ירושלים', 'רמת גן', 'פתח תקווה', 'באר שבע', 'רעננה', 'נתניה', 'זום', 'Zoom', 'טימס', 'Teams']

// Checked in this order – the first match wins
const STAGE_RULES = [
  { stage: 'rejected', words: ['לצערנו', 'מועמדים אחרים', 'לא נמשיך', 'לא להמשיך', 'החלטנו שלא', 'דחייה'] },
  { stage: 'offer', words: ['הצעת עבודה', 'הצעה', 'חוזה', 'offer'] },
  { stage: 'interview', words: ['ראיון', 'interview', 'להיפגש', 'פגישה'] },
  { stage: 'screening', words: ['שיחה', 'לדבר', 'שיחת היכרות', 'call', 'טלפון'] },
]

const normalize = (text) => text.toLowerCase().replace(/[׳']/g, "'")

export function findApplication(text) {
  const t = normalize(text)
  return applications.find((app) =>
    [app.company, ...(app.aliases ?? [])].some((name) => t.includes(normalize(name))),
  )
}

export function guessStage(text, app) {
  const t = normalize(text)
  const rule = STAGE_RULES.find((r) => r.words.some((word) => t.includes(normalize(word))))
  if (rule) return rule.stage
  // No clue in the text: suggest the next stage (up to הצעה; a rejected application stays rejected)
  if (app.stage === 'rejected' || app.stage === 'offer') return app.stage
  return STAGE_ORDER[STAGE_ORDER.indexOf(app.stage) + 1]
}

// Date, time and place mentioned in the text, or null
export function findWhen(text, now = new Date()) {
  let date = null
  const explicit = text.match(/(\d{1,2})[./](\d{1,2})(?![\d:])/)
  const weekday = HEBREW_DAYS.findIndex((day) => text.includes(`יום ${day}`))

  if (/מחר/.test(text)) {
    date = new Date(now)
    date.setDate(now.getDate() + 1)
  } else if (/היום/.test(text)) {
    date = new Date(now)
  } else if (explicit) {
    date = new Date(now.getFullYear(), Number(explicit[2]) - 1, Number(explicit[1]))
  } else if (weekday >= 0) {
    date = new Date(now)
    const ahead = (weekday - now.getDay() + 7) % 7 || 7
    date.setDate(now.getDate() + ahead)
  }

  const time = text.match(/(\d{1,2}):(\d{2})/)
  const place = PLACES.find((p) => text.includes(p)) ?? null

  if (!date && !time && !place) return null

  if (date && time) date.setHours(Number(time[1]), Number(time[2]), 0, 0)

  const parts = []
  if (date) parts.push(`יום ${dayLetter(date)}', ${shortDate(date)}`)
  if (time) parts.push(`${time[1].padStart(2, '0')}:${time[2]}`)
  if (place) parts.push(place)

  return { date, time: time ? time[0] : null, place, label: parts.join(' · ') }
}

/**
 * Analyzes a pasted message.
 * Returns { app, fromStage, toStage, when } or { app: null } when no company was found.
 * knownApp: when the application is already known (the update window on an application page,
 *   or a manual pick), it is used as is and the text is only checked for the stage and the date.
 */
export function detectUpdate(text, knownApp = null) {
  const app = knownApp ?? findApplication(text)
  if (!app) return { app: null }
  return {
    app,
    fromStage: app.stage,
    toStage: guessStage(text, app),
    when: findWhen(text),
  }
}
