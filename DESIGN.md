# JobTrack (ג'ובטרק) – Design System

Mobile-first app, Hebrew, right-to-left (dir="rtl").
Style: lively and happy. A white background, black text (#111111), thin very light lilac lines, no boxes. Blue for what matters right now, coral for energy, and light happy colors (yellow, light pink, lilac, always with black text) for the stat cards, the stage tags, a marked word in a heading, notes and the drawings.

## Colors
All colors are variables in src/styles/globals.css. Contrast is WCAG: 4.5:1 for text, 3:1 for large text (24px, or bold from 18.66px) and for lines that must be seen. Every combination below was measured.

| Role | Variable | Hex | Usage | Contrast |
|---|---|---|---|---|
| Background | `--color-paper` | #FFFFFF | Every page | – |
| Surfaces | `--color-surface` | #FFFFFF | The sidebar, the table, windows and pop-ups, the login form | – |
| Lines | `--color-line`, `--color-surface-line`, `--color-border` | #EEEAF5 | Thin very light lilac lines between parts and around the surfaces | – |
| Fill | `--color-fill` | #F6F4FA | Small shapes and rows under the mouse | secondary text on it 5.7:1 |
| Text | `--color-ink`, `--color-text` | #111111 | Main text, headings, dark buttons (hover #000000) | 18.9:1 on white |
| Secondary text | `--color-text-muted` | #5B5F7A | Secondary text, table headings | 6.2:1 on white, 5.3:1 on #EEEAF5 |
| Blue (main) | `--color-blue`, `--color-accent` | #485CE6 | "זיהוי ועדכון", the main buttons, links, the current page, today in the calendar, the browser tab icon | white on it 5.3:1; as text on white 5.3:1 |
| Dark blue | `--color-primary-hover`, `--color-accent-text` | #3A4BC9 | Hover on blue buttons, blue text | 6.9:1 on white |
| Coral | `--color-coral`, `--color-warm` | #FF615C | The ראיון stage, the line under the logo, important moments, reminder circles | black on it 6.4:1; never as text (2.95:1) |
| Dark coral | `--color-warm-text` | #C2312C | Coral text: the reminder count next to the bell | 5.6:1 on white |
| Yellow | `--color-yellow` | #FFF98F | A stat card, הוגש, the marked word in the home heading, notes, the folder | black on it 17.3:1 |
| Light pink | `--color-pink` | #F9D2DD | A stat card, the envelope and the cup in the drawings | black on it 13.8:1 |
| Lilac | `--color-lilac`, `--color-primary-light` | #A1A5FF | A stat card, שיחה, the phone in the drawings | black on it 8.4:1 |
| Green | `--color-green` | #5FD39B | הצעה, the WhatsApp bubble in the drawings | black on it 10.1:1 |
| Field frame | `--color-field-line` | #8A8DA6 | The frame of form fields, the line under the search field | 3.3:1 on white |
| Error | `--color-error` | #A4231B | Error messages | 7.4:1 on white |

No pink as a main color: light pink is one of the light happy colors, only behind black text. The older pastel variables (peach, butter, blush, lavender, soft background) now point to the very light lilac fill (#F6F4FA).

### Stage tags (StageTag)
| Stage | Pill | Text | Contrast |
|---|---|---|---|
| הוגש | yellow #FFF98F | black | 17.3:1 |
| שיחה | lilac #A1A5FF | black | 8.4:1 |
| ראיון | coral #FF615C | black | 6.4:1 |
| הצעה | green #5FD39B | black | 10.1:1 |
| נדחה | very light lilac #EEEAF5 | #5B5F7A | 5.3:1 |

The stage name is always written in the pill, so the color never carries the meaning alone.

### Company logos
Five colors (`--logo-*`), taking turns; each company always gets the same one (a simple hash of its name). The letter is bold 20px (`--font-size-logo-letter`), which counts as large text.

| Color | Hex | Letter | Contrast |
|---|---|---|---|
| Blue | #485CE6 | white | 5.3:1 |
| Coral | #FF615C | black #111111 | 6.4:1 |
| Lilac | #A1A5FF | black #111111 | 8.4:1 |
| Light pink | #F9D2DD | black #111111 | 13.8:1 |
| Yellow | #FFF98F | black #111111 | 17.3:1 |

## Typography
One font, **Rubik**, from Google Fonts (loaded in index.html, weights 400, 500, 800, 900), for the logo, every heading and all the text. Big headings (page titles, the company name, big numbers) use weight 800 (`--font-weight-display`; `--font-family-display` points to the same font); the logo alone uses 900 (`--font-weight-logo`).

| Role | Size | Weight |
|---|---|---|
| Display heading | 36px | 800 |
| Screen heading | 28px | 800 |
| Subheading | 18px | 500 |
| Body | 16px | 400 |
| Label / tag | 16px | 400 |
| Big number | 48px | 800 |

**Type scale:** every text size is one step of the scale 14, 16, 18, 20, 24, 28, 36, 48, 64 (`--text-14` … `--text-64` in globals.css). The role variables (`--font-size-display`, `--font-size-title`, `--font-size-lead`, `--font-size-logo-letter` …) only point to these steps; no component sets a size of its own.

Minimum text size: 16px. Two approved exceptions: the table column headings are 14px, and the days of the calendar window (opened from "יומן" in the sidebar) have a 32px tap area (desktop only). Text inside the landing page's decorative mess pieces (aria-hidden) may also be 14px.

## Spacing
**Spacing scale:** 4, 8, 12, 16, 24, 32, 48 – every gap, padding and margin is one of these steps (`--space-half`, `--space-1`, `--space-1-5`, `--space-2`, `--space-3`, `--space-4`, `--space-6`). Mobile, and the landing / login / register / forgot-password pages at every width, use the steps as they are; the compact desktop uses smaller steps of the same scale (below). All parts of a page start and end on the same lines: the content's edges, the page heading and the sections share one start line.

## Compact desktop (inside the app, from 1024px)
The app screens (everything inside AppLayout: home, application, add, update, profile, 404, and their windows) are compact on desktop. It is done only with variable values on .app-layout in globals.css – no component has its own sizes for it. The landing page and the login / register / forgot-password pages are not inside AppLayout and stay exactly as they were.

| Variable | Mobile / outside the app | App, from 1024px |
|---|---|---|
| Spacing (--space-half, -1, -1-5, -2, -3, -4, -6) | 4, 8, 12, 16, 24, 32, 48 | 4, 8, 8, 12, 16, 24, 32 (one step less, still on the scale) |
| Card radius (--radius-card) | 24px | 16px |
| Input radius / sheet radius | 16px / 32px | 12px / 20px |
| Button and input height | 52px | 44px (buttons stay fully rounded) |
| Icons (--icon-size, --icon-size-sm, --ai-icon-size) | 24, 20, 36px | 20, 18, 32px |
| Borders (--border-width-strong, --border-width-selected) | 1.5px, 2px | 1px, 1.5px |
| Shadows and halos | as above | lighter shadows, halo 3px, rings 2px |

Inside the app at every width: page titles at most 28px (--font-size-display), big numbers at most 36px (--font-size-big-number), card titles 18px. Mobile keeps its spacing; only these big headings got smaller.
Never below 16px text, and touch targets stay 44px (--touch-target) everywhere.

## Radius
- Inputs: 16px
- Cards: 24px (16px inside the app on desktop)
- Bottom sheet: 32px (top corners only)
- Buttons and tags: fully rounded (999px)

## Glass style
- **App background:** not plain white. A light base (#FCF9F7) with only two large, soft color blobs: peach at the top right and blush at the bottom left. The blobs are fixed behind the content and do not scroll. The path card and the update window's top band use the same two blobs. No sparkle or star icons anywhere.
- **Glass surfaces:** cards, tables, the sidebar and the Footer are semi-transparent white (about 60%) with a background blur (`backdrop-filter: blur(20px)`), a thin white border and rounded corners, so the background colors show through. Hover: a little more opaque (about 80%).
- **Not glass:** buttons, tags and text keep their solid colors, so readability and contrast stay the same.
- In code: the `.glass` class and the `--glass-*` variables in globals.css.
- No longer used: the new style below replaces it everywhere, inside the app and on the landing and login pages. The classes and variables stay in globals.css, but new-style.css points them to the flat surface.

## New style: white, lively colors, no boxes, quiet motion
Content, layout and what every page does stay the same. The look lives in src/styles/new-style.css, on every page: inside the app (`.app-layout`) and on the landing and login / register / forgot-password pages. All values are variables in globals.css.

- **Background:** white (`--color-paper`, #FFFFFF) on every page, the surfaces and the sidebar too. No color blobs and no gradients.
- **Color:** black text (#111111), secondary text (#5B5F7A), very light lilac lines (see Colors). Blue (`--color-accent`, #485CE6, white text on it) for: "זיהוי ועדכון" (sidebar, update page, update window, the round button in the phone's Footer), the main buttons, links, the current page in the sidebar, today and the event-day dots in the calendar, the dot at the end of the logo. Coral (`--color-warm`, #FF615C, black text on it) for energy: the ראיון stage, the logo's geresh, important moments and the reminder circles. Light happy colors, always with black text: yellow #FFF98F, light pink #F9D2DD, lilac #A1A5FF – each stat card in a different one, the stage tags, the marked word in the home heading, notes and the drawings. Inside the app `--color-primary` points to black, so the old places that used it stay black; blue comes from `--color-accent`.
  - Blue text (links, the current page) uses `--color-accent-text` (#3A4BC9, 6.9:1 on white); white on blue is 5.3:1. Coral is never text (2.95:1): coral text uses `--color-warm-text` (#C2312C, 5.6:1).
- **Lines:** thin very light lilac lines (`--color-line`, #EEEAF5) between parts and around the surfaces (`--color-surface-line`, #EEEAF5).
- **No boxes:** no cards with rounded corners or shadows. The parts (the home scene, the small numbers, "דורש תשומת לב", "עדכונים אחרונים", the application details and path, the prep list, contacts, the profile, the update page, the add-application wizard, the archive, the 404 places) stand on the background: a heading, the content and a thin line under it.
- **Surfaces** (the applications table, the sidebar, windows and pop-ups): white like the page (`--color-surface`, #FFFFFF), a thin lilac line around (#EEEAF5), no blur, no corners, no shadow. The table is open on its sides, like a table in a document.
- **Company logos:** a small square (`--logo-size` 36px, `--radius-logo` 3px) taking turns between five colors with a bold letter: white on blue, black on coral, lilac, light pink and yellow (see Colors). Each company always gets the same color everywhere (a simple hash of its name, ApplicationCard.jsx); the 5 open sample companies get 5 different colors.
- **Upcoming interview:** no picture. The type and day as a stage tag ("● ראיון היום"), then the date large ("24 בדצמבר") and the time from–to ("10:00–10:45"), then the company with the role under it, a short list of facts (עם: the interviewer, איפה: the address or Zoom, הגשה: "לפני 28 ימים") and "איך להתכונן". Aligned to the start of the line.
- **Home layout (desktop):** a simple top – one heading (the date above it) and the woman big in her scene next to it (see "The woman inside the app"); no huge date. The table comes right under it, its first rows visible without scrolling, then "עדכונים אחרונים". A narrow side column: the search and the bell, two small numbers ("פתוחות", "מחכות לתשובה") and "דורש תשומת לב". 1024–1279px: one column – the search on top, the numbers and "דורש תשומת לב" after the table.
- **Headings:** big headings in Rubik 800, the same font as the rest of the text. The home heading is black and large (`--font-size-title`), with no highlight behind "ראיון היום". Above it, instead of a greeting, today's date in the secondary color ("יום חמישי, 24 בדצמבר").
- **Fewer separators (•):** a company and its role are not joined with a dot: the company on one line and the role in the secondary color on the line under it (the `.role-line` class), in "דורש תשומת לב", the archive, the cards on the phone, "מה ה-AI הבין" and the application picker.
- **Big numbers:** black, counting up from 0, each stat card on its own light color (yellow, light pink, lilac) with black text. Under each one: its label and a specific sentence ("1 בשלב ראיון, 1 עם הצעה", "Fiverr ואלביט מערכות לא ענו"; on the profile "X מתוך Y חברות חזרו אלייך", the companies' names, "מהיום שהגשת ועד שמישהו חזר אלייך").
- **Icons:** only where they help understand: navigation (back, the Footer), channels (mail, WhatsApp, phone), alerts and the reminder bells, check marks, and the call / write buttons of contacts. No icons in headings and none for decoration. Removed: the bell next to "כדאי לבדוק", the clipboard next to the prep list, the pencil next to the wizard tip, the icons on the 404 places, the small bells in the table, the sidebar link icons, the icon on "זיהוי ועדכון", the eye next to "מה ה-AI הבין" and the icons of its rows, the shield next to "שום דבר לא נשמר בלי האישור שלך", the feature icons on the landing and login pages, the arrow on "בואי נתחיל", the info icons in the upcoming interview, the arrows in "כדאי לבדוק", the edit icon on the profile and the arrows in the archive. The add-application steps show their number (1–4) instead of an icon.
- **Copy that sounds like a person:** short and specific, with the company's name and the real number of days ("Fiverr לא ענו כבר שבוע. אולי שווה לשלוח להם הודעה קצרה?"). No generic sentences and no exclamation marks.
- **Real-looking sample details:** an interview has a start and end time ("10:00–10:45", `timeRange` in utils/dates.js), the interviewer's name, a short address and the days since applying ("הגשת לפני 28 ימים"); waiting times are written in words ("שבוע", "יומיים", `daysText`).
- **Empty states:** one short personal sentence and one button, no illustration ("עוד אין כאן מועמדויות, אז נתחיל מהמשרה האחרונה ששלחת אליה קורות חיים." + "הוספת מועמדות"). The same for no search results, an empty "דורש תשומת לב", an empty archive and an empty reminders list (there, only the sentence).
- **Keyboard shortcuts** (hooks/useShortcuts.js, inside the app): **N** opens "הוספת מועמדות" (/applications/new) and **U** opens "זיהוי ועדכון" (/update). They work by key position, so also with a Hebrew keyboard; not while typing in a field, not with Ctrl / Alt / Cmd, and not while a window is open. No key labels are shown on the buttons; the shortcuts just work. The links carry `aria-keyshortcuts`.
- **Notifications (reminders):** the bell at the top has no colored circle; the number of reminders stands next to it as plain text in dark coral (`--color-warm-text`) (16px, the minimum). In the reminders list the bell icons sit on a coral circle, and so do the small bells next to applications on the phone.
- **Search field:** no background and no frame, only a thin line under it (`--color-field-line`), black while typing.
- **Stage tags:** a small colored pill with the stage name in black: הוגש yellow, שיחה lilac, ראיון coral, הצעה green (#5FD39B), נדחה very light lilac (#EEEAF5) with secondary-color text. The name is always written, so the color never carries the meaning alone.
- **Stage filter above the table:** plain text, the current one with a 2px black line under it that slides to a new choice (each at least 44px wide).
- **Table:** column headings in the secondary color at 14px (`--font-size-table-head`, the only text under 16px); the "עודכן" column is aligned to the end of the line with even-width digits. The rows are one list, newest update first, and so are the cards on the phone. The table stands right on the page: no background, a thin line (`--color-line`, #D6E2F5) between the rows only, and a slightly darker line (`--color-surface-line`) under the column headings, which have no background either. Under the mouse a row gets a very light lilac background (`--color-fill`, #F6F4FA). Under the mouse (or keyboard focus) a small "לפתיחה ←" appears on the left end of the row (`--table-open-width`).
- **Sidebar:** the links are text only, no icons. The current page is blue text with a blue line under it that slides to the new page, no background. Next to "הוספת מועמדות" and "זיהוי ועדכון" a small key: N and U.
- **Logo** (the Logo component): the word "ג׳ובטרק" in Rubik 900 (`--font-weight-logo`), black (`--color-text`, #111111), 36px (`--logo-word-size`), with no dot and no special color for the geresh (the Hebrew geresh ׳). Under it, as wide as the whole word, a coral line (`--color-warm`, #FF615C) about 3px thick (`--logo-line-width`) with round ends: it starts on the right as an uneven wavy scribble and slowly straightens, ending fully straight on the left – from mess to order, in one line (an SVG path; `vector-effect: non-scaling-stroke` keeps its width). On a narrow phone the size is the smaller of 36px and 10% of the screen width (`--logo-word-fluid`), so it shrinks a little and is never cut; under 360px the line is thinner (`--logo-line-width-sm`, 2px) with fewer waves.
  - **Motion, on the landing page only:** when the page loads the line is drawn from right to left (stroke-dashoffset, `--logo-draw` 1.2s – the one allowed exception to "only transform and opacity", for this drawing); when the mouse comes over the logo it is drawn again. In the sidebar and on the login pages it is already drawn, with no motion. Reduced motion: drawn, still.
  - Where: the top of the sidebar, the top of the landing page (start side), and the top of the login / register / forgot-password form.
  - It is a link with aria-label "ג׳ובטרק, לעמוד הראשי"; the word and the line are decoration (aria-hidden). On the landing and login pages it goes to the landing page (/), inside the app to the home screen (/home). At least 44px high.
  - Contrast: black on white 18.9:1. The coral line is decoration and the word reads without it.
  - **Browser tab icon** (public/favicon.svg, linked in index.html; the tab title is "ג'ובטרק"): a blue square (#485CE6) with rounded corners, a bold white ג drawn as lines (not a font, so it stays sharp at 16px), and a small yellow dot (#FFF98F) with a thin black edge in the top corner.
- **Buttons and small controls:** small rounded corners (`--radius-button`, 6px) on every button, "זיהוי ועדכון" too; inputs too. The "זיהוי ועדכון" button in the sidebar has no icon and is a little lower (`--button-height-accent`, 40px), but its tap area stays 44px. The round blue button in the phone's Footer stays round with its icon.
- **Landing page:** the same background, lines and fonts. The three features are a bold title and one line each, no icons. Blue only on the main button ("בואי נתחיל") and the "כניסה" link (and the ראיון dots in the preview).
- **From mess to order on the landing page** (MessDemo, for show only, role="img" with one sentence, everything inside aria-hidden): a young woman at a desk with an open laptop, the same woman as everywhere (Peep, see below): a coral shirt, a coral nerve cloud, blue sparkles. Around her and on the desk 4–5 used pieces, tilted at different angles, over each other, with uneven shadows, each with a small source label: an email with a coffee stain, a WhatsApp bubble held by tape, a crumpled yellow note with "!!" and a crossed-out word, a missed call with its number circled, a calendar reminder with a torn edge (all CSS and SVG). In the mess she holds her head, her head trembles, a nerve cloud above her, the screen is empty. Then the pieces fly into the screen and straighten on the way (the dirt fades away); a clean card appears on the screen, which lights up a very light blue-lilac, a soft shine passes over it once and its fields come in one by one; she calms down, leaning back with a cup of coffee and a sparkle (the poses fade softly into each other). After a calm hold everything goes back to the mess and the next round shows another company (Wix, Monday, אלביט). On the phone 3 smaller pieces, the woman small above the laptop. Reduced motion: only the calm moment with the card, still. Text inside the pieces may be 14px. All colors and times are the `--mess-*` variables.
- **The woman of the story** (Peep, components/Peep): the same young woman everywhere – the landing page, the login pages and inside the app – my own pen drawing (not a downloaded illustration). Always aria-hidden.
  - **Look:** a young, responsible student looking for her first job – calm, focused, optimistic. Slim, narrow shoulders (`--peep-body-scale` narrows the body), a long thin body and a longer neck; dark brown hair (`--peep-hair`) in a neat low ponytail over her shoulder with a lilac band and a few loose strands; thin round glasses; a blue button-up shirt (`--peep-blouse`, white collar, a placket with buttons) under an open light-yellow jacket (`--peep-shirt`, also her sleeves), a lilac bag strap across. Hands are simple mitten shapes with finger lines.
  - **Line:** black (#111111), a pen line whose width changes (an SVG filter draws the drawing twice, moved a little differently); outlines 2px (`--peep-line`), details – fingers, strands, the collar, the glasses – 1.2px (`--peep-line-thin`). Every line has fill="none".
  - **Flat fills (on purpose):** the shirt blue, the jacket yellow, the hair dark brown, the strap and the band lilac, the folder and the notes yellow, the envelope, the cup and the armchair light pink, the phone lilac, the WhatsApp bubble green; her face white. The lines stay black.
  - **Faces:** hope – brows a little raised and a soft smile; a little happier (warm); bright – brows up, smiling eyes; confused – one brow raised and a slightly crooked mouth; calm, oops, joy, upset.
  - **Landing:** upset, then calm. **Login pages** – full of hope, not happy yet: register – holding a yellow folder; login – calm with a cup of coffee; forgot password – scratching her head with a small smile. After a valid submit she lifts her head and her face brightens (`--peep-lift`), then the next page. Next to each form a headline in the same font as the sentence under it, bigger and bold.
  - **Confused only on errors:** she turns her head to the form, tilts it, and a small pen question mark appears only while a red error message is shown next to a field (no e-mail, a wrong e-mail, no password, a short password, no name). On entering a page, before any submit, she is always hopeful; when the last error is fixed she turns back to hope, softly. The other faces and the question mark are hidden by the opacity attribute too, so she never looks confused while the styles load.
  - **Register, an interactive folder:** she and her folder fill most of their side (`--auth-peep-width-lg`, 400px). Messy, dirty pieces float slowly around her (stains, pen scribbles, crossed-out words, at odd angles; no tape). Each field sends its own piece into the folder: a name the crumpled yellow note, a valid e-mail the pink envelope, a password of 6 characters or more the WhatsApp bubble over a missed-call slip. A piece stays in sight on its whole way to the folder's mouth, straightening (`--peep-piece-in` 700ms), then it is swallowed and the folder squashes a little (`--peep-gulp`). Without the form the story goes on: every 3.5s one of three loose scraps (a crossed-out paper, a torn calendar reminder, a missed-call slip) drifts slowly into the folder (`--peep-wander` 1.8s), the folder swallows it, and a second later a new dirty scrap (the next shape) comes in from its side (`--peep-piece-come`). When all the fields are filled the scraps still out fly in one after another (`--peep-piece-stagger`), the folder closes with a small blue ✓ (`--peep-close-after`) and she breathes out in relief. Emptying a field brings its piece back. Reduced motion: no flying – the pieces are already inside and the folder is closed.
  - Desktop: the form on one side, she (300px) and the headline on the other; phone: she is small above the form, next to the headline. Reduced motion: no motion at all, the right pose and face at once. All values are the `--peep-*` and `--auth-*` variables.
- **The woman inside the app** (the same Peep):
  - **Home – the figure is the story** (HomeScene): next to the heading she stands big (`--home-peep-height` 260px from 1280px, 210px at 1024–1279px, 150px on the phone). Her sentence is in a small speech bubble drawn in a 2px black line (aria-live); the drawing is aria-hidden. What she says, in this order: a row under the mouse (only while the mouse is on it, or a row in keyboard focus) – one sentence about that company, back to the default when the mouse leaves; a moment (below); a tip (a click on her, "טיפ קצר"); a stage filter; the question of the day; in the evening the evening sentence; otherwise the day: an interview today, an application waiting long for an answer, or nothing urgent.
    - **"איך את מרגישה היום?"** once a day in her bubble, with three plain buttons, each with a small face drawn in her line (not an emoji): עייפה – she sits with coffee: "יום עייף? יש רק דבר אחד חשוב היום. את השאר נעשה מחר." (the task note then says "רק דבר אחד:"); בסדר – a smile and a nod: "יופי. בואי נעשה דבר אחד קטן ונמשיך."; מלאת אנרגיה – a small jump: "יאללה! יש N מועמדויות שמחכות להודעה ממך." (the real number). The answer is kept in localStorage until the end of the day (`jobtrack-mood`); a small "לשנות" asks again. With no answer, after `--home-mood-wait` (9s) she goes on to the day sentence.
    - **Today's task** on a small tilted note next to her (one task): an interview today – "להתכונן לראיון ב-<company>" with a link to its prep list; else an application waiting for an answer – "לשלוח הודעת מעקב ל-<company>" with a link to it; else "להוסיף מועמדות חדשה". "עשיתי" – she gives a high five, palette confetti, "כל הכבוד. צעד אחד קדימה."; the note is crossed out with "✓ נעשה היום" until the end of the day (`jobtrack-task`).
    - **Time of day** changes her pose and props, not the main sentence: morning (until 12) – stretching with coffee; noon (12–18) – working at the laptop; evening (from 18) – a lamp is on, "מספיק להיום. עשית מספיק."; an evening after an interview – "איך היה הראיון ב-<company>?" with "לעדכן", which opens /update with that application already chosen.
    - **To see every state:** /home?time=morning | noon | evening, together with day=waiting | calm (e.g. /home?time=evening&day=calm); clear localStorage (jobtrack-mood, jobtrack-task) to see the question and the task again, or press "לשנות".
  - **Application page – she walks the trail** (StagePath): the stage path is a trail about 120px tall (`--path-peep-height`, 96px on the phone) and she stands by the current station with "את כאן". On entering she starts at הוגש and walks along the line to the current stage (`--peep-walk` per station), facing the way she walks, her legs stepping; each station lights up as she passes it. After an update she walks from the old station to the new one and reacts: שיחה / ראיון – she jumps ("יש! זומנת."); הצעה – arms up with sparkles ("הגעת. מגיע לך."); נדחה – she sits on a yellow bench, a hand on her heart ("לא הפעם. יש עוד בדרך."). She is placed with container units, so she moves with transform only. Reduced motion: she stands at the current station at once, in the right pose.
  - **Add application – writing in her notebook** (WritingDesk): she sits at her desk writing in a notebook next to her, its pen moving in small loops while a field is filled; each filled field appears in the notebook as a short line in blue pen, a little crooked, on ruled paper (company, role, "דרך <source>", "נשלח <date>", "שלב: <stage>", the contact). On the phone the notebook shows only the last three lines. On save the yellow cover closes over the page (with a white label: the company), she smiles with her arms on it and says "נשמר. עוד צעד בדרך."; after a moment the home screen opens. From 1024px the page is two columns of the same height: the form (with the step path on top) on one side; on the other "ככה היא תיראה ברשימה" – a live preview of the new card exactly as in the list (the company square, company, role and stage tag), filling in as the form is filled, with "זו תהיה המועמדות ה-N שלך. כל אחת מקרבת אותך." (the real next number) under it; under that she sits big with her notebook clear (`--writing-peep-height` 230px, 300px from 1280px), level with the bottom of the form. On the phone she sits above the form.
  - **Update page** (UpdateScene): she stands big next to the message box (`--update-peep-height` 300px; on the phone 120px, next to her bubble) and reacts to the way the message comes in: pasting – at a yellow laptop whose screen shows the start of the message, leaning forward reading while the AI reads; a file – holding a page and looking at it; recording – a hand by her ear, small sound waves. She explains the page herself in her bubble, step by step, with a blue ring around the part she talks about (the box, "זיהוי ועדכון", the approve line): "קודם מדביקים הודעה, מעלים קובץ, או מקליטים סיכום של שיחה." → "ג׳ובטרק מזהה את החברה, השלב והמועד." → "בסוף את מאשרת, או מתקנת אם צריך." → "יאללה, נסי!". "הבא" in the bubble, or by itself every `--update-guide-step` (5s); by itself only on the first visit (`jobtrack-update-guide`), after that only with the "?" button. Any action (another tab, typing, a file, recording) ends it. The ring covers nothing and never blocks a click. In the suggestion window she stands small next to "מה ה-AI הבין" and nods; when nothing was understood she is puzzled next to the red alert.
  - **Archive:** she sleeps gently, big (`--archive-peep-height` 195px, 270px from 1024px): her head lies sideways on her folded arms, her cheek on her arm, eyes closed behind her glasses, a strand of hair falling over her sleeve, her rounded back behind, all on a neat stack of closed folders (pink, lilac); small Z's float up slowly. A little sad, but calm. Above her the heading "לא כל ניסיון מגיע ליעד. גם זה חלק מהדרך."
  - **Profile:** she sits big in a soft pink armchair with coffee, smiling (`--profile-peep-height-lg` 300px), above the details card in the narrow column; her bubble: "N מועמדויות ששלחת. תראי כמה עשית." While a chart is under the mouse (in focus, or tapped) she looks toward it, nods, and says something with the real numbers: the donut – "83% ענו לך. זה המון.". In the stages and the weeks each bar has its own sentence (the bar under the mouse, in focus or tapped; between the bars her usual sentence): הוגש "N מחכות לתשובה. לפעמים זה לוקח זמן, וזה בסדר.", שיחה "N בשלב שיחה. יש מי שרוצה להכיר אותך.", ראיון "N בשלב ראיון. את ממש קרובה.", הצעה "N הצעת עבודה! זה ההישג הכי גדול.", נדחה "N דחו אותך. זה לא אומר עלייך כלום. תמשיכי ככה.", and for 0 a fitting sentence (הצעה: "עוד לא, אבל זה בדרך."). Weeks: "בשבוע של 6.12 שלחת N מועמדויות. כל צעד נחשב.", the busiest past week "בשבוע של 29.11 שלחת הכי הרבה. היית חרוצה במיוחד.", a week with none "בשבוע של 13.12 לא נשלחו מועמדויות. גם מנוחה היא חלק מהדרך.", this week "השבוע עוד לא נגמר. יש זמן לשלוח עוד אחת." The numbers and dates are the real ones; plain text in the aria-live bubble.
  - **Landing – how it works** (HowItWorks): she does each step in the demo window – on her phone while the message is typed, reading while it is scanned, jumping when it is approved.
  - **The same everywhere:** the same woman and line in every scene, fill="none" on the lines except the flat fills, only palette colors; on the phone she is smaller but on every screen, with no sideways scroll. Her buttons and sentences are plain text; the drawing is aria-hidden. Poses: upset, calm, collect, trust, scratch, ready, phone, read, write, done, paste, sheet, listen, stretch, five, sleep, point, walk, jump, cheer, heart; legs ("stand", "sit" on a bench, "armchair") only on the path and the profile. A pose may bring its own body (torso) and hide the ponytail (asleep). Reduced motion: no jumps, confetti, moving waves or auto-advance – only the pose and the sentence.
  - **Moments of joy after an update:** to שיחה or ראיון she stands next to "עודכן" and jumps ("יש! זומנת."); to הצעה – arms up with coral sparkles ("הגעת. מגיע לך."); to נדחה – a hand on her heart ("לא הפעם. יש עוד בדרך."); the message stays about 2.6s and slides away. Reduced motion: the right pose without moving, the moments as a plain message.
  - The story, one loop of about 9 seconds (`--demo-loop`): a WhatsApp message slides in ("היי שירה, נשמח לזמן אותך לראיון ביום שני ב-10:00"); under it the AI's suggestion ("Wix · מעבר לשלב ראיון", black); a check mark ✓ as if the user approved; the Wix row gets a light background, its dot turns blue and its stage changes to "ראיון"; the interview card changes to the new date. After a short pause everything goes back to the start, and the next loop tells the same story with Monday (Wednesday at 14:00).
  - Soft and staggered: only sliding (`--demo-slide`, 8px) and fading. An old text always leaves before the new one comes in, so two texts never show on top of each other.
  - Under prefers-reduced-motion nothing moves: the end of the Wix story is shown, still.
  - The panel is `role="img"` with an aria-label that tells the story, so screen readers get it in one sentence.
  - Phone: the panel is under the title and text, smaller (three rows, without the role), and the story plays there too. Desktop: it is on the other side of the text, centered in height, up to `--demo-width` (460px) wide.
- **Login / register / forgot password:** the form is on one flat surface a little darker than the background (`--color-surface`), a thin line around it (#CCDCF5), 6px corners, no shadow. The fields have no background and a thin grey-blue frame (`--color-field-line`, #74859F, 3.2:1), black while typing. On desktop the features stand on the background, split from the form by a thin line. Blue only on the main button and the links (`--color-accent-text`).
- **Motion** (smooth, quick, never in the way). The rules:
  - **One curve everywhere:** `--motion-ease`, cubic-bezier(0.2, 0.8, 0.2, 1). JS animations read their timing from the same variables (utils/motion.js).
  - **Times:** small changes 150–250ms, big changes between screens 300–450ms. Nothing longer, except loops while something is loading.
  - **Only transform and opacity move.** Colors and backgrounds change through a layer that fades in (opacity); lines grow with scaleX. Two exceptions: a check mark or path being drawn (stroke-dashoffset), and the size of the View Transition groups, which the browser animates itself.
  - **Reduced motion:** under prefers-reduced-motion everything is off: no animations, no transitions, no view transitions, no parallax, no shrinking heading. Numbers show their final value, check marks are drawn at once.
  - Text stays at least 16px and targets 44px during every animation.

  | Variable | Time | Used for |
  |---|---|---|
  | `--motion-press` | 150ms | A button or small control sinks in; a field's line fills |
  | `--motion-hover` | 200ms | Hover layers, the small arrows, a changing number slides |
  | `--motion-popup` | 250ms | Pop-ups open and close; a check mark is drawn (`--check-draw`) |
  | `--motion-page` | 350ms | Sidebar pages slide sideways (`--page-shift` 24px); the toast rises |
  | `--motion-grow` | 350ms | The update window grows out of the button that opened it |
  | `--motion-shared` | 400ms | A table row opens into the application's page |
  | `--motion-slide` | 300ms | The line under the current filter / sidebar link, table rows moving |
  | `--motion-enter` | 400ms | The parts of a page rise and fade in (`--motion-stagger` 40ms between parts, `--motion-stagger-row` 35ms between rows) |
  | `--motion-count` | 450ms | The big numbers count up from 0 |
  | `--motion-loop` | 1200ms | Loops while loading: the reading line, the three dots, the skeleton's shimmer |

  **Between screens** (View Transitions API, hooks/useViewTransitionLocation.js, utils/pageMotion.js)
  - **A row opens:** clicking a row of the home table (or a card on mobile) opens it into the application's page: the row becomes the page, and the company's square and name move into the page heading (shared transition names `shared-card`, `shared-logo`, `shared-name`). Back on home, they move back into the row.
  - **Sidebar pages** slide sideways by the menu's order (זיהוי ועדכון, המסלול שלי, הוספת מועמדות, ארכיון, פרופיל): a page lower in the menu comes in from the left, a higher one from the right. Other changes fade. The sidebar and the Footer do not move.
  - **The update window** grows out of the button that opened it and closes back into it (Modal, Web Animations). Without a button (a shortcut key) it opens like other pop-ups: from 96% (`--popup-scale`) with a fade.

  **Inside screens**
  - Page parts appear one after another; table rows come in one after another.
  - **Reading a message:** a thin blue line passes over the text again and again (ReadingLine), and the button shows three dots ("מזהה"). The suggestion then appears line by line.
  - **Approval:** the "עודכן" toast rises from the bottom and its check mark is drawn. On the application's page the path's line fills from the old stage to the new one, and the new station lights up once (a scale and a ring that fades).
  - **Numbers** (CountUp) count up from 0 once; when they change later (after filtering, a tick in the checklist) the old number slides out and the new one in. Screen readers get only the final number.
  - **Landing page:** parts are revealed as they scroll into view (hooks/useReveal.js, `data-reveal`), and the preview moves a little slower than the page (`--parallax-strength`, 8%).
  - **Home heading** shrinks to 86% (`--header-shrink`) over the first 160px of scrolling; the date above it fades.
  - **Loading:** before the app starts, a grey skeleton of the page with a soft shimmer (index.html, styles/skeleton.css) instead of a blank screen.
  - **Pop-ups** (the reminders list, the calendar window): open from 96% with a fade, the calendar window also slides in from the side, and close in reverse. Closing uses hooks/useExitAnimation.js: a still copy plays the closing animation and is removed.
  - **Sliding lines** (hooks/useSlidingLine.js): the line under the current filter and sidebar link is 1px wide and stretched with scaleX, so only transform moves. **Table rows** (hooks/useFlip.js) slide to their new place when filtering.

  **Micro-interactions**
  - Buttons get slightly lighter under the mouse (blue ones get a halo) and sink in when pressed.
  - Table rows and sidebar links: a soft background fades in and a small arrow slides in (`--arrow-shift` 6px).
  - Fields: on focus a blue line fills in from the side; on error the field shakes 4px (`--shake-distance`) and the red message slides in.
  - Checklist: the check mark is drawn and a thin line strikes through the item from the right.
  - Calendar days: a light circle under the mouse; the day's window slides in.
  - The switch's color fades in as a layer while the knob moves.
  - No pulse anywhere, and no moving background.## Layout
- **Mobile (up to 1023px):** one column (max 640px), Navbar on top, Footer at the bottom.
- **Desktop (from 1024px):**
  - No Footer. Instead, a simple, clean sidebar on the right (Sidebar), the same on every page:
    - Fixed: 260px wide (`--sidebar-width`), full screen height, never moves when scrolling. The page always reserves the scrollbar space (`scrollbar-gutter: stable`), so the sidebar sits in exactly the same spot on short and long pages, and the content always starts the same distance from it.
    - Top: the logo, the word "ג׳ובטרק" with its coral line, already drawn (see New style → Logo); it links to the home screen.
    - Below: a blue "זיהוי ועדכון" button, text only.
    - Links, text only: המסלול שלי (with a small count of open applications), הוספת מועמדות, ארכיון. פרופיל sits alone at the bottom.
    - The current page's link is blue text with a line under it (see New style).
    - Under the links, a link-like button with a small calendar icon, "יומן". It opens a small window next to the sidebar (`--sidebar-cal-width` 300px, role="dialog", an X, Escape or a click outside closes it, focus goes back to the button) with the month calendar (MiniCalendar). Header: the month and year with small arrows for the previous and next month. Then the weekday letters (א–ש) and the days, 7 columns, each day a 32px tap area (`--calendar-day-size`). Today has a blue circle with white text. A day with an interview or call has a small blue dot under the number (`--calendar-dot-size`) and is a button; other days are plain text.
    - Clicking a day with a dot opens a small white window next to the calendar window (`--calendar-popover-width`): the day ("היום · יום ד' 23.12"), an X, and one row per event: time, company and stage tag. A row opens the application. The window closes with X, Escape or a click outside it. No company list or extra cards in the sidebar.
  - The content fills the rest of the screen, up to 1200px wide.
  - Home ("המסלול שלי"): see "Home layout" in New style.
  - Application page ("פרטי מועמדות"): from 1024px the path card sits above the details (the path is limited to 360px high). From 1280px two columns: the details on one side, the path card on the other, sticky while scrolling.
  - Archive ("ארכיון", /archive): on top the heading "לא כל ניסיון מגיע ליעד. גם זה חלק מהדרך." and the woman asleep on her folders; then rejected or closed applications as soft grey cards (grey logo, grey tag, never red), with the last update, "נדחתה" or "נסגרה" and the date. Rejected applications from the main data open their page; three extra archive-only samples (src/data/archive.js) are plain cards, so the home screen does not change.
  - Empty states: one sentence and one button, no illustration (see New style).
  - **No large empty areas.** Every page was checked at 1440 and 1024px; where a column ended early, it got useful content for that page, never decoration:
    - Home: "עדכונים אחרונים" (RecentUpdates, 4 rows) under the applications table.
    - Update page: "מה קיבלת?" – the message box is most of the screen (`--update-box-height`), with three tabs above it (role="tablist", arrow keys): "להדביק" (the channel tabs and a tall text box), "להעלות קובץ" (FileDrop: drag a file or "או בחירת קובץ" – PDF, image, screenshot, Word; Ctrl+V of an image anywhere on the page works too; then its type icon, name, size and an X; while the AI "reads" a scan line passes over it) and "להקליט" (Recorder: a big round mic button; the microphone is asked for only on that click; "מקליט..." with a timer and moving waves, a second click stops; then a sample transcript in an editable text box; if the mic is refused, a clear message with role="alert"). All three are a demo: no file is uploaded, no speech is turned into text and the detection is a sample. Under the box: "ההצעה נפתחת לאישור שלך. שום דבר לא נשמר בלי האישור שלך." and "זיהוי ועדכון". Next to the box (from 1024px), under her: "אין הודעה כרגע? נסי דוגמה" – three sample messages. "עדכונים אחרונים" is not on this page. From the home screen's "לעדכן" the line "עדכון ל-<company>" with "מועמדות אחרת" shows above the tabs.
    - Add application: the heading "יש! עוד הזדמנות בדרך." and the line "כמה פרטים, וזה אצלך."; the fields have a clear line (`--field-border`, #5B5F7A) on a white background, black labels, and on focus a thicker blue line (red with an error); a tip for each step under the form; next to it the live card preview and her notebook (see "The woman inside the app"); the list warns when the typed company is already there.
    - Profile: "החיפוש שלי במספרים" on top of the wide column and bigger (the total at 48px, `--profile-chart-height`, `--profile-donut-size`): the donut and the stages in a row from 1280px (one under the other at 1024–1279px), the weeks under them, then two figures (reached an interview, average days to an answer); then settings. The narrow column (`--profile-side-width`): she in her armchair with her bubble, the details card (avatar, name, email, עיר, טלפון, תפקיד מבוקש, לינקדאין – sample data only, the LinkedIn link is linkedin.com/in/example), "עדכונים אחרונים" (at most 3) and "התנתקות". Phone: her, the numbers, the details, the updates, the settings.
    - Landing: the top fits in one screen, in one row of three parts on desktop: on the right the mess-to-order scene (MessDemo, see New style; `--landing-mess-col`, wider from 1280px), in the middle the title "כל החיפוש. במקום אחד.", the sentence and "לסדר את החיפוש שלי", on the left a small "איך זה עובד" (HowItWorks) – three steps one under the other, each with a number and its own small still picture: "1. מדביקים" (the WhatsApp bubble), "2. ג׳ובטרק מזהה" (the message with its words marked yellow), "3. בלחיצה אחת הכל נכנס לכרטיס המועמדות" (the card with ✓). The steps play in order, on their own loop (not tied to the scene): step 1 – the bubble is typed letter by letter; step 2 – a scan line passes over the message, then Monday, מחר and ב-2 turn yellow one after another; step 3 – the Monday card pops in from a little smaller, its lines come in one after another and the ✓ is written. The playing step's blue number grows a little (`--how-number-grow`), the steps not reached yet are pale (`--how-pale`, their pictures hidden). After all three a rest (`--how-rest` 3.5s), then it starts again. A click on a step (its title is a button) plays it again from the start; while the mouse is over the area the loop waits (the playing step still ends). Each step ends on the animationend of its last part; all times are `--how-*` variables. Only transform and opacity move. Reduced motion: all three in their final state, still, no loop, the titles plain text. No tabs and no separate mess section. Phone: the title, the sentence and the button, then the scene, then the three steps; no sideways scroll. Then the closing line "אין יותר מה לזכור בראש." with the button.
    - Login / register / forgot password: the form on one side, "כל החיפוש. מקום אחד." with the three features on the other, on the paper behind a thin line. On login and register, above the form: "להמשיך עם Google", "להמשיך עם Facebook", "להמשיך עם LinkedIn" (SocialLogin: white buttons, each with the service's own small logo at `--social-logo-size`, in the services' own colors `--brand-*` – the only non-palette colors, only inside these logos), then a thin line with "או" and the regular form. A demo: a click acts like a login that worked – her moment of hope, then /home (real Supabase Auth in lesson 8).
    - 404 (NotFoundPage): a big black "404", a short message, three link cards (המסלול שלי, זיהוי ועדכון, הוספת מועמדות) and "עדכונים אחרונים".

## Components
The descriptions below come from the original design. Their color words (raspberry, peach, blush, butter, white) name the old variables; with the new style those variables are black (`--color-primary` inside the app), blue (`--color-accent`) or the very light lilac fill (the pastels → `--color-fill`). The current colors are in Colors and New style.

- **Buttons:** height 52px (44px inside the app on desktop), fully rounded. Primary: #1B1820 with white text. Accent ("זיהוי ועדכון"): #C93D78 with white text. Secondary: white with 1.5px #1B1820 border.
- **Icon buttons:** round, 44×44px.
- **Cards:** inside the app there are no card boxes (see New style); on the login pages, the form is one flat surface with a thin line and 6px corners (see New style). The upcoming-event card has a colored pastel area on top with a stage tag.
- **Inputs:** background #F6F1EE, height 52px, radius 16px, label above (16px, muted), error message in #A4231B below.
- **Navigation:** top bar (Navbar) with a round back button and a title; bottom bar (Footer, glass) with "בית" and "פרופיל" and a round raspberry button in the middle for "זיהוי ועדכון". On desktop the Footer is replaced by the sidebar (see Layout).

- **Switch:** a pill (.switch-row + .switch in globals.css): grey when off, raspberry when on, the knob moves from right to left. The whole row is the button (role="switch", at least 44px high). Used on the profile page and for the follow-up reminder.
- **Gradient progress:** progress lines go from peach to raspberry (--gradient-progress, right to left).

### Add application – step path
- A 12px grey bar with the gradient fill up to the current step, and four 44px round stations with the step's number (1–4, bold 16px).
- Done: white with a gradient ring. Current: black with a white number and a soft halo. Future: light, with the number in the secondary color (4.5:1).
- The current step's label is bold raspberry.

### "מה ה-AI הבין" (update suggestion)
- A heading, no icon. Below, a list of rows: a short label (64px column) and the value: מועמדות (with an "החלפה" link to pick another application), שלב (with the stage track), and מועד / מקום / ערוץ only when found.
- This is a confirm window that always opens after "זיהוי ועדכון" (on the update page and in "עדכון ל-…"), even when the AI is sure. Nothing is saved automatically.
- Then the quoted message, a clear question in 18px ("לעדכן את **<company>** לשלב **<stage>**?", names in bold) and the buttons: "כן, לעדכן" (dark, full width – the only one that saves), and under it "תיקון" (opens the stage choice and "החלפה" of the application) and "ביטול" (closes without saving) side by side.
- When the company or the stage is not clear, a red alert replaces the heading and the manual choice is open; "כן, לעדכן" stays disabled until a stage is chosen.
- After "כן, לעדכן" the window closes and the application's page shows a toast.
- **Toast ("עודכן"):** a dark pill with a green check, bottom center (above the Footer on mobile), hides by itself after about 2.6 seconds.

### Application page
- **Path (the trail she walks):** a winding SVG path with four stations (הוגש, שיחה, ראיון, הצעה). A faint dashed road for the whole path, and an ink line that follows her as she walks up to the current station (after an update it continues from the old stage); stations she has not reached yet are faded and small, and light up as she passes. The labels are plain text, only the current one is a dark pill ("את כאן"). Every reached station shows its date. See "The woman inside the app" for the walk and the reactions. Reduced motion: no walk, everything in place at once.
- **Stats:** three numbers – days since the last update, the current stage (big, raspberry) and the number of contacts.
- **Follow-up reminder:** a switch "תזכירי לי לברר אם אין עדכון" and three pill buttons (3 / 7 / 14 ימים; chosen = blush with raspberry text). A muted note explains when it will appear; when the time has passed the note turns into a butter box with a bell. Hidden for rejected applications.
- **Contacts:** a card per person: a peach circle with the first letter, name and role, and an edit button. Each phone and email gets its own line with a round 44px raspberry button – call (tel:) or write (mailto:). Phone numbers and emails are shown left to right. Editing opens an inline form (name, phone, email) with a dark border.
- **Tips for the stage (PrepCard):** fixed sample content per stage (src/data/prep.js, no AI): "איך להתכונן לראיון", "איך להתכונן לשיחה", "לפני שעונים להצעה", "מה עושים אחרי ההגשה", "מה לוקחים מזה הלאה". A glass card with a blush clipboard icon, "2 מתוך 5", a thin gradient progress bar and a checklist (rows of 44px, a square box that turns raspberry with a white check; done items are muted and struck through). The checks are a demo only. From 1280px the card sits under the path card, so that column has no empty space; on narrower screens it comes after the details.
- **History:** a timeline – a thin blush line with a round channel icon per update, the date · channel and stage tag on one line, and a green tag "הוצע ע״י AI · אושר על ידך" for updates that came from the AI.

### Home – a heading that talks to the user
- Above the heading, today's date in the secondary color ("יום חמישי, 24 בדצמבר").
- The heading (Rubik 800) says the one thing that matters today, with real details: "היום ב-10:00 יש לך ראיון ב-Wix" when there is an interview today; otherwise "Fiverr לא ענו כבר שבוע" when one application waits; otherwise "2 מועמדויות מחכות לתשובה"; otherwise "המסלול שלי".

### Home – reminders (the bell)
- A round glass bell button with a raspberry badge (white number, 24px, white ring) showing how many reminders there are.
- A click opens a small glass list under the bell (340px, --notifications-width, never wider than the screen): heading "תזכורות", then one row per reminder: a round icon (blush calendar for interviews and calls in the coming week, butter bell for applications that wait for a check), the text ("ראיון ב-Wix היום ב-10:00", "אין עדכון מאלביט מערכות כבר 5 ימים") and a muted line. Each row opens its application.
- Closes with Escape (focus back on the bell), a click outside, or the bell again. The reminders are built from the sample data (src/utils/reminders.js).

### Home – small numbers and "דורש תשומת לב"
- Two compact numbers in the side column: "פתוחות" and "מחכות לתשובה".
- "דורש תשומת לב" (AttentionCard) joins the old "כדאי לבדוק" and "השבוע": interviews and calls in the next 7 days first, then applications that waited longer than their reminder – 3 rows at most (logo, company with the role under it, and the reason). Empty: one sentence and the "הדבקת הודעה" button.
- In the table (and on mobile cards) applications that wait get a small bell next to the name.

### Profile charts (SearchCharts)
- Three charts in the palette, thin marks, black 2px outlines and flat fills like the drawings, light lilac grid lines with whole numbers on the side, all text in the text colors:
  - **קיבלו תשובה** – a donut: the answered part blue, the rest lilac; it fills in from the top while the number in the middle counts up (`--motion-count`). A legend with both numbers ("ענו 5", "עוד לא ענו 1").
  - **בכל שלב** – a bar for each stage in its stage color, its name under it.
  - **הגשות בכל שבוע** – blue bars for this week and the five before it (weeks start on Sunday), the week's date under each.
- Each bar is a button (the whole column, at least 44px): under the mouse, on keyboard focus or on a tap a small black label shows the exact number ("2 מועמדויות", "נשלחה מועמדות אחת"), and its aria-label says the same. The bars grow from the baseline (transform only). Reduced motion: all in place at once.
- The stage colors are the app's fixed stage colors; yellow and the rejected gray are too light to stand out from white on their own, so every bar has a black outline and its name written under it – color never identifies a bar alone.

### Component states
Every interactive component has all of these:
- Normal: the component's color.
- Hover: a layer fades in over it (only opacity moves): a light layer on black buttons, `--color-fill` on light buttons, rows, links, icon buttons and calendar days. The blue buttons get a soft blue halo instead (`--color-button-halo`), because a lighter blue would lower the white text's contrast.
- Pressed: it sinks in to 97% (`--press-scale`).
- Focus (keyboard): a 2px blue outline (`--focus-ring`, `--color-accent`) 2px away, on everything clickable. Fields show a blue line that fills in from the side instead.
- Disabled: buttons and fields get a light grey background and grey text; small controls (tabs, tags, icon buttons) fade to half (`--disabled-opacity`). Not clickable, no hover, no press.
- Loading: the button keeps its color and shows three dots (it is busy, not unavailable); the text being read gets the reading line.
- Error: the field shakes a little, its line turns red and a short, plain message slides in under it ("חסרה כתובת מייל", "לאיזו חברה שלחת?").

## Tokens added for these components (globals.css)
- --gradient-progress, --progress-bar (12px), --progress-halo (6px)
- --ai-icon-size (36px), --ai-label-width (64px)
- --path-line-width (4px), --path-draw-duration (400ms), --pulse-duration (2400ms, no longer used: no pulse), --path-max-height (360px)
- --table-open-width (88px), --font-size-lead (64px), and the motion variables (see Motion)
- --switch-width, --switch-height, --switch-knob

## Accessibility
- Text contrast at least 4.5:1 (3:1 for large text). The palette was checked in the browser on every page at 1440 and 375px (every visible text against its real background, the bell panel and the calendar pop-up too): no text under the minimum. Black text (#111111) 18.9:1 on white, secondary text 6.2:1 on white and 5.3:1 on #EEEAF5, blue text (#3A4BC9) 6.9:1, white on blue 5.3:1, dark coral text 5.6:1, black on coral 6.4:1, on lilac 8.4:1, on green 10.1:1, on light pink 13.8:1, on yellow 17.3:1 (see Colors).
- Touch targets at least 44×44px.
