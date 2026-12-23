// Extra sample applications for the archive page only (not part of `applications`,
// so the home screen, counters and calendar stay as they are).
// closed: 'rejected' (the company said no) | 'closed' (the job was closed or I withdrew)

function daysAgo(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  d.setHours(10, 0, 0, 0)
  return d.toISOString()
}

export const archivedSamples = [
  {
    id: 'lemonade',
    company: 'Lemonade',
    role: 'מעצבת UI',
    closed: 'rejected',
    note: 'קיבלתי מייל שהמשרה אוישה',
    closedAt: daysAgo(18),
  },
  {
    id: 'playtika',
    company: 'Playtika',
    role: 'אנליסטית מוצר',
    closed: 'closed',
    note: 'המשרה הוקפאה עד הרבעון הבא',
    closedAt: daysAgo(26),
  },
  {
    id: 'bank-hapoalim',
    company: 'בנק הפועלים',
    role: 'מעצבת חוויית משתמש',
    closed: 'closed',
    note: 'החלטתי לא להמשיך בתהליך, רחוק מדי מהבית',
    closedAt: daysAgo(40),
  },
]
