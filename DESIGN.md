# JobTrack (ג'ובטרק) – Design System

Mobile-first app, Hebrew, right-to-left (dir="rtl").
Style: a very light blue background, dark-blue text, thin light-blue lines, no boxes. Blue is used only for what matters right now; mustard only for reminders.

## Colors
All colors are variables in src/styles/globals.css. There is no pink anywhere. Contrast is WCAG: 4.5:1 for text, 3:1 for large text (24px, or bold from 18.66px) and for lines that must be seen.

| Role | Variable | Hex | Usage | Contrast |
|---|---|---|---|---|
| Background | `--color-paper` | #F3F7FD | Every page | – |
| Surfaces | `--color-surface` | #E5EEFB | The sidebar, the table, windows and pop-ups, the login form, the landing preview panel | – |
| Surface line | `--color-surface-line` | #CCDCF5 | The thin line around the surfaces | – |
| Lines | `--color-line` | #D6E2F5 | Thin lines between parts | – |
| Fill | `--color-fill` | #EBF1FC | Small shapes and rows under the mouse (between the background and the surfaces, so it shows on both) | secondary text on it 4.7:1 |
| Text | `--color-ink`, `--color-text` | #14233D | Main text, headings, dark buttons | 14.6:1 on the background, 13.4:1 on the surfaces |
| Secondary text | `--color-text-muted` | #5A6C8A | Secondary text, table headings | 4.95:1 / 4.55:1 |
| Blue (main) | `--color-primary`, `--color-accent` | #2F6FE4 | The logo "ג", "זיהוי ועדכון", the main buttons (landing and login pages), today and the event-day dots in the calendar, the ראיון dot | white on it 4.65:1 |
| Dark blue | `--color-primary-hover`, `--color-accent-text` | #2560CF | Hover on blue buttons, and blue text: links and the current page in the sidebar (#2F6FE4 is only 4.0–4.3:1 as text) | 4.9:1 on the surfaces, 5.4:1 on the background |
| Light blue | `--color-primary-light` | #8DB4F2 | The שיחה dot | – |
| Mustard | `--color-warm` | #E0A21B | Reminders: the circle behind the reminder bells, with dark-blue drawing | dark blue on it 7:1 |
| Dark mustard | `--color-warm-text` | #8A6400 | Mustard text: the "מחכות לבירור" number and the reminder count next to the bell (#E0A21B is only 2:1 as text) | 5:1 on the background |
| Green | `--color-green` | #2E9E6B | The הצעה dot | – |
| Grey-blue | `--color-grey-light` | #9AA9C2 | The הוגש dot and the נדחה ring | – |
| Field frame | `--color-field-line` | #74859F | The frame of the login fields, the line under the search field | 3.2:1 on the surfaces |
| Error | `--color-error` | #A4231B | Error messages, on a light-blue background | 6.3:1 |

The older pastel variables (peach, butter, blush, lavender, soft background) are now light blue (#E5EEFB), so no old color is left; inside the app they point to `--color-fill`.

### Stage dots (StageTag)
| Stage | Dot |
|---|---|
| הוגש | #9AA9C2 (grey-blue) |
| שיחה | #8DB4F2 (light blue) |
| ראיון | #2F6FE4 (blue) |
| הצעה | #2E9E6B (green) |
| נדחה | an empty grey ring (#9AA9C2) and secondary-color text |

The stage name is always written next to the dot in dark text, so the dot never carries the meaning alone (the light dots are under 3:1 against the background, and do not need to be).

### Company logos
Six fixed colors (`--logo-*`); each company always gets the same one (a simple hash of its name). The letter is bold 19px (`--font-size-logo-letter`), which counts as large text (3:1).

| Color | Hex | Letter | Contrast |
|---|---|---|---|
| Blue | #2F6FE4 | white | 4.65:1 |
| Orange | #F2994A | dark blue #14233D | 7.05:1 |
| Green | #2E9E6B | white | 3.38:1 |
| Dark blue | #14233D | white | 15.7:1 |
| Indigo | #6B7FD7 | white | 3.72:1 |
| Mustard | #E0A21B | dark blue #14233D | 6.99:1 |
## Typography
Two fonts from Google Fonts (loaded in index.html):
- **Frank Ruhl Libre** – a Hebrew serif, for big headings only: page titles, the company name, big numbers (stats), the logo name. One weight (700); --font-family-display, --font-weight-display.
- **Rubik** – everything else (body, labels, buttons, small headings).

| Role | Size | Weight |
|---|---|---|
| Display heading (Frank Ruhl Libre) | 36px | 700 |
| Screen heading (Frank Ruhl Libre) | 28px | 700 |
| Subheading | 18px | 500 |
| Body | 16px | 400 |
| Label / tag | 16px | 400 |
| Big number (Frank Ruhl Libre) | 52px | 700 |

Minimum text size: 16px. Two approved exceptions: the table column headings are 14px, and the days of the sidebar calendar have a 32px tap area (desktop only).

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
- No longer used: the new style below replaces it everywhere, inside the app and on the landing and login pages. The classes and variables stay in globals.css, but new-style.css points them to the flat surface.

## New style: light blue, no boxes, quiet motion
Content, layout and what every page does stay the same. The look lives in src/styles/new-style.css, on every page: inside the app (`.app-layout`) and on the landing and login / register / forgot-password pages. All values are variables in globals.css.

- **Background:** one very light blue (`--color-paper`, #F3F7FD) on every page. No color blobs and no gradients.
- **Color:** dark-blue text (#14233D), secondary text (#5A6C8A), light-blue lines and surfaces (see Colors). Blue (`--color-accent`, #2F6FE4) only for: the logo "ג", the "זיהוי ועדכון" button (sidebar, update page, update window, the round button in the phone's Footer), the main buttons and the links on the landing and login pages, the current page in the sidebar, today and the event-day dots in the calendar, and the ראיון stage. Mustard (`--color-warm`) only for reminders and "מחכות לבירור". Inside the app the old main-color and pastel variables point to dark blue and the light fill (`--color-primary` → `--color-ink`, blush / peach / butter / lavender → `--color-fill`), so every other place that used them is dark blue or light blue.
  - Blue text (links, the current page) uses `--color-accent-text` (#2560CF, 4.9:1 on the surfaces); white on blue is 4.65:1.
- **Lines:** thin light-blue lines (`--color-line`, #D6E2F5) between parts; around the surfaces `--color-surface-line` (#CCDCF5).
- **No boxes:** no cards with rounded corners or shadows. The parts (the upcoming interview, the big numbers, "כדאי לבדוק", "השבוע", "עדכונים אחרונים", the application details and path, the prep list, contacts, the profile, the update page, the add-application wizard, the archive, the 404 places) stand on the background: a heading, the content and a thin line under it.
- **Surfaces** (the applications table, the sidebar, windows and pop-ups): one flat color a little darker than the background (`--color-surface`, #E5EEFB), a thin line around (#CCDCF5), no blur, no corners, no shadow. The table is open on its sides, like a table in a document.
- **Company logos:** a small square (`--logo-size` 36px, `--radius-logo` 3px) in one of six fixed colors with a bold 19px letter: white, or dark blue on orange and mustard (see Colors). Each company always gets the same color (a simple hash of its name).
- **Upcoming interview:** no picture. The type and day as a stage tag ("● ראיון היום"), then the date large ("23 בדצמבר", `--font-size-big-number`) and the time ("10:00", `--font-size-heading`), then the company and role, the details and "איך להתכונן". Aligned to the start of the line.
- **Headings:** big headings in Frank Ruhl Libre (a Hebrew serif); the rest of the text stays in Rubik. The home heading is dark blue and large (`--font-size-title`, 34px on desktop), with no highlight behind "ראיון היום". Above it, instead of a greeting, today's date in the secondary color ("יום חמישי, 24 בדצמבר").
- **Fewer separators (•):** a company and its role are not joined with a dot: the company on one line and the role in the secondary color on the line under it (the `.role-line` class), in "כדאי לבדוק", the upcoming interview, the archive, the cards on the phone, "מה ה-AI הבין" and the application picker.
- **Big numbers:** dark blue, no colored line; the "מחכות לבירור" number in dark mustard (`--color-warm-text`). Under each one: its label and a short sentence that explains it ("כל מה שעוד לא נסגר", "בלי עדכון זמן רב"; on the profile "מכל המועמדויות ששלחת", "ראיון או הצעת עבודה", "מההגשה ועד התשובה הראשונה").
- **Icons:** fewer. Only where they help (navigation, channels, place / source / job type, links, actions). Removed decorative ones: the bell next to "כדאי לבדוק", the clipboard next to the prep list, the pencil next to the wizard tip, the icons on the 404 places, the small bells next to company names in the table, the icons next to the sidebar links, and the icon on the "זיהוי ועדכון" button.
- **Notifications (reminders):** the bell at the top has no colored circle; the number of reminders stands next to it as plain text in dark mustard (16px, the minimum). In the reminders list the bell icons sit on a mustard circle, and so do the small bells next to applications on the phone.
- **Search field:** no background and no frame, only a thin line under it (`--color-field-line`), dark blue while typing.
- **Stage tags:** a small dot next to the stage name in dark text: הוגש grey-blue, שיחה light blue, ראיון blue, הצעה green, נדחה an empty grey ring with secondary-color text.
- **Stage filter above the table:** plain text, the current one with a 2px dark-blue line under it (each at least 44px wide).
- **Table:** column headings in the secondary color at 14px (`--font-size-table-head`, the only text under 16px); the "עודכן" column is aligned to the end of the line with even-width digits.
- **Sidebar:** the links are text only, no icons. The current page is blue text with a blue line under it, no background.
- **Logo** (the Logo component, in the sidebar and on the login pages): a blue square (`--color-accent`, the same blue as "זיהוי ועדכון", `--radius-logo`) with a white "ג", and next to it "ג'ובטרק" in Frank Ruhl Libre. The landing page has no logo, as before.
- **Buttons and small controls:** small rounded corners (`--radius-button`, 6px) on every button, "זיהוי ועדכון" too; inputs too. The "זיהוי ועדכון" button in the sidebar has no icon and is a little lower (`--button-height-accent`, 40px), but its tap area stays 44px. The round blue button in the phone's Footer stays round with its icon.
- **Landing page:** the same background, lines and fonts. The feature icons sit in small light squares. Blue only on the main button ("בואי נתחיל") and the "כניסה" link (and the ראיון dots in the preview).
- **Live preview on the landing page** (LandingDemo, for show only: sample data, no clicks, no real AI): one flat panel (`--color-surface`, thin line, 6px corners) with a small home screen in the new style: "כל המועמדויות" with four rows (company square, company and role, stage dot) and the upcoming-interview card with the date large. The cards lie in layers, a little over each other, each paper with a thin line and a very soft shadow (`--shadow-layer`): the screen at the back, the interview card over its bottom corner, the message and the AI's suggestion in front over its top corner.
  - The story, one loop of about 9 seconds (`--demo-loop`): a WhatsApp message slides in ("היי שירה, נשמח לזמן אותך לראיון ביום שני ב-10:00"); under it the AI's suggestion ("Wix · מעבר לשלב ראיון", black); a check mark ✓ as if the user approved; the Wix row gets a light background, its dot turns blue and its stage changes to "ראיון"; the interview card changes to the new date. After a short pause everything goes back to the start, and the next loop tells the same story with Monday (Wednesday at 14:00).
  - Soft and staggered: only sliding (`--demo-slide`, 8px) and fading. An old text always leaves before the new one comes in, so two texts never show on top of each other.
  - Under prefers-reduced-motion nothing moves: the end of the Wix story is shown, still.
  - The panel is `role="img"` with an aria-label that tells the story, so screen readers get it in one sentence.
  - Phone: the panel is under the title and text, smaller (three rows, without the role), and the story plays there too. Desktop: it is on the other side of the text, centered in height, up to `--demo-width` (460px) wide.
- **Login / register / forgot password:** the form is on one flat surface a little darker than the background (`--color-surface`), a thin line around it (#CCDCF5), 6px corners, no shadow. The fields have no background and a thin grey-blue frame (`--color-field-line`, #74859F, 3.2:1), dark blue while typing. On desktop the features stand on the background, split from the form by a thin line. Blue only on the main button and the links (`--color-accent-text`).
- **Motion** (short and quiet; off under prefers-reduced-motion):
  - A new page fades in (`--motion-page`, 200ms), the landing and login pages too; its parts appear one after another, rising 4px (`--motion-enter` 300ms, `--enter-distance`, `--motion-stagger` 40ms).
  - Table rows and sidebar links slide 2px to the right under the mouse (`--hover-shift`; to the right, the start of the line in RTL, so no scrollbar appears) and get a light background (`--color-fill`). Buttons rise 1px (`--hover-lift`). `--motion-hover`, 150ms.
  - Windows and pop-ups open and close with a short slide or fade (`--motion-popup`, 160ms, `--popup-shift` 4px). Closing uses hooks/useExitAnimation.js: when React removes a pop-up, a still copy stays for a moment with the class `is-leaving`, plays the closing animation and is removed (hidden from screen readers, cannot be clicked).
  - No pulse on today in the calendar, and no moving background.
  - Animations use `backwards` fill, so nothing stays behind when they end (otherwise windows inside a page could not cover the sidebar).
## Layout
- **Mobile (up to 1023px):** one column (max 640px), Navbar on top, Footer at the bottom.
- **Desktop (from 1024px):**
  - No Footer. Instead, a simple, clean sidebar on the right (Sidebar), the same on every page:
    - Fixed: 260px wide (`--sidebar-width`), full screen height, never moves when scrolling. The page always reserves the scrollbar space (`scrollbar-gutter: stable`), so the sidebar sits in exactly the same spot on short and long pages, and the content always starts the same distance from it.
    - Top: the logo: a blue square with "ג" and next to it "ג'ובטרק" in the display font (Frank Ruhl Libre).
    - Below: a blue "זיהוי ועדכון" button, text only.
    - Links, text only: המסלול שלי (with a small count of open applications), הוספת מועמדות, ארכיון. פרופיל sits alone at the bottom.
    - The current page's link is blue text with a line under it (see New style).
    - Under the links, after a thin line: a small month calendar (MiniCalendar). Header: the month and year with small arrows for the previous and next month. Then the weekday letters (א–ש) and the days, 7 columns, each day a 32px tap area (`--calendar-day-size`). Today has a blue circle with white text. A day with an interview or call has a small blue dot under the number (`--calendar-dot-size`) and is a button; other days are plain text.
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
    - Landing: the live preview of the app on one side (LandingDemo, see New style), the title (52px), text, three features (FeatureList) and the actions on the other.
    - Login / register / forgot password: the form on one side, "כל החיפוש. מקום אחד." with the three features on the other, on the paper behind a thin line.
    - Empty home: "איך זה עובד" – three numbered glass cards in a row under the empty state.
    - 404 (NotFoundPage): a big dark-blue "404", a short message, three link cards (המסלול שלי, זיהוי ועדכון, הוספת מועמדות) and "עדכונים אחרונים".

## Components
The descriptions below come from the original design. Their color words (raspberry, peach, blush, butter, white) name the old variables; with the new style those variables are dark blue (`--color-primary` inside the app), blue (`--color-accent`) or light blue (the pastels → `--color-fill`). The current colors are in Colors and New style.

- **Buttons:** height 52px (44px inside the app on desktop), fully rounded. Primary: #1B1820 with white text. Accent ("זיהוי ועדכון"): #C93D78 with white text. Secondary: white with 1.5px #1B1820 border.
- **Icon buttons:** round, 44×44px.
- **Cards:** inside the app there are no card boxes (see New style); on the login pages, the form is one flat surface with a thin line and 6px corners (see New style). The upcoming-event card has a colored pastel area on top with a stage tag.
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
- The heading (Frank Ruhl Libre): "יש לך ראיון היום" when there is an interview today, with a light blush highlight (--radius-small) behind "ראיון היום"; otherwise "2 מועמדויות מחכות לבירור" when applications wait for a check; otherwise "המסלול שלי".

### Home – reminders (the bell)
- A round glass bell button with a raspberry badge (white number, 24px, white ring) showing how many reminders there are.
- A click opens a small glass list under the bell (340px, --notifications-width, never wider than the screen): heading "תזכורות", then one row per reminder: a round icon (blush calendar for interviews and calls in the coming week, butter bell for applications that wait for a check), the text ("ראיון ב-Wix היום ב-10:00", "אין עדכון מאלביט מערכות כבר 5 ימים") and a muted line. Each row opens its application.
- Closes with Escape (focus back on the bell), a click outside, or the bell again. The reminders are built from the sample data (src/utils/reminders.js).

### Home – cards in different sizes (desktop)
- The side column mixes sizes: the big upcoming-event card, then two small stat cards side by side, each with one big number (Frank Ruhl Libre, 52px) and a muted label: "מועמדויות פתוחות" (all but נדחה) and "מחכות לבירור" (butter background when above 0). Then "כדאי לבדוק" and "השבוע".
- 1024–1279px: the event card on one side, as tall as the stat cards and "השבוע" next to it (its colored area grows); "כדאי לבדוק" below, full width.

### Home – "כדאי לבדוק"
- A glass card shown only when some application waited longer than its reminder: a bell in a butter circle, a short line of text, and a row per application (logo, company · role, "X ימים בלי עדכון", arrow). Mobile: under the event card. Desktop: in the narrow column, between the event card and "השבוע".
- The upcoming-event card has a small raspberry link "איך להתכונן" that opens the application page at its tips card (#prep). The rest of the card still opens the application (its title link covers the card).
- In the table (and on mobile cards) those applications get a small bell in a butter circle next to the name.

### Component states
- Default: the component's color
- Hover: slightly darker shade
- Disabled: light grey background, grey text
- Focus: 2px dark-blue (#14233D) outline
- Error: red border and a text message under the field

## Tokens added for these components (globals.css)
- --gradient-progress, --progress-bar (12px), --progress-halo (6px)
- --ai-icon-size (36px), --ai-label-width (64px)
- --path-line-width (4px), --path-draw-duration (1200ms), --pulse-duration (2400ms), --path-max-height (360px)
- --switch-width, --switch-height, --switch-knob

## Accessibility
- Text contrast at least 4.5:1 (3:1 for large text). The palette was checked in the browser on every page at 1440 and 375px (every visible text against its real background): no text under the minimum. Dark-blue text 14.6:1 on the background and 13.4:1 on the surfaces, secondary text 4.95:1 / 4.55:1, blue text (#2560CF) 4.9:1 or more, white on blue 4.65:1, dark mustard text 5:1, logo letters 3.38:1 or more at bold 19px (see Colors).
- Touch targets at least 44×44px.
