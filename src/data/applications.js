import { daysSince } from '../utils/dates.js'

// Dummy data for the frontend (no backend yet).
// Dates are relative to today, so the demo always has an event "today" and recent updates.

// DUMMY: city, phone, desiredRole and linkedin are not in the Supabase profiles table yet (see TASKS.md)
export const currentUser = {
  name: 'שירה',
  fullName: 'שירה קלטום',
  email: 'shira@example.com',
  city: 'תל אביב',
  phone: '050-1234567',
  desiredRole: 'מעצבת מוצר',
  linkedin: 'https://www.linkedin.com/in/example',
}

// Returns an ISO date-time `days` from today (negative = in the past) at hour:minute
function at(days, hour = 9, minute = 0) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

/**
 * stage: applied (הוגש) | screening (שיחה) | interview (ראיון) | offer (הצעה) | rejected (נדחה)
 * nextEvent (optional): { type: 'interview' | 'screening', at, endAt, location, address?, with? }
 *   endAt: when it ends ("10:00–10:45"); address: a short street address; with: { name, role } – who leads it
 * followUpDays (optional): 3 | 7 | 14 – remind me to check if there is no update for this many days
 * history: oldest first. { date, channel, text, stage?, ai? } – stage is set when the update moved the application to a new stage;
 *   ai: the update was suggested by the AI and approved by the user.
 *   channel: email | whatsapp | phone | note
 * appliedAt and updatedAt are taken from the first and last history entries (see the end of the file).
 */
const rawApplications = [
  {
    id: 'wix',
    company: 'Wix',
    aliases: ['וויקס', 'ויקס'],
    role: "מעצבת UX ג'וניורית",
    stage: 'interview',
    source: 'email',
    jobType: 'משרה מלאה',
    nextEvent: {
      type: 'interview',
      at: at(0, 10),
      endAt: at(0, 10, 45),
      location: 'הרצליה',
      address: 'אבא אבן 10, הרצליה',
      with: { name: 'נועה לוי', role: 'גיוס' },
    },
    contacts: [
      { name: 'נועה לוי', role: 'גיוס', phone: '052-1234567', email: 'noa@wix.com' },
      { name: 'דניאל כץ', role: 'ראש צוות עיצוב', email: 'daniel@wix.com' },
    ],
    history: [
      { date: at(-28, 11), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך אתר הקריירה' },
      { date: at(-16, 14), stage: 'screening', channel: 'phone', text: 'שיחת היכרות עם נועה מהגיוס, 20 דקות', ai: true },
      { date: at(-5, 9), stage: 'interview', channel: 'email', text: 'זומנתי לראיון במשרדים בהרצליה', ai: true },
      { date: at(-1, 16), channel: 'whatsapp', text: 'נועה שלחה פרטי הגעה וחניה לראיון', ai: true },
    ],
  },
  {
    id: 'monday',
    company: 'Monday',
    aliases: ['מאנדיי', 'מנדיי', 'monday.com'],
    role: 'אנליסטית',
    stage: 'screening',
    source: 'phone',
    jobType: 'משרה מלאה',
    nextEvent: {
      type: 'screening',
      at: at(2, 14),
      endAt: at(2, 14, 20),
      location: 'שיחת טלפון',
      with: { name: 'איתי כהן', role: 'גיוס' },
    },
    followUpDays: 14,
    contacts: [{ name: 'איתי כהן', role: 'גיוס', phone: '054-7654321', email: 'itai@monday.com' }],
    history: [
      { date: at(-12, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך לינקדאין' },
      { date: at(-2, 11), stage: 'screening', channel: 'phone', text: 'איתי מהגיוס התקשר, קבענו שיחה טלפונית', ai: true },
    ],
  },
  {
    id: 'fiverr',
    company: 'Fiverr',
    aliases: ['פייבר', 'פיבר'],
    role: "מוצר ג'וניור",
    stage: 'applied',
    source: 'email',
    jobType: 'משרה מלאה',
    followUpDays: 7,
    contacts: [],
    history: [
      { date: at(-7, 12), stage: 'applied', channel: 'email', text: 'הגשתי מועמדות, התקבל מייל אישור' },
    ],
  },
  {
    id: 'checkpoint',
    company: "צ'ק פוינט",
    aliases: ['check point', 'checkpoint', 'צק פוינט'],
    role: 'מפתחת Frontend',
    stage: 'offer',
    source: 'email',
    jobType: 'משרה מלאה',
    contacts: [
      { name: 'מיכל אברהם', role: 'גיוס', phone: '050-1112233', email: 'michal@checkpoint.com' },
      { name: 'רועי שלום', role: 'ראש צוות', phone: '053-4445566' },
    ],
    history: [
      { date: at(-45, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות בהפניה של חבר' },
      { date: at(-38, 15), stage: 'screening', channel: 'phone', text: 'שיחת סינון טלפונית עם מיכל' },
      { date: at(-25, 10), stage: 'interview', channel: 'email', text: 'ראיון טכני ראשון', ai: true },
      { date: at(-10, 13), channel: 'note', text: 'ראיון שני עם ראש הצוות' },
      { date: at(-3, 9), stage: 'offer', channel: 'email', text: 'התקבלה הצעת עבודה, צריך לענות עד סוף השבוע', ai: true },
    ],
  },
  {
    id: 'elbit',
    company: 'אלביט מערכות',
    aliases: ['אלביט', 'elbit'],
    role: 'מנהלת מוצר',
    stage: 'screening',
    source: 'whatsapp',
    jobType: 'משרה חלקית',
    followUpDays: 3,
    nextEvent: {
      type: 'screening',
      at: at(8, 11),
      endAt: at(8, 11, 30),
      location: 'זום',
      with: { name: 'יוסי בן דוד', role: 'גיוס' },
    },
    contacts: [{ name: 'יוסי בן דוד', role: 'גיוס', phone: '058-9998877' }],
    history: [
      { date: at(-20, 9), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות באתר הדרושים' },
      { date: at(-5, 15), stage: 'screening', channel: 'whatsapp', text: 'יוסי ביקש לתאם שיחת היכרות בזום', ai: true },
    ],
  },
  {
    id: 'riskified',
    company: 'Riskified',
    aliases: ['ריסקיפייד', 'ריסקיפיי'],
    role: 'מעצבת מוצר',
    stage: 'rejected',
    source: 'email',
    jobType: 'משרה מלאה',
    contacts: [{ name: 'דנה מזרחי', role: 'גיוס', email: 'dana@riskified.com' }],
    history: [
      { date: at(-30, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך חברת השמה' },
      { date: at(-22, 12), stage: 'screening', channel: 'phone', text: 'שיחת היכרות עם דנה' },
      { date: at(-10, 10), stage: 'rejected', channel: 'email', text: 'החליטו להתקדם עם מועמדים אחרים', ai: true },
    ],
  },
]

export const applications = rawApplications.map((app) => ({
  ...app,
  appliedAt: app.history[0].date,
  updatedAt: app.history[app.history.length - 1].date,
}))

export const getApplication = (id) => applications.find((app) => app.id === id)

/**
 * Saves an approved update – in memory only (no backend yet), so it resets on refresh.
 * update: { stage, channel, text, event? }  event: { type, at, location } for an upcoming interview/call
 */
export function applyUpdate(id, { stage, channel, text, event }) {
  const app = getApplication(id)
  if (!app) return
  const now = new Date().toISOString()
  const stageChanged = stage && stage !== app.stage

  app.history = [
    ...app.history,
    { date: now, channel, text, ai: true, ...(stageChanged ? { stage } : {}) },
  ]
  if (stageChanged) app.stage = stage
  if (event) app.nextEvent = event
  app.updatedAt = now
}

/**
 * Adds or edits a contact person – in memory only, like applyUpdate.
 * index: the contact to replace, or null to add a new one. contact: { name, role, phone, email }
 */
export function saveContact(id, index, contact) {
  const app = getApplication(id)
  if (!app) return
  app.contacts =
    index === null ? [...app.contacts, contact] : app.contacts.map((c, i) => (i === index ? contact : c))
}

// Follow-up reminder: the choices, and whether the time has passed since the last update
export const FOLLOW_UP_OPTIONS = [3, 7, 14]

export function needsFollowUp(app, now = new Date()) {
  return Boolean(app.followUpDays) && app.stage !== 'rejected' && daysSince(app.updatedAt, now) >= app.followUpDays
}

/**
 * For the demo of the home screen (/home?day=…), shows the three kinds of day with the same data:
 * waiting – no interview today (today's interview moves to tomorrow), so the applications that wait
 *   for an answer lead; calm – also nothing waits for an answer (as if they had all just answered).
 * Any other value: the data as it is (today there is an interview).
 */
export function demoDay(apps, day, now = new Date()) {
  if (day !== 'waiting' && day !== 'calm') return apps
  const tomorrow = (iso) => {
    const d = new Date(iso)
    d.setDate(d.getDate() + 1)
    return d.toISOString()
  }
  return apps.map((app) => {
    let next = app
    if (app.nextEvent && new Date(app.nextEvent.at).toDateString() === now.toDateString()) {
      const event = app.nextEvent
      next = { ...next, nextEvent: { ...event, at: tomorrow(event.at), endAt: event.endAt && tomorrow(event.endAt) } }
    }
    if (day === 'calm' && needsFollowUp(app, now)) next = { ...next, updatedAt: now.toISOString() }
    return next
  })
}

// days: 3 | 7 | 14, or null to turn the reminder off – in memory only, like applyUpdate
export function setFollowUp(id, days) {
  const app = getApplication(id)
  if (app) app.followUpDays = days
}

export const SOURCES = {
  email: { label: 'מייל', icon: 'mail' },
  whatsapp: { label: 'וואטסאפ', icon: 'chat' },
  phone: { label: 'טלפון', icon: 'phone' },
}

// History channels (includes a personal note)
export const CHANNELS = {
  ...SOURCES,
  note: { label: 'הערה', icon: 'note' },
}

// All stages in order; the path shows the first four (נדחה is not a station)
export const STAGE_ORDER = ['applied', 'screening', 'interview', 'offer', 'rejected']
export const TRACK = ['applied', 'screening', 'interview', 'offer']

// Stages an application can move to from `stage`: itself, the ones after it, and נדחה (always)
export const stagesFrom = (stage) =>
  STAGE_ORDER.filter((s, i) => i >= STAGE_ORDER.indexOf(stage) || s === 'rejected')
export const STAGE_LABELS = {
  applied: 'הוגש',
  screening: 'שיחה',
  interview: 'ראיון',
  offer: 'הצעה',
  rejected: 'נדחה',
}
