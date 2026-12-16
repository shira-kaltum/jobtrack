// Dummy data for the frontend (no backend yet).
// Dates are relative to today, so the demo always has an event "today" and recent updates.

export const currentUser = { name: 'שירה' }

// Returns an ISO date-time `days` from today (negative = in the past) at hour:minute
function at(days, hour = 9, minute = 0) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

/**
 * stage: applied (הוגש) | screening (שיחה) | interview (ראיון) | offer (הצעה) | rejected (נדחה)
 * nextEvent (optional): { type: 'interview' | 'screening', at, location }
 * history: oldest first. { date, channel, text, stage? } – stage is set when the update moved the application to a new stage.
 *   channel: email | whatsapp | phone | note
 * appliedAt and updatedAt are taken from the first and last history entries (see the end of the file).
 */
const rawApplications = [
  {
    id: 'wix',
    company: 'Wix',
    role: "מעצבת UX ג'וניורית",
    stage: 'interview',
    source: 'email',
    jobType: 'משרה מלאה',
    nextEvent: { type: 'interview', at: at(0, 10), location: 'הרצליה' },
    contacts: [
      { name: 'נועה לוי', role: 'גיוס' },
      { name: 'דניאל כץ', role: 'ראש צוות עיצוב' },
    ],
    history: [
      { date: at(-28, 11), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך אתר הקריירה' },
      { date: at(-16, 14), stage: 'screening', channel: 'phone', text: 'שיחת היכרות עם נועה מהגיוס, 20 דקות' },
      { date: at(-5, 9), stage: 'interview', channel: 'email', text: 'זומנתי לראיון במשרדים בהרצליה' },
      { date: at(-1, 16), channel: 'whatsapp', text: 'נועה שלחה פרטי הגעה וחניה לראיון' },
    ],
  },
  {
    id: 'monday',
    company: 'Monday',
    role: 'אנליסטית',
    stage: 'screening',
    source: 'phone',
    jobType: 'משרה מלאה',
    nextEvent: { type: 'screening', at: at(2, 14), location: 'שיחת טלפון' },
    contacts: [{ name: 'איתי כהן', role: 'גיוס' }],
    history: [
      { date: at(-12, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך לינקדאין' },
      { date: at(-2, 11), stage: 'screening', channel: 'phone', text: 'איתי מהגיוס התקשר, קבענו שיחה טלפונית' },
    ],
  },
  {
    id: 'fiverr',
    company: 'Fiverr',
    role: "מוצר ג'וניור",
    stage: 'applied',
    source: 'email',
    jobType: 'משרה מלאה',
    contacts: [],
    history: [
      { date: at(-7, 12), stage: 'applied', channel: 'email', text: 'הגשתי מועמדות, התקבל מייל אישור' },
    ],
  },
  {
    id: 'checkpoint',
    company: "צ'ק פוינט",
    role: 'מפתחת Frontend',
    stage: 'offer',
    source: 'email',
    jobType: 'משרה מלאה',
    contacts: [
      { name: 'מיכל אברהם', role: 'גיוס' },
      { name: 'רועי שלום', role: 'ראש צוות' },
    ],
    history: [
      { date: at(-45, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות בהפניה של חבר' },
      { date: at(-38, 15), stage: 'screening', channel: 'phone', text: 'שיחת סינון טלפונית עם מיכל' },
      { date: at(-25, 10), stage: 'interview', channel: 'email', text: 'ראיון טכני ראשון' },
      { date: at(-10, 13), channel: 'note', text: 'ראיון שני עם ראש הצוות' },
      { date: at(-3, 9), stage: 'offer', channel: 'email', text: 'התקבלה הצעת עבודה, צריך לענות עד סוף השבוע' },
    ],
  },
  {
    id: 'elbit',
    company: 'אלביט מערכות',
    role: 'מנהלת מוצר',
    stage: 'screening',
    source: 'whatsapp',
    jobType: 'משרה חלקית',
    nextEvent: { type: 'screening', at: at(8, 11), location: 'זום' },
    contacts: [{ name: 'יוסי בן דוד', role: 'גיוס' }],
    history: [
      { date: at(-20, 9), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות באתר הדרושים' },
      { date: at(-5, 15), stage: 'screening', channel: 'whatsapp', text: 'יוסי ביקש לתאם שיחת היכרות בזום' },
    ],
  },
  {
    id: 'riskified',
    company: 'Riskified',
    role: 'מעצבת מוצר',
    stage: 'rejected',
    source: 'email',
    jobType: 'משרה מלאה',
    contacts: [{ name: 'דנה מזרחי', role: 'גיוס' }],
    history: [
      { date: at(-30, 10), stage: 'applied', channel: 'note', text: 'הגשתי מועמדות דרך חברת השמה' },
      { date: at(-22, 12), stage: 'screening', channel: 'phone', text: 'שיחת היכרות עם דנה' },
      { date: at(-10, 10), stage: 'rejected', channel: 'email', text: 'החליטו להתקדם עם מועמדים אחרים' },
    ],
  },
]

export const applications = rawApplications.map((app) => ({
  ...app,
  appliedAt: app.history[0].date,
  updatedAt: app.history[app.history.length - 1].date,
}))

export const getApplication = (id) => applications.find((app) => app.id === id)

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
export const STAGE_LABELS = {
  applied: 'הוגש',
  screening: 'שיחה',
  interview: 'ראיון',
  offer: 'הצעה',
  rejected: 'נדחה',
}
