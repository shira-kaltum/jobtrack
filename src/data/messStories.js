// Dummy content for the landing page's demo (MessDemo): in each round, scattered pieces of the
// search – an email, a WhatsApp, a sticky note, a missed call, a calendar reminder – and the one
// tidy application card they become. One company per round: Wix, Monday, אלביט.

// Where each kind of piece came from (the small label on it)
export const PIECE_SOURCES = {
  mail: 'מייל',
  whatsapp: 'וואטסאפ',
  note: 'פתק',
  missed: 'שיחה שלא נענתה',
  calendar: 'יומן',
}

export const MESS_STORIES = [
  {
    company: 'Wix',
    role: 'מעצבת UX ג׳וניורית',
    stage: 'interview',
    stageLabel: 'ראיון',
    when: 'רביעי 10:00–10:45',
    contact: 'נועה לוי',
    updated: 'עודכן מהמייל של היום',
    pieces: [
      { kind: 'mail', from: 'נועה מ-Wix', text: 'נשמח לזמן אותך לראיון ביום רביעי…' },
      { kind: 'whatsapp', text: 'היי, אפשר לדבר מחר ב-2?' },
      { kind: 'note', text: 'להתקשר לאלביט!! שכחתי מה אמרו' },
      { kind: 'missed', text: '03-7654321 · אתמול 16:12' },
      { kind: 'calendar', text: 'רביעי 10:00 · ראיון?' },
    ],
  },
  {
    company: 'Monday',
    role: 'אנליסטית',
    stage: 'screening',
    stageLabel: 'שיחה',
    when: 'מחר 14:00–14:20',
    contact: 'איתי כהן',
    updated: 'עודכן מהוואטסאפ של היום',
    pieces: [
      { kind: 'whatsapp', from: 'איתי מ-Monday', text: 'היי, אפשר לדבר מחר ב-2?' },
      { kind: 'mail', from: 'Monday', text: 'קורות החיים שלך התקבלו, תודה' },
      { kind: 'note', text: 'לשאול אם המשרה היברידית' },
      { kind: 'missed', text: '054-7654321 · היום 09:40' },
      { kind: 'calendar', text: 'מחר 14:00 · שיחה עם…?' },
    ],
  },
  {
    company: 'אלביט מערכות',
    role: 'מנהלת מוצר',
    stage: 'offer',
    stageLabel: 'הצעה',
    when: 'תשובה עד חמישי',
    contact: 'יוסי בן דוד',
    updated: 'עודכן מהשיחה של היום',
    pieces: [
      { kind: 'note', text: 'להתקשר לאלביט!! שכחתי מה אמרו' },
      { kind: 'missed', text: 'יוסי מאלביט · 052-9998877' },
      { kind: 'mail', from: 'אלביט מערכות', text: 'ההצעה המלאה מצורפת למייל' },
      { kind: 'whatsapp', text: 'יש לך עוד שאלות על החוזה?' },
      { kind: 'calendar', text: 'חמישי · לענות לאלביט' },
    ],
  },
]

// The "איך זה עובד" steps tell one small story: a WhatsApp from Monday
export const STEP_MESSAGE = [
  { text: 'היי, כאן איתי מ-' },
  { text: 'Monday', mark: 'company' },
  { text: '. אפשר ' },
  { text: 'לדבר', mark: 'stage' },
  { text: ' ' },
  { text: 'מחר ב-2', mark: 'date' },
  { text: '?' },
]

export const STEP_CARD = {
  company: 'Monday',
  role: 'אנליסטית',
  stage: 'screening',
  stageLabel: 'שיחה',
  when: 'מחר 14:00',
  contact: 'איתי כהן',
  updated: 'עודכן מהוואטסאפ של היום',
}
