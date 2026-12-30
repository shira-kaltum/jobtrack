-- =====================================================================
-- ג'ובטרק – הטבלאות במסד הנתונים (Supabase)
--
-- מה הקובץ עושה:
--   יוצר את חמש הטבלאות של האפליקציה לפי docs/erd.md:
--   profiles, applications, updates, contacts, events.
--   לכל טבלה: מפתחות, קשרים, ערכי ברירת מחדל וערכים מותרים (check),
--   ו-RLS: כל משתמשת רואה ומשנה רק את השורות שלה.
--   את הטבלה auth.users הקובץ לא יוצר: Supabase כבר מנהל אותה.
--   החברה מזוהה לפי השם הרגיל שלה בלבד (company); שמות נוספים לא נשמרים.
--
-- איך מריצים:
--   1. קודם את הקובץ הזה (schema.sql) ב-SQL Editor של Supabase.
--   2. אחר כך את supabase/seed.sql (נתוני הניסיון).
--   מריצים את הקובץ הזה פעם אחת, על פרויקט שאין בו עדיין את הטבלאות.
-- =====================================================================


-- ---------------------------------------------------------------------
-- profiles – פרטי המשתמשת. ה-id הוא אותו id של המשתמשת ב-auth.users
-- ---------------------------------------------------------------------
create table public.profiles (
  id                 uuid primary key references auth.users (id) on delete cascade,
  full_name          text,
  interview_reminder boolean not null default true,
  weekly_summary     boolean not null default false,
  created_at         timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- applications – מועמדות אחת לכל משרה
-- ---------------------------------------------------------------------
create table public.applications (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  company        text not null,
  role           text not null,
  stage          text not null default 'applied'
                 check (stage in ('applied', 'screening', 'interview', 'offer', 'rejected', 'closed')),
  source         text,
  job_type       text,
  applied_at     date,
  follow_up_days int check (follow_up_days in (3, 7, 14)),  -- ריק = בלי תזכורת
  closed_note    text,
  is_favorite    boolean not null default false,
  created_at     timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- updates – ההיסטוריה של מועמדות: כל הודעה, שיחה או הערה
-- ---------------------------------------------------------------------
create table public.updates (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  channel        text check (channel in ('email', 'whatsapp', 'phone', 'note')),
  content        text not null,
  new_stage      text  -- ריק = השלב לא השתנה בעדכון הזה
                 check (new_stage in ('applied', 'screening', 'interview', 'offer', 'rejected', 'closed')),
  from_ai        boolean not null default false,
  happened_at    timestamptz not null default now(),
  created_at     timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- contacts – אנשי קשר של מועמדות
-- ---------------------------------------------------------------------
create table public.contacts (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name           text,
  role           text,
  phone          text,
  email          text,
  created_at     timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- events – ראיונות ושיחות שנקבעו
-- ---------------------------------------------------------------------
create table public.events (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  type           text check (type in ('interview', 'screening')),
  starts_at      timestamptz,
  ends_at        timestamptz,  -- שעת הסיום (לא חובה)
  location       text,         -- המקום או הכתובת, למשל "אבא אבן 10, הרצליה" או "זום"
  interviewer    text,         -- מי מראיין/ת (לא חובה)
  created_at     timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- אינדקסים: כדי שהחיפוש לפי משתמשת ולפי מועמדות יהיה מהיר
-- ---------------------------------------------------------------------
create index applications_user_id_idx    on public.applications (user_id);
create index updates_user_id_idx         on public.updates (user_id);
create index updates_application_id_idx  on public.updates (application_id);
create index contacts_user_id_idx        on public.contacts (user_id);
create index contacts_application_id_idx on public.contacts (application_id);
create index events_user_id_idx          on public.events (user_id);
create index events_application_id_idx   on public.events (application_id);


-- =====================================================================
-- RLS – כל משתמשת רואה ומשנה רק את השורות שלה
-- =====================================================================
alter table public.profiles     enable row level security;
alter table public.applications enable row level security;
alter table public.updates      enable row level security;
alter table public.contacts     enable row level security;
alter table public.events       enable row level security;


-- profiles: רק השורה שה-id שלה הוא המשתמשת המחוברת
create policy "profiles: select own" on public.profiles
  for select to authenticated using (id = auth.uid());
create policy "profiles: insert own" on public.profiles
  for insert to authenticated with check (id = auth.uid());
create policy "profiles: update own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles: delete own" on public.profiles
  for delete to authenticated using (id = auth.uid());


-- applications: רק שורות שה-user_id שלהן הוא המשתמשת המחוברת
create policy "applications: select own" on public.applications
  for select to authenticated using (user_id = auth.uid());
create policy "applications: insert own" on public.applications
  for insert to authenticated with check (user_id = auth.uid());
create policy "applications: update own" on public.applications
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "applications: delete own" on public.applications
  for delete to authenticated using (user_id = auth.uid());


-- updates, contacts, events: רק שורות של המשתמשת המחוברת.
-- בהוספה ובשינוי בודקים גם שהמועמדות שהשורה מפנה אליה היא שלה,
-- כדי שאי אפשר יהיה לחבר שורה למועמדות של משתמשת אחרת.
create policy "updates: select own" on public.updates
  for select to authenticated using (user_id = auth.uid());
create policy "updates: insert own" on public.updates
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "updates: update own" on public.updates
  for update to authenticated using (user_id = auth.uid()) with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "updates: delete own" on public.updates
  for delete to authenticated using (user_id = auth.uid());

create policy "contacts: select own" on public.contacts
  for select to authenticated using (user_id = auth.uid());
create policy "contacts: insert own" on public.contacts
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "contacts: update own" on public.contacts
  for update to authenticated using (user_id = auth.uid()) with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "contacts: delete own" on public.contacts
  for delete to authenticated using (user_id = auth.uid());

create policy "events: select own" on public.events
  for select to authenticated using (user_id = auth.uid());
create policy "events: insert own" on public.events
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "events: update own" on public.events
  for update to authenticated using (user_id = auth.uid()) with check (
    user_id = auth.uid()
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
  );
create policy "events: delete own" on public.events
  for delete to authenticated using (user_id = auth.uid());
