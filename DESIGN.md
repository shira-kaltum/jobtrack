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
| Blue (main) | `--color-blue`, `--color-accent` | #485CE6 | "זיהוי ועדכון", the main buttons, links, the current page, today in the calendar, the logo's dot | white on it 5.3:1; as text on white 5.3:1 |
| Dark blue | `--color-primary-hover`, `--color-accent-text` | #3A4BC9 | Hover on blue buttons, blue text | 6.9:1 on white |
| Coral | `--color-coral`, `--color-warm` | #FF615C | The ראיון stage, the logo's geresh, important moments, reminder circles, the woman's shirt | black on it 6.4:1; never as text (2.95:1) |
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
Two fonts from Google Fonts (loaded in index.html):
- **Frank Ruhl Libre** – a Hebrew serif, for big headings only: page titles, the company name, big numbers (stats). Weight 700 (--font-weight-display); the logo alone uses the heaviest weight, 900 (--font-weight-logo). --font-family-display.
- **Rubik** – everything else (body, labels, buttons, small headings).

| Role | Size | Weight |
|---|---|---|
| Display heading (Frank Ruhl Libre) | 36px | 700 |
| Screen heading (Frank Ruhl Libre) | 28px | 700 |
| Subheading | 18px | 500 |
| Body | 16px | 400 |
| Label / tag | 16px | 400 |
| Big number (Frank Ruhl Libre) | 48px | 700 |

**Type scale:** every text size is one step of the scale 14, 16, 18, 20, 24, 28, 36, 48, 64 (`--text-14` … `--text-64` in globals.css). The role variables (`--font-size-display`, `--font-size-title`, `--font-size-lead`, `--font-size-logo-letter` …) only point to these steps; no component sets a size of its own.

Minimum text size: 16px. Two approved exceptions: the table column headings are 14px, and the days of the sidebar calendar have a 32px tap area (desktop only).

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
- **No boxes:** no cards with rounded corners or shadows. The parts (the upcoming interview, the big numbers, "כדאי לבדוק", "השבוע", "עדכונים אחרונים", the application details and path, the prep list, contacts, the profile, the update page, the add-application wizard, the archive, the 404 places) stand on the background: a heading, the content and a thin line under it.
- **Surfaces** (the applications table, the sidebar, windows and pop-ups): white like the page (`--color-surface`, #FFFFFF), a thin lilac line around (#EEEAF5), no blur, no corners, no shadow. The table is open on its sides, like a table in a document.
- **Company logos:** a small square (`--logo-size` 36px, `--radius-logo` 3px) taking turns between five colors with a bold letter: white on blue, black on coral, lilac, light pink and yellow (see Colors). Each company always gets the same color (a simple hash of its name).
- **Upcoming interview:** no picture. The type and day as a stage tag ("● ראיון היום"), then the date large ("24 בדצמבר") and the time from–to ("10:00–10:45"), then the company with the role under it, a short list of facts (עם: the interviewer, איפה: the address or Zoom, הגשה: "לפני 28 ימים") and "איך להתכונן". Aligned to the start of the line.
- **Newspaper layout on home (desktop):** not every part is the same size. At the top, the upcoming interview is the lead: wide, with its date at `--font-size-lead` (64px), and next to it the two big numbers in one narrow column. Under them the table and "עדכונים אחרונים" on the wide side, and "כדאי לבדוק" and "השבוע" small on the narrow side. Big headings, small grey labels and big numbers are mixed on purpose. 1024–1279px: the interview takes the full width with the two numbers side by side under it, and the narrow column sits above the table as two columns.
- **Headings:** big headings in Frank Ruhl Libre (a Hebrew serif); the rest of the text stays in Rubik. The home heading is black and large (`--font-size-title`, 34px on desktop), with no highlight behind "ראיון היום". Above it, instead of a greeting, today's date in the secondary color ("יום חמישי, 24 בדצמבר").
- **Fewer separators (•):** a company and its role are not joined with a dot: the company on one line and the role in the secondary color on the line under it (the `.role-line` class), in "כדאי לבדוק", the upcoming interview, the archive, the cards on the phone, "מה ה-AI הבין" and the application picker.
- **Big numbers:** black, counting up from 0, each stat card on its own light color (yellow, light pink, lilac) with black text. Under each one: its label and a specific sentence ("1 בשלב ראיון, 1 עם הצעה", "Fiverr ואלביט מערכות לא ענו"; on the profile "X מתוך Y חברות חזרו אלייך", the companies' names, "מהיום שהגשת ועד שמישהו חזר אלייך").
- **Icons:** only where they help understand: navigation (back, the Footer), channels (mail, WhatsApp, phone), alerts and the reminder bells, check marks, and the call / write buttons of contacts. No icons in headings and none for decoration. Removed: the bell next to "כדאי לבדוק", the clipboard next to the prep list, the pencil next to the wizard tip, the icons on the 404 places, the small bells in the table, the sidebar link icons, the icon on "זיהוי ועדכון", the eye next to "מה ה-AI הבין" and the icons of its rows, the shield next to "שום דבר לא נשמר בלי האישור שלך", the feature icons on the landing and login pages, the arrow on "בואי נתחיל", the info icons in the upcoming interview, the arrows in "כדאי לבדוק", the edit icon on the profile and the arrows in the archive. The add-application steps show their number (1–4) instead of an icon.
- **Copy that sounds like a person:** short and specific, with the company's name and the real number of days ("Fiverr לא ענו כבר שבוע. אולי שווה לשלוח להם הודעה קצרה?"). No generic sentences and no exclamation marks.
- **Real-looking sample details:** an interview has a start and end time ("10:00–10:45", `timeRange` in utils/dates.js), the interviewer's name, a short address and the days since applying ("הגשת לפני 28 ימים"); waiting times are written in words ("שבוע", "יומיים", `daysText`).
- **Empty states:** one short personal sentence and one button, no illustration ("עוד אין כאן מועמדויות, אז נתחיל מהמשרה האחרונה ששלחת אליה קורות חיים." + "הוספת מועמדות"). The same for no search results, an empty "השבוע", an empty archive and an empty reminders list (there, only the sentence).
- **Keyboard shortcuts** (hooks/useShortcuts.js, inside the app): **N** opens "הוספת מועמדות" (/applications/new) and **U** opens "זיהוי ועדכון" (/update). They work by key position, so also with a Hebrew keyboard; not while typing in a field, not with Ctrl / Alt / Cmd, and not while a window is open. In the sidebar a small grey key (Kbd, `--kbd-size` 24px, thin frame, 16px letter) stands next to each of the two; on the blue button it is white. The links also carry `aria-keyshortcuts`.
- **Notifications (reminders):** the bell at the top has no colored circle; the number of reminders stands next to it as plain text in dark coral (`--color-warm-text`) (16px, the minimum). In the reminders list the bell icons sit on a coral circle, and so do the small bells next to applications on the phone.
- **Search field:** no background and no frame, only a thin line under it (`--color-field-line`), black while typing.
- **Stage tags:** a small colored pill with the stage name in black: הוגש yellow, שיחה lilac, ראיון coral, הצעה green (#5FD39B), נדחה very light lilac (#EEEAF5) with secondary-color text. The name is always written, so the color never carries the meaning alone.
- **Stage filter above the table:** plain text, the current one with a 2px black line under it that slides to a new choice (each at least 44px wide).
- **Table:** column headings in the secondary color at 14px (`--font-size-table-head`, the only text under 16px); the "עודכן" column is aligned to the end of the line with even-width digits. The rows are one list, newest update first, and so are the cards on the phone. The table stands right on the page: no background, a thin line (`--color-line`, #D6E2F5) between the rows only, and a slightly darker line (`--color-surface-line`) under the column headings, which have no background either. Under the mouse a row gets a very light lilac background (`--color-fill`, #F6F4FA). Under the mouse (or keyboard focus) a small "לפתיחה ←" appears on the left end of the row (`--table-open-width`).
- **Sidebar:** the links are text only, no icons. The current page is blue text with a blue line under it that slides to the new page, no background. Next to "הוספת מועמדות" and "זיהוי ועדכון" a small key: N and U.
- **Logo** (the Logo component): the word only, no symbol and no square. "ג׳ובטרק." in Frank Ruhl Libre 900 (`--font-weight-logo`), black (`--color-text`, #111111), 28px (`--logo-word-size`). The geresh is coral (`--color-warm`, #FF615C; it is the Hebrew geresh ׳, which sits better in the font than an apostrophe) and the word ends with a blue dot (`--color-accent`, #485CE6). On a narrow phone the size is the smaller of 28px and 8% of the screen width (`--logo-word-fluid`), so it shrinks a little and is never cut.
  - Where: the top of the sidebar, the top of the landing page (start side), and the top of the login / register / forgot-password form.
  - It is a link with aria-label "ג'ובטרק, לעמוד הראשי" (the colored parts are hidden from screen readers): on the landing and login pages to the landing page (/), inside the app to the home screen (/home). At least 44px high.
  - Contrast: black on white 18.9:1. The coral geresh is 2.95:1, which is allowed because it is part of a logo (WCAG has no contrast rule for logotypes), and the word reads without it.
  - **Browser tab icon** (public/favicon.svg, linked in index.html; the tab title is "ג'ובטרק"): a white square with small rounded corners, a bold black ג drawn as lines (not a font, so it stays sharp at 16px), a coral geresh and a small blue dot.
- **Buttons and small controls:** small rounded corners (`--radius-button`, 6px) on every button, "זיהוי ועדכון" too; inputs too. The "זיהוי ועדכון" button in the sidebar has no icon and is a little lower (`--button-height-accent`, 40px), but its tap area stays 44px. The round blue button in the phone's Footer stays round with its icon.
- **Landing page:** the same background, lines and fonts. The three features are a bold title and one line each, no icons. Blue only on the main button ("בואי נתחיל") and the "כניסה" link (and the ראיון dots in the preview).
- **From mess to order on the landing page** (MessDemo, for show only, role="img" with one sentence, everything inside aria-hidden): a young woman at a desk with an open laptop, the same woman as everywhere (Peep, see below): a coral shirt, a coral nerve cloud, blue sparkles. Around her and on the desk 4–5 used pieces, tilted at different angles, over each other, with uneven shadows, each with a small source label: an email with a coffee stain, a WhatsApp bubble held by tape, a crumpled yellow note with "!!" and a crossed-out word, a missed call with its number circled, a calendar reminder with a torn edge (all CSS and SVG). In the mess she holds her head, her head trembles, a nerve cloud above her, the screen is empty. Then the pieces fly into the screen and straighten on the way (the dirt fades away); a clean card appears on the screen, which lights up a very light blue-lilac, a soft shine passes over it once and its fields come in one by one; she calms down, leaning back with a cup of coffee and a sparkle (the poses fade softly into each other). After a calm hold everything goes back to the mess and the next round shows another company (Wix, Monday, אלביט). On the phone 3 smaller pieces, the woman small above the laptop. Reduced motion: only the calm moment with the card, still. Text inside the pieces may be 14px. All colors and times are the `--mess-*` variables.
- **The woman of the story** (Peep, components/Peep): the same young woman everywhere – the landing page, the login pages and inside the app – my own pen drawing (not a downloaded illustration). Always aria-hidden.
  - **Look:** hair pulled back into a ponytail with a few loose strands and a side fringe (no closed cap); a small head on wider shoulders and a short neck, a young woman, not a child; a simple shirt with a small collar. Hands are simple mitten shapes with finger lines, holding things from the sides or from below.
  - **Line:** black (#111111), slightly imperfect through an SVG filter; outlines 2px (`--peep-line`), details – fingers, strands, the collar, creases – 1.2px (`--peep-line-thin`). Every line has fill="none".
  - **Flat fills (on purpose):** the shirt coral, the folder and the notes yellow, the envelope and the cup light pink, the phone lilac, the WhatsApp bubble green; her face white. The lines stay black.
  - **Faces:** hope – brows a little raised and a soft smile; a little happier (warm); bright – brows up, smiling eyes; confused – one brow raised and a slightly crooked mouth; calm, oops, joy, upset.
  - **Landing:** upset, then calm. **Login pages** – full of hope, not happy yet: register – holding a yellow folder; login – calm with a cup of coffee; forgot password – scratching her head with a small smile. After a valid submit she lifts her head and her face brightens (`--peep-lift`), then the next page. Next to each form a headline in the same font as the sentence under it, bigger and bold.
  - **Confused only on errors:** she turns her head to the form, tilts it, and a small pen question mark appears only while a red error message is shown next to a field (no e-mail, a wrong e-mail, no password, a short password, no name). On entering a page, before any submit, she is always hopeful; when the last error is fixed she turns back to hope, softly. The other faces and the question mark are hidden by the opacity attribute too, so she never looks confused while the styles load.
  - **Register, an interactive folder:** she and her folder fill most of their side (`--auth-peep-width-lg`, 400px). Until a field is filled, its piece floats slowly around her, waiting: the name – a crumpled yellow note, the e-mail – a pink envelope, the password – a green WhatsApp bubble. When the field is filled (a valid e-mail, a password of 6 characters) the piece flies into the folder's mouth, the folder swallows it with a small squash and she smiles a little more. When all three are in, the folder closes neatly with a small blue check and she breathes out in relief.
  - Desktop: the form on one side, she (300px) and the headline on the other; phone: she is small above the form, next to the headline. Reduced motion: no motion at all, the right pose and face at once. All values are the `--peep-*` and `--auth-*` variables.
- **The woman inside the app** (the same Peep):
  - **Home – the figure is the story** (HomeScene): one scene with the heading and the upcoming interview. She stands big (300px tall from 1280px, 220px at 1024–1279px) in the space between the interview and the numbers; on the phone (180px) the scene sits above the table, with no sideways scroll. Her sentence is in a small speech bubble drawn in a 2px black line near her head (the only part screen readers hear); she and her laptop or phone are aria-hidden. By today, in this order: an interview today – standing at a laptop on a small table, tugging her shirt straight, the pink screen shows the company, the hour and the place ("Wix", "10:00", "הרצליה"; "היום זה היום. את מוכנה."); an application waits long for an answer – sitting with her phone, and a lilac phone next to her shows "Fiverr" and "שבוע בלי תשובה" ("Fiverr עוד לא ענו. אולי שווה להזכיר להם?"); nothing urgent – leaning back with coffee, the yellow laptop next to her says "הכל במקום" ("הכל במקום. אפשר לנשום."). When the scene stands next to it, the interview stands upright: its date above its facts. The stats, "כדאי לבדוק", the table and the calendar stay where they were. To see the three: /home, /home?day=waiting, /home?day=calm.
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
    - Top: the logo, the word "ג׳ובטרק." only (see New style → Logo); it links to the home screen.
    - Below: a blue "זיהוי ועדכון" button, text only.
    - Links, text only: המסלול שלי (with a small count of open applications), הוספת מועמדות, ארכיון. פרופיל sits alone at the bottom.
    - The current page's link is blue text with a line under it (see New style).
    - Under the links, after a thin line: a small month calendar (MiniCalendar). Header: the month and year with small arrows for the previous and next month. Then the weekday letters (א–ש) and the days, 7 columns, each day a 32px tap area (`--calendar-day-size`). Today has a blue circle with white text. A day with an interview or call has a small blue dot under the number (`--calendar-dot-size`) and is a button; other days are plain text.
    - Clicking a day with a dot opens a small white window next to the sidebar (`--calendar-popover-width`), level with the top of the calendar: the day ("היום · יום ד' 23.12"), an X, and one row per event: time, company and stage tag. A row opens the application. The window closes with X, Escape or a click outside it. No company list or extra cards in the sidebar.
  - The content fills the rest of the screen, up to 1200px wide.
  - Home ("המסלול שלי"): title on one side, search and notifications on the other. Below, two columns: a wide one with "כל המועמדויות", stage filter tags and a table (company, role, stage, updated), and a narrow one (360px) with the upcoming event card and a "השבוע" card listing this week's interviews and calls. Between 1024 and 1279px there is not enough room for two columns, so the two cards sit side by side above a full-width table.
  - Application page ("פרטי מועמדות"): from 1024px the path card sits above the details (the path is limited to 360px high). From 1280px two columns: the details on one side, the path card on the other, sticky while scrolling.
  - Archive ("ארכיון", /archive): rejected or closed applications as soft grey cards (grey logo, grey tag, never red), with the last update, "נדחתה" or "נסגרה" and the date. Rejected applications from the main data open their page; three extra archive-only samples (src/data/archive.js) are plain cards, so the home screen does not change.
  - Empty states: one sentence and one button, no illustration (see New style).
  - **No large empty areas.** Every page was checked at 1440 and 1024px; where a column ended early, it got useful content for that page, never decoration:
    - Home: "עדכונים אחרונים" (RecentUpdates, 4 rows) under the applications table.
    - Update page: "אין הודעה בהישג יד? נסי דוגמה" under the message card – three sample messages; a click fills the text box and picks the channel.
    - Add application: a butter tip card for each step under the form; next to the preview, "כבר במסלול שלך" lists the latest applications, and warns (butter) when the typed company is already there.
    - Profile: a full-width row with the avatar, name, email and "עריכת פרטים"; then the numbers (with three figures: % answered, reached an interview, average days to an answer) and settings on one side, "עדכונים אחרונים" and "התנתקות" on the other. 1024–1279px: one column.
    - Landing: the mess-to-order demo on one side (MessDemo, see New style), the title (52px), text and the actions on the other (the main button as wide as its text); the top is only as tall as the demo, so "איך זה עובד" shows at the bottom of the screen; below, "איך זה עובד" in three steps that come in on scroll (מדביקים, ג׳ובטרק מזהה, את מאשרת) and the closing line "אין יותר מה לזכור בראש." with the button.
    - Login / register / forgot password: the form on one side, "כל החיפוש. מקום אחד." with the three features on the other, on the paper behind a thin line.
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
- **Path card (glass, with color blobs):** a winding SVG path with four stations (הוגש, שיחה, ראיון, הצעה). A faint dashed road for the whole path, and a 4px ink line drawn up to the current station (after an update it fills from the old stage); the labels are plain text, only the current one is a dark pill. Stations are 44px circles with an icon: past = white with a raspberry icon, current = raspberry with a slow pulse and the label "את כאן", future = grey. Every reached station shows its date. Animations are turned off with reduced motion.
- **Stats:** three numbers – days since the last update, the current stage (big, raspberry) and the number of contacts.
- **Follow-up reminder:** a switch "תזכירי לי לברר אם אין עדכון" and three pill buttons (3 / 7 / 14 ימים; chosen = blush with raspberry text). A muted note explains when it will appear; when the time has passed the note turns into a butter box with a bell. Hidden for rejected applications.
- **Contacts:** a card per person: a peach circle with the first letter, name and role, and an edit button. Each phone and email gets its own line with a round 44px raspberry button – call (tel:) or write (mailto:). Phone numbers and emails are shown left to right. Editing opens an inline form (name, phone, email) with a dark border.
- **Tips for the stage (PrepCard):** fixed sample content per stage (src/data/prep.js, no AI): "איך להתכונן לראיון", "איך להתכונן לשיחה", "לפני שעונים להצעה", "מה עושים אחרי ההגשה", "מה לוקחים מזה הלאה". A glass card with a blush clipboard icon, "2 מתוך 5", a thin gradient progress bar and a checklist (rows of 44px, a square box that turns raspberry with a white check; done items are muted and struck through). The checks are a demo only. From 1280px the card sits under the path card, so that column has no empty space; on narrower screens it comes after the details.
- **History:** a timeline – a thin blush line with a round channel icon per update, the date · channel and stage tag on one line, and a green tag "הוצע ע״י AI · אושר על ידך" for updates that came from the AI.

### Home – a heading that talks to the user
- Above the heading, today's date in the secondary color ("יום חמישי, 24 בדצמבר").
- The heading (Frank Ruhl Libre) says the one thing that matters today, with real details: "היום ב-10:00 יש לך ראיון ב-Wix" when there is an interview today; otherwise "Fiverr לא ענו כבר שבוע" when one application waits; otherwise "2 מועמדויות מחכות לתשובה"; otherwise "המסלול שלי".

### Home – reminders (the bell)
- A round glass bell button with a raspberry badge (white number, 24px, white ring) showing how many reminders there are.
- A click opens a small glass list under the bell (340px, --notifications-width, never wider than the screen): heading "תזכורות", then one row per reminder: a round icon (blush calendar for interviews and calls in the coming week, butter bell for applications that wait for a check), the text ("ראיון ב-Wix היום ב-10:00", "אין עדכון מאלביט מערכות כבר 5 ימים") and a muted line. Each row opens its application.
- Closes with Escape (focus back on the bell), a click outside, or the bell again. The reminders are built from the sample data (src/utils/reminders.js).

### Home – parts in different sizes (desktop)
- See "Newspaper layout on home" in New style: the upcoming interview is the lead, the two big numbers ("מועמדויות פתוחות" with "1 בשלב ראיון, 1 עם הצעה", and "מחכות לתשובה" with the companies' names) stand next to it, and "כדאי לבדוק" and "השבוע" are small in the narrow column.

### Home – "כדאי לבדוק"
- Shown only when some application waited longer than its reminder: one sentence that names the company that waited longest ("Fiverr לא ענו כבר שבוע. אולי שווה לשלוח להם הודעה קצרה?"), and a row per application (logo, company with the role under it, "בלי תשובה שבוע"). Mobile: under the event card. Desktop: in the narrow column, between the event card and "השבוע".
- The upcoming-event card has a small raspberry link "איך להתכונן" that opens the application page at its tips card (#prep). The rest of the card still opens the application (its title link covers the card).
- In the table (and on mobile cards) those applications get a small bell in a butter circle next to the name.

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
- --kbd-size (24px), --table-open-width (88px), --font-size-lead (64px), and the motion variables (see Motion)
- --switch-width, --switch-height, --switch-knob

## Accessibility
- Text contrast at least 4.5:1 (3:1 for large text). The palette was checked in the browser on every page at 1440 and 375px (every visible text against its real background, the bell panel and the calendar pop-up too): no text under the minimum. Black text (#111111) 18.9:1 on white, secondary text 6.2:1 on white and 5.3:1 on #EEEAF5, blue text (#3A4BC9) 6.9:1, white on blue 5.3:1, dark coral text 5.6:1, black on coral 6.4:1, on lilac 8.4:1, on green 10.1:1, on light pink 13.8:1, on yellow 17.3:1 (see Colors).
- Touch targets at least 44×44px.
