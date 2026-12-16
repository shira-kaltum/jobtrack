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
 */
export const applications = [
  {
    id: 'wix',
    company: 'Wix',
    role: 'מעצבת UX',
    stage: 'interview',
    source: 'email',
    jobType: 'משרה מלאה',
    appliedAt: at(-28),
    updatedAt: at(-1, 16),
    nextEvent: { type: 'interview', at: at(0, 10), location: 'הרצליה' },
  },
  {
    id: 'monday',
    company: 'Monday',
    role: 'אנליסטית',
    stage: 'screening',
    source: 'phone',
    jobType: 'משרה מלאה',
    appliedAt: at(-12),
    updatedAt: at(-2, 11),
    nextEvent: { type: 'screening', at: at(2, 14), location: 'שיחת טלפון' },
  },
  {
    id: 'fiverr',
    company: 'Fiverr',
    role: "מוצר ג'וניור",
    stage: 'applied',
    source: 'email',
    jobType: 'משרה מלאה',
    appliedAt: at(-7),
    updatedAt: at(-7, 12),
  },
  {
    id: 'checkpoint',
    company: "צ'ק פוינט",
    role: 'מפתחת Frontend',
    stage: 'offer',
    source: 'email',
    jobType: 'משרה מלאה',
    appliedAt: at(-45),
    updatedAt: at(-3, 9),
  },
  {
    id: 'elbit',
    company: 'אלביט מערכות',
    role: 'מנהלת מוצר',
    stage: 'screening',
    source: 'whatsapp',
    jobType: 'משרה חלקית',
    appliedAt: at(-20),
    updatedAt: at(-5, 15),
    nextEvent: { type: 'screening', at: at(8, 11), location: 'זום' },
  },
  {
    id: 'riskified',
    company: 'Riskified',
    role: 'מעצבת מוצר',
    stage: 'rejected',
    source: 'email',
    jobType: 'משרה מלאה',
    appliedAt: at(-30),
    updatedAt: at(-10, 10),
  },
]

export const SOURCES = {
  email: { label: 'מייל', icon: 'mail' },
  whatsapp: { label: 'וואטסאפ', icon: 'chat' },
  phone: { label: 'טלפון', icon: 'phone' },
}
