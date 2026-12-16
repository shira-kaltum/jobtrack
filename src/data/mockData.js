export const STAGES = [
  { id: 'applied', label: 'הוגש' },
  { id: 'screening', label: 'שיחה' },
  { id: 'interview', label: 'ראיון' },
  { id: 'offer', label: 'הצעה' },
  { id: 'rejected', label: 'נדחה' },
]

// התחנות שמוצגות ב"מסלול" (נדחה אינו תחנה)
export const TRACK = ['applied', 'screening', 'interview', 'offer']

export const CHANNELS = {
  email: { label: 'מייל', icon: 'mail' },
  whatsapp: { label: 'וואטסאפ', icon: 'chat' },
  phone: { label: 'טלפון', icon: 'phone' },
  note: { label: 'הערה', icon: 'note' },
}

export const stageLabel = (id) => STAGES.find((s) => s.id === id)?.label ?? id

export const mockApplications = [
  {
    id: 'wix',
    company: 'Wix',
    role: 'מפתחת Frontend',
    appliedDate: '2026-11-03',
    stage: 'interview',
    contact: { name: 'נועה לוי', phone: '052-1234567', email: 'noa.levi@example.com' },
    events: [
      { date: '2026-11-03', channel: 'note', summary: 'הוגשה מועמדות דרך אתר הקריירה' },
      { date: '2026-11-10', channel: 'email', summary: 'מייל מהגיוס: מבקשים לתאם שיחת היכרות' },
      { date: '2026-11-13', channel: 'phone', summary: 'שיחת היכרות עם נועה, 20 דקות. עברתי לראיון טכני' },
      { date: '2026-11-24', channel: 'whatsapp', summary: 'נקבע ראיון טכני ל-3.12 בשעה 10:00 במשרדי תל אביב' },
    ],
  },
  {
    id: 'monday',
    company: 'Monday.com',
    role: 'Full Stack Developer',
    appliedDate: '2026-11-18',
    stage: 'applied',
    contact: { name: 'איתי כהן', phone: '054-7654321', email: 'itay.cohen@example.com' },
    events: [
      { date: '2026-11-18', channel: 'note', summary: 'הוגשה מועמדות דרך לינקדאין' },
      { date: '2026-11-20', channel: 'email', summary: 'אישור קבלת קורות חיים' },
    ],
  },
  {
    id: 'checkpoint',
    company: "צ'ק פוינט",
    role: 'מהנדסת תוכנה – אבטחת ענן',
    appliedDate: '2026-10-15',
    stage: 'offer',
    contact: { name: 'מיכל אברהם', phone: '050-1112233', email: 'michal.a@example.com' },
    events: [
      { date: '2026-10-15', channel: 'note', summary: 'הוגשה מועמדות בהפניה של חבר' },
      { date: '2026-10-22', channel: 'phone', summary: 'שיחת סינון טלפונית עם מיכל' },
      { date: '2026-11-05', channel: 'note', summary: 'ראיון טכני + ראיון עם ראש הצוות' },
      { date: '2026-11-27', channel: 'email', summary: 'התקבלה הצעת עבודה. צריך לענות עד 7.12' },
    ],
  },
  {
    id: 'fiverr',
    company: 'Fiverr',
    role: 'מפתחת React',
    appliedDate: '2026-10-28',
    stage: 'rejected',
    contact: { name: 'רון שפירא', phone: '053-9998877', email: 'ron.s@example.com' },
    events: [
      { date: '2026-10-28', channel: 'note', summary: 'הוגשה מועמדות דרך אתר החברה' },
      { date: '2026-11-04', channel: 'phone', summary: 'שיחת היכרות קצרה' },
      { date: '2026-11-16', channel: 'email', summary: 'תודה על ההתעניינות, החליטו להתקדם עם מועמדים אחרים' },
    ],
  },
  {
    id: 'riskified',
    company: 'Riskified',
    role: 'Backend Engineer',
    appliedDate: '2026-11-21',
    stage: 'screening',
    contact: { name: 'דנה מזרחי', phone: '058-4445566', email: 'dana.m@example.com' },
    events: [
      { date: '2026-11-21', channel: 'note', summary: 'הוגשה מועמדות דרך חברת השמה' },
      { date: '2026-11-30', channel: 'phone', summary: 'דנה התקשרה – נקבעה שיחת היכרות ל-4.12' },
    ],
  },
  {
    id: 'elbit',
    company: 'אלביט מערכות',
    role: 'מפתחת תוכנה משובצת',
    appliedDate: '2026-11-01',
    stage: 'interview',
    contact: { name: 'יוסי בן דוד', phone: '052-3332211', email: 'yossi.bd@example.com' },
    events: [
      { date: '2026-11-01', channel: 'note', summary: 'הוגשה מועמדות באתר הדרושים' },
      { date: '2026-11-19', channel: 'whatsapp', summary: 'יוסי ביקש לתאם ראיון ראשון' },
      { date: '2026-11-26', channel: 'note', summary: 'ראיון ראשון בחיפה. מחכה לתשובה על שלב שני' },
    ],
  },
]
