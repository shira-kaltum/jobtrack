// Dummy content for the landing page's demo (MessDemo): in each round, scattered pieces of the
// search – an email, a WhatsApp, a sticky note, a missed call, a calendar reminder – and the one
// tidy application card they become. One company per round: Wix, Monday, אלביט.
// Each piece is used and a little dirty (see MessPiece); parts with pen: a word crossed out ('strike')
// or a number circled ('circle') by hand.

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
      {
        kind: 'note',
        parts: [{ text: 'להתקשר ' }, { text: 'לוויקס', pen: 'strike' }, { text: ' לאלביט!! שכחתי מה אמרו' }],
      },
      { kind: 'missed', parts: [{ text: '03-7654321', pen: 'circle' }, { text: ' · אתמול 16:12' }] },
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
      {
        kind: 'note',
        parts: [{ text: 'לשאול אם המשרה ' }, { text: 'מהבית', pen: 'strike' }, { text: ' היברידית' }],
      },
      { kind: 'missed', parts: [{ text: '054-7654321', pen: 'circle' }, { text: ' · היום 09:40' }] },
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
      {
        kind: 'note',
        parts: [{ text: 'להתקשר ליוסי!! ' }, { text: 'יום ג׳', pen: 'strike' }, { text: ' עד חמישי' }],
      },
      { kind: 'missed', parts: [{ text: 'יוסי מאלביט · ' }, { text: '052-9998877', pen: 'circle' }] },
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
