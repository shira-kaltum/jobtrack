# JobTrack (ג'ובטרק) – Design System

Mobile-first app, Hebrew, right-to-left (dir="rtl").
Style: warm pastel background, a white sheet that rises from the bottom, a winding "path" for the application stages, one big number. Dark raspberry is used only for what matters right now.

## Colors

| Role | Hex | Usage |
|---|---|---|
| Primary | #C93D78 | Current stage on the path, the "זיהוי ועדכון" button, the + button |
| Secondary / Ink | #1B1820 | Main buttons, headings, path dots |
| Accent – Peach | #FFE0B8 | Top background areas, path screen background |
| Accent – Butter | #FFF6C9 | Path road, stats bar, follow-up reminders ("כדאי לבדוק") |
| Accent – Blush | #FFD3E2 | Cards and decorative shapes |
| Background | #FFFFFF | Screens and the bottom sheet |
| Background – Soft | #F6F1EE | Input fields, secondary surfaces |
| Text | #1B1820 | Main text |
| Text – Muted | #5B5560 | Secondary text |
| Border | #EEE6E2 | Thin card borders |
| Error | #A4231B | Error messages (error background #FDECEA) |
| Success | #1D6B47 | "הצעה" stage, save confirmation (background #D5F2E4) |

| Accent – Lavender | #E9DDFF | Background color blob (glass style) |
| App background | #FCF9F7 | Light base under the background blobs |

### Stage colors (StageTag)
| Stage | Background | Text |
|---|---|---|
| הוגש | #FFF6C9 | #7A5A12 |
| שיחה | #FFD3E2 | #8C2D55 |
| ראיון | #C93D78 | #FFFFFF |
| הצעה | #D5F2E4 | #1D6B47 |
| נדחה | #F6F1EE | #5B5560 |

## Typography
Two fonts from Google Fonts (loaded in index.html):
- **Secular One** – big headings only: page titles, the company name, big numbers (stats), the logo. One weight (400); --font-family-display, --font-weight-display.
- **Rubik** – everything else (body, labels, buttons, small headings).

| Role | Size | Weight |
|---|---|---|
| Display heading (Secular One) | 36px | 400 |
| Screen heading (Secular One) | 28px | 400 |
| Subheading | 18px | 500 |
| Body | 16px | 400 |
| Label / tag | 16px | 400 |
| Big number (Secular One) | 52px | 400 |

Minimum text size: 16px.

## Spacing
Base unit 8px: 8, 16, 24, 32 (mobile, and the landing / login / register / forgot-password pages at every width).

## Compact desktop (inside the app, from 1024px)
The app screens (everything inside AppLayout: home, application, add, update, profile, 404, and their windows) are compact on desktop. It is done only with variable values on .app-layout in globals.css – no component has its own sizes for it. The landing page and the login / register / forgot-password pages are not inside AppLayout and stay exactly as they were.

| Variable | Mobile / outside the app | App, from 1024px |
|---|---|---|
| Spacing (--space-half … --space-4) | 4, 8, 16, 24, 32 | 3, 6, 11, 16, 22 (about a third less) |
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
- Inside the app, the glass cards are replaced by the new style below. The landing page and the login / register / forgot-password pages keep the glass style.

## New style inside the app: no boxes, see-through surfaces, soft motion
Only the shape of the parts and the motion change. Content, layout, colors, fonts and what every page does stay the same. Everything lives in src/styles/new-style.css, scoped to `.app-layout`, so the landing and login pages are not touched. All values are variables in globals.css.
- **No boxes:** no white cards with rounded corners and shadows on any app page. The parts (the upcoming interview, the big numbers, "כדאי לבדוק", "השבוע", "עדכונים אחרונים", the application details and path, the prep list, contacts, the profile, the update page, the add-application wizard, the archive, the 404 places) stand right on the background: a heading, the content and a thin pink see-through line under it (`--line-soft`), with space between the parts. Small framed areas inside them lose their frame too. The "מחכות לבירור" number keeps its butter color as a marker line under the number.
- **See-through surfaces** (the applications table, the sidebar, windows and small pop-ups): see-through white with a blur (`--surface-bg`, `--surface-blur`), a thin white line on top (`--surface-line-top`) and a thin pink see-through line at the bottom (`--line-soft`). No rounded corners, no shadow. Windows and pop-ups (the update window, the bell list, the calendar day window) are more solid (`--surface-bg-popup`, 92% white), so their text is easy to read over anything. The sidebar's blur sits on a layer behind it (`::before`), so the calendar's day window can still open next to it.
- **Stage tags:** no colored pill. A small dot in the stage color (`--stage-dot-size`, `--stage-*-dot`) next to the stage name in dark text (נדחה: grey dot, muted text). A tag that sits on a picture (the event card, "את כאן") gets a see-through white backing.
- **Stage filter above the table:** plain text, the current one dark with a 2px raspberry line under it (`--underline-width`).
- **Sidebar:** the current page is dark pink (raspberry) text with a line under it, no background.
- **Buttons** keep their pill shape. Round controls (back, bell, search, week days) keep their shape, without a shadow. The Footer on the phone stays exactly as it was.
- **Background:** the same light base and two blobs (peach and blush), now two layers that drift very slowly back and forth (`--blob-drift`, `--blob-duration` 48s).
- **Motion** (short, 0.2–0.7s; off under prefers-reduced-motion):
  - A new page fades in (`--motion-page`, 350ms), and its parts appear one after another: each rises a little and fades in (`--motion-enter` 550ms, `--enter-distance`, `--motion-stagger` 70ms between neighbors).
  - Table rows and sidebar links: under the mouse they slide a little to the right (`--hover-shift`, toward the start of the line in RTL, so no scrollbar appears) and get a see-through white background (`--hover-bg`). Buttons rise a little (`--hover-lift`). `--motion-hover`, 200ms.
  - Today in the calendar pulses softly: a ring that grows and fades (`--pulse-ring`, `--pulse-color`, every 2.4s).
  - Windows and pop-ups open and close with a short slide or fade (`--motion-popup`, 250ms, `--popup-shift`). Closing uses hooks/useExitAnimation.js: when React removes a pop-up, a still copy stays for a moment with the class `is-leaving`, plays the closing animation and is removed (hidden from screen readers, cannot be clicked).
  - The two slow loops (the background blobs and today's pulse) are longer on purpose, so they stay calm.
  - Animations use `backwards` fill, so nothing stays behind when they end (otherwise a window's blur could not reach the page, and windows inside a page could not cover the sidebar).
## Layout
- **Mobile (up to 1023px):** one column (max 640px), Navbar on top, Footer at the bottom.
- **Desktop (from 1024px):**
  - No Footer. Instead, a simple, clean sidebar on the right (Sidebar), the same on every page:
    - Fixed: 260px wide (`--sidebar-width`), full screen height, never moves when scrolling. The page always reserves the scrollbar space (`scrollbar-gutter: stable`), so the sidebar sits in exactly the same spot on short and long pages, and the content always starts the same distance from it.
    - Top: a dark pink circle with "ג" and next to it "ג'ובטרק" in the display font (Secular One).
    - Below: a pink "זיהוי ועדכון" button.
    - Links: המסלול שלי (with a small count pill of open applications), הוספת מועמדות, ארכיון. פרופיל sits alone at the bottom.
    - The current page's link is dark pink text with a line under it (see New style).
    - Under the links, after a thin line: a small month calendar (MiniCalendar). Header: the month and year with small arrows for the previous and next month. Then the weekday letters (א–ש) and the days, 7 columns, each day a 32px tap area (`--calendar-day-size`). Today has a dark pink (primary) circle with white text. A day with an interview or call has a small dot under the number (`--calendar-dot-size`) and is a button; other days are plain text.
    - Clicking a day with a dot opens a small white window next to the sidebar (`--calendar-popover-width`), level with the top of the calendar: the day ("היום · יום ד' 23.12"), an X, and one row per event: time, company and stage tag. A row opens the application. The window closes with X, Escape or a click outside it. No company list or extra cards in the sidebar.
  - The content fills the rest of the screen, up to 1200px wide.
  - Home ("המסלול שלי"): title on one side, search and notifications on the other. Below, two columns: a wide one with "כל המועמדויות", stage filter tags and a table (company, role, stage, updated), and a narrow one (360px) with the upcoming event card and a "השבוע" card listing this week's interviews and calls. Between 1024 and 1279px there is not enough room for two columns, so the two cards sit side by side above a full-width table.
  - Application page ("פרטי מועמדות"): from 1024px the path card sits above the details (the path is limited to 360px high). From 1280px two columns: the details on one side, the path card on the other, sticky while scrolling.
  - Archive ("ארכיון", /archive): rejected or closed applications as soft grey cards (grey logo, grey tag, never red), with the last update, "נדחתה" or "נסגרה" and the date. Rejected applications from the main data open their page; three extra archive-only samples (src/data/archive.js) are plain cards, so the home screen does not change.
  - Empty states: illustration and text side by side, at a reasonable size (illustration up to 420px).
  - **No large empty areas.** Every page was checked at 1440 and 1024px; where a column ended early, it got useful content for that page, never decoration:
    - Home: "עדכונים אחרונים" (RecentUpdates, 4 rows) under the applications table.
    - Update page: "אין הודעה בהישג יד? נסי דוגמה" under the message card – three sample messages; a click fills the text box and picks the channel.
    - Add application: a butter tip card for each step under the form; next to the preview, "כבר במסלול שלך" lists the latest applications, and warns (butter) when the typed company is already there.
    - Profile: a full-width row with the avatar, name, email and "עריכת פרטים"; then the numbers (with three figures: % answered, reached an interview, average days to an answer) and settings on one side, "עדכונים אחרונים" and "התנתקות" on the other. 1024–1279px: one column.
    - Landing: the art on one side (full height, rounded), the title (52px), text, three features (FeatureList) and the actions on the other.
    - Login / register / forgot password: the card on one side, a peach panel "כל החיפוש. מקום אחד." with the three features on the other.
    - Empty home: "איך זה עובד" – three numbered glass cards in a row under the empty state.
    - 404 (NotFoundPage): a big raspberry "404", a short message, three link cards (המסלול שלי, זיהוי ועדכון, הוספת מועמדות) and "עדכונים אחרונים".

## Components
- **Buttons:** height 52px (44px inside the app on desktop), fully rounded. Primary: #1B1820 with white text. Accent ("זיהוי ועדכון"): #C93D78 with white text. Secondary: white with 1.5px #1B1820 border.
- **Icon buttons:** round, 44×44px.
- **Cards:** inside the app there are no card boxes (see New style); on the landing and login pages, glass cards (see Glass style), radius 22–26px. The upcoming-event card has a colored pastel area on top with a stage tag.
- **Inputs:** background #F6F1EE, height 52px, radius 16px, label above (16px, muted), error message in #A4231B below.
- **Navigation:** top bar (Navbar) with a round back button and a title; bottom bar (Footer, glass) with "בית" and "פרופיל" and a round raspberry button in the middle for "זיהוי ועדכון". On desktop the Footer is replaced by the sidebar (see Layout).

- **Switch:** a pill (.switch-row + .switch in globals.css): grey when off, raspberry when on, the knob moves from right to left. The whole row is the button (role="switch", at least 44px high). Used on the profile page and for the follow-up reminder.
- **Gradient progress:** progress lines go from peach to raspberry (--gradient-progress, right to left).

### Add application – step path
- A 12px grey bar with the gradient fill up to the current step, and four 44px round stations with an icon each (building, briefcase, flag, phone).
- Done: white with a gradient ring. Current: raspberry with a white icon and a soft blush halo. Future: grey.
- The current step's label is bold raspberry.

### "מה ה-AI הבין" (update suggestion)
- Heading with an eye icon. Below, a list of rows: a 36px round icon, a short label (64px column) and the value: מועמדות (with an "החלפה" link to pick another application), שלב (with the stage track), and מועד / מקום / ערוץ only when found.
- This is a confirm window that always opens after "זיהוי ועדכון" (on the update page and in "עדכון ל-…"), even when the AI is sure. Nothing is saved automatically.
- Then the quoted message, a clear question in 18px ("לעדכן את **<company>** לשלב **<stage>**?", names in bold) and the buttons: "כן, לעדכן" (dark, full width – the only one that saves), and under it "תיקון" (opens the stage choice and "החלפה" of the application) and "ביטול" (closes without saving) side by side.
- When the company or the stage is not clear, a red alert replaces the heading and the manual choice is open; "כן, לעדכן" stays disabled until a stage is chosen.
- After "כן, לעדכן" the window closes and the application's page shows a toast.
- **Toast ("עודכן"):** a dark pill with a green check, bottom center (above the Footer on mobile), hides by itself after about 2.6 seconds.

### Application page
- **Path card (glass, with color blobs):** a winding SVG path with four stations (הוגש, שיחה, ראיון, הצעה). A faint dashed road for the whole path, and a 4px gradient line drawn (1.2s) up to the current station. Stations are 44px circles with an icon: past = white with a raspberry icon, current = raspberry with a slow pulse and the label "את כאן", future = grey. Every reached station shows its date. Animations are turned off with reduced motion.
- **Stats:** three numbers – days since the last update, the current stage (big, raspberry) and the number of contacts.
- **Follow-up reminder:** a switch "תזכירי לי לברר אם אין עדכון" and three pill buttons (3 / 7 / 14 ימים; chosen = blush with raspberry text). A muted note explains when it will appear; when the time has passed the note turns into a butter box with a bell. Hidden for rejected applications.
- **Contacts:** a card per person: a peach circle with the first letter, name and role, and an edit button. Each phone and email gets its own line with a round 44px raspberry button – call (tel:) or write (mailto:). Phone numbers and emails are shown left to right. Editing opens an inline form (name, phone, email) with a dark border.
- **Tips for the stage (PrepCard):** fixed sample content per stage (src/data/prep.js, no AI): "איך להתכונן לראיון", "איך להתכונן לשיחה", "לפני שעונים להצעה", "מה עושים אחרי ההגשה", "מה לוקחים מזה הלאה". A glass card with a blush clipboard icon, "2 מתוך 5", a thin gradient progress bar and a checklist (rows of 44px, a square box that turns raspberry with a white check; done items are muted and struck through). The checks are a demo only. From 1280px the card sits under the path card, so that column has no empty space; on narrower screens it comes after the details.
- **History:** a timeline – a thin blush line with a round channel icon per update, the date · channel and stage tag on one line, and a green tag "הוצע ע״י AI · אושר על ידך" for updates that came from the AI.

### Home – a heading that talks to the user
- Above the heading, a muted greeting by the hour: "בוקר טוב" (5:00–11:59), "צהריים טובים" (12:00–16:59), "ערב טוב" (otherwise), and the user's name.
- The heading (Secular One): "יש לך ראיון היום" when there is an interview today, with a light blush highlight (--radius-small) behind "ראיון היום"; otherwise "2 מועמדויות מחכות לבירור" when applications wait for a check; otherwise "המסלול שלי".

### Home – reminders (the bell)
- A round glass bell button with a raspberry badge (white number, 24px, white ring) showing how many reminders there are.
- A click opens a small glass list under the bell (340px, --notifications-width, never wider than the screen): heading "תזכורות", then one row per reminder: a round icon (blush calendar for interviews and calls in the coming week, butter bell for applications that wait for a check), the text ("ראיון ב-Wix היום ב-10:00", "אין עדכון מאלביט מערכות כבר 5 ימים") and a muted line. Each row opens its application.
- Closes with Escape (focus back on the bell), a click outside, or the bell again. The reminders are built from the sample data (src/utils/reminders.js).

### Home – cards in different sizes (desktop)
- The side column mixes sizes: the big upcoming-event card, then two small stat cards side by side, each with one big number (Secular One, 52px) and a muted label: "מועמדויות פתוחות" (all but נדחה) and "מחכות לבירור" (butter background when above 0). Then "כדאי לבדוק" and "השבוע".
- 1024–1279px: the event card on one side, as tall as the stat cards and "השבוע" next to it (its colored area grows); "כדאי לבדוק" below, full width.

### Home – "כדאי לבדוק"
- A glass card shown only when some application waited longer than its reminder: a bell in a butter circle, a short line of text, and a row per application (logo, company · role, "X ימים בלי עדכון", arrow). Mobile: under the event card. Desktop: in the narrow column, between the event card and "השבוע".
- The upcoming-event card has a small raspberry link "איך להתכונן" that opens the application page at its tips card (#prep). The rest of the card still opens the application (its title link covers the card).
- In the table (and on mobile cards) those applications get a small bell in a butter circle next to the name.

### Component states
- Default: the component's color
- Hover: slightly darker shade
- Disabled: light grey background, grey text
- Focus: 2px #C93D78 outline
- Error: red border and a text message under the field

## Tokens added for these components (globals.css)
- --gradient-progress, --progress-bar (12px), --progress-halo (6px)
- --ai-icon-size (36px), --ai-label-width (64px)
- --path-line-width (4px), --path-draw-duration (1200ms), --pulse-duration (2400ms), --path-max-height (360px)
- --switch-width, --switch-height, --switch-knob

## Accessibility
- Text contrast at least 4.5:1 (dark text on pastel, white text on dark or raspberry). On the see-through surfaces the text stays dark on near-white (the surfaces are 55–92% white over a light background); raspberry text (the current sidebar link) is about 4.9:1.
- Touch targets at least 44×44px.
