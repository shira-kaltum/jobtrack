-- =====================================================================
-- ג'ובטרק – נתוני ניסיון (Supabase)
--
-- מה הקובץ עושה:
--   ממלא את הטבלאות בנתוני הדוגמה של האפליקציה (src/data/applications.js),
--   בשביל משתמשת הניסיון (UID: d462eb72-2c49-46fc-b290-a07f48b9d299):
--   פרופיל אחד, 5 מועמדויות (Wix, Monday, צ'ק פוינט, אלביט מערכות, Riskified),
--   לכל מועמדות 2–3 עדכונים ואיש קשר אחד, ואירוע לכל מי שיש לה ראיון או שיחה.
--   התאריכים יחסיים להיום (כמו באפליקציה), כך שתמיד יש ראיון היום ועדכונים מהימים האחרונים.
--
-- איך מריצים:
--   1. קודם את supabase/schema.sql ב-SQL Editor של Supabase.
--   2. אחר כך את הקובץ הזה (seed.sql), באותו מקום.
--   משתמשת הניסיון צריכה כבר להיות קיימת ב-Authentication → Users.
--   אפשר להריץ שוב: הקובץ מוחק קודם את המועמדויות של משתמשת הניסיון
--   (ואיתן את העדכונים, אנשי הקשר והאירועים שלהן) ומכניס אותן מחדש.
-- =====================================================================

begin;

-- מתחילים נקי: מוחקים את המועמדויות של משתמשת הניסיון (השאר נמחק איתן, on delete cascade)
delete from public.applications where user_id = 'd462eb72-2c49-46fc-b290-a07f48b9d299';


-- ---------------------------------------------------------------------
-- הפרופיל
-- ---------------------------------------------------------------------
insert into public.profiles (id, full_name, interview_reminder, weekly_summary)
values ('d462eb72-2c49-46fc-b290-a07f48b9d299', 'שירה קלטום', true, false)
on conflict (id) do update
  set full_name = excluded.full_name,
      interview_reminder = excluded.interview_reminder,
      weekly_summary = excluded.weekly_summary;


-- ---------------------------------------------------------------------
-- המועמדויות – עם id קבועים, כדי שהעדכונים, אנשי הקשר והאירועים יפנו אליהן
-- ---------------------------------------------------------------------
insert into public.applications
  (id, user_id, company, role, stage, source, job_type, applied_at, follow_up_days)
values
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'Wix', 'מעצבת UX ג''וניורית', 'interview', 'email', 'משרה מלאה', current_date - 28, null),
  ('a1000000-0000-4000-8000-000000000002', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'Monday', 'אנליסטית', 'screening', 'phone', 'משרה מלאה', current_date - 12, 14),
  ('a1000000-0000-4000-8000-000000000003', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'צ''ק פוינט', 'מפתחת Frontend', 'offer', 'email', 'משרה מלאה', current_date - 45, null),
  ('a1000000-0000-4000-8000-000000000004', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'אלביט מערכות', 'מנהלת מוצר', 'screening', 'whatsapp', 'משרה חלקית', current_date - 20, 3),
  ('a1000000-0000-4000-8000-000000000005', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'Riskified', 'מעצבת מוצר', 'rejected', 'email', 'משרה מלאה', current_date - 30, null);


-- ---------------------------------------------------------------------
-- העדכונים (ההיסטוריה). new_stage ריק כשהשלב לא השתנה
-- ---------------------------------------------------------------------
insert into public.updates
  (application_id, user_id, channel, content, new_stage, from_ai, happened_at)
values
  -- Wix
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'phone', 'שיחת היכרות עם נועה מהגיוס, 20 דקות', 'screening', true, now() - interval '16 days'),
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'email', 'זומנתי לראיון במשרדים בהרצליה', 'interview', true, now() - interval '5 days'),
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'whatsapp', 'נועה שלחה פרטי הגעה וחניה לראיון', null, true, now() - interval '1 day'),
  -- Monday
  ('a1000000-0000-4000-8000-000000000002', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'note', 'הגשתי מועמדות דרך לינקדאין', 'applied', false, now() - interval '12 days'),
  ('a1000000-0000-4000-8000-000000000002', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'phone', 'איתי מהגיוס התקשר, קבענו שיחה טלפונית', 'screening', true, now() - interval '2 days'),
  -- צ'ק פוינט
  ('a1000000-0000-4000-8000-000000000003', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'email', 'ראיון טכני ראשון', 'interview', true, now() - interval '25 days'),
  ('a1000000-0000-4000-8000-000000000003', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'note', 'ראיון שני עם ראש הצוות', null, false, now() - interval '10 days'),
  ('a1000000-0000-4000-8000-000000000003', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'email', 'התקבלה הצעת עבודה, צריך לענות עד סוף השבוע', 'offer', true, now() - interval '3 days'),
  -- אלביט מערכות
  ('a1000000-0000-4000-8000-000000000004', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'note', 'הגשתי מועמדות באתר הדרושים', 'applied', false, now() - interval '20 days'),
  ('a1000000-0000-4000-8000-000000000004', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'whatsapp', 'יוסי ביקש לתאם שיחת היכרות בזום', 'screening', true, now() - interval '5 days'),
  -- Riskified
  ('a1000000-0000-4000-8000-000000000005', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'note', 'הגשתי מועמדות דרך חברת השמה', 'applied', false, now() - interval '30 days'),
  ('a1000000-0000-4000-8000-000000000005', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'phone', 'שיחת היכרות עם דנה', 'screening', false, now() - interval '22 days'),
  ('a1000000-0000-4000-8000-000000000005', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'email', 'החליטו להתקדם עם מועמדים אחרים', 'rejected', true, now() - interval '10 days');


-- ---------------------------------------------------------------------
-- אנשי הקשר – אחד לכל מועמדות
-- ---------------------------------------------------------------------
insert into public.contacts
  (application_id, user_id, name, role, phone, email)
values
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'נועה לוי', 'גיוס', '052-1234567', 'noa@wix.com'),
  ('a1000000-0000-4000-8000-000000000002', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'איתי כהן', 'גיוס', '054-7654321', 'itai@monday.com'),
  ('a1000000-0000-4000-8000-000000000003', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'מיכל אברהם', 'גיוס', '050-1112233', 'michal@checkpoint.com'),
  ('a1000000-0000-4000-8000-000000000004', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'יוסי בן דוד', 'גיוס', '058-9998877', null),
  ('a1000000-0000-4000-8000-000000000005', 'd462eb72-2c49-46fc-b290-a07f48b9d299',
   'דנה מזרחי', 'גיוס', null, 'dana@riskified.com');


-- ---------------------------------------------------------------------
-- האירועים – ראיון או שיחה, עם שעת התחלה וסיום ומי מראיין/ת, בשעון ישראל (כמו באפליקציה)
-- ---------------------------------------------------------------------
insert into public.events
  (application_id, user_id, type, starts_at, ends_at, location, interviewer)
values
  -- Wix: ראיון היום 10:00–10:45 עם נועה לוי
  ('a1000000-0000-4000-8000-000000000001', 'd462eb72-2c49-46fc-b290-a07f48b9d299', 'interview',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '10 hours') at time zone 'Asia/Jerusalem',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '10 hours 45 minutes') at time zone 'Asia/Jerusalem',
   'אבא אבן 10, הרצליה', 'נועה לוי'),
  -- Monday: שיחת טלפון בעוד יומיים 14:00–14:20 עם איתי כהן
  ('a1000000-0000-4000-8000-000000000002', 'd462eb72-2c49-46fc-b290-a07f48b9d299', 'screening',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '2 days 14 hours') at time zone 'Asia/Jerusalem',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '2 days 14 hours 20 minutes') at time zone 'Asia/Jerusalem',
   'שיחת טלפון', 'איתי כהן'),
  -- אלביט מערכות: שיחה בזום בעוד 8 ימים 11:00–11:30 עם יוסי בן דוד
  ('a1000000-0000-4000-8000-000000000004', 'd462eb72-2c49-46fc-b290-a07f48b9d299', 'screening',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '8 days 11 hours') at time zone 'Asia/Jerusalem',
   (date_trunc('day', now() at time zone 'Asia/Jerusalem') + interval '8 days 11 hours 30 minutes') at time zone 'Asia/Jerusalem',
   'זום', 'יוסי בן דוד');

commit;
