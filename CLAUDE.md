# JobTrack (ג'ובטרק) – project rules

JobTrack is one place for all of a job seeker's applications. The user pastes a reply from email, WhatsApp or a phone call summary, the AI suggests which application and new stage it belongs to, and the user approves or fixes it.

## Stack
- Vite + React, React Router for navigation.
- Frontend only for now: static dummy data, no backend, no Supabase, no API calls.

## Design
- Always follow DESIGN.md in the project root.
- All colors, fonts, spacing and radius come from CSS variables in src/styles/globals.css. No hardcoded hex values or pixel sizes inside components.
- Hebrew UI, right-to-left: set dir="rtl" and lang="he" on the html element.
- Mobile first. Must look good at 375px width.
- Minimum text size 16px, touch targets at least 44px. Two approved exceptions: the table column headings are 14px, and the days of the calendar window (opened from "יומן" in the sidebar) have a 32px touch target (desktop only).
- Palette: lively and happy. A white background (#FFFFFF), white surfaces and sidebar, very light lilac lines (#EEEAF5), black text (#111111), secondary text #5B5F7A. Blue (#485CE6, white text on it) for "זיהוי ועדכון", main buttons, links, the current page and today; coral (#FF615C, black text on it, as text #C2312C) for the ראיון stage, the line under the logo and important moments. Light happy colors, always with black text: yellow #FFF98F, light pink #F9D2DD, lilac #A1A5FF (stat cards, stage tags, a marked word, notes, drawings). Stages: הוגש yellow, שיחה lilac, ראיון coral, הצעה green #5FD39B, נדחה #EEEAF5 with #5B5F7A text. Company squares take turns between blue (white letter), coral, lilac, pink and yellow (black letter). Drawings: black lines with flat fills. Details and contrast in DESIGN.md.
- Motion: one curve, cubic-bezier(0.2, 0.8, 0.2, 1) (--motion-ease), small changes 150–250ms, screen changes 300–450ms, all from the --motion-* variables; only transform and opacity move; everything off under prefers-reduced-motion. Spacing and text sizes only from the scales in globals.css (4, 8, 12, 16, 24, 32, 48 / 14–64). Details in DESIGN.md.
- Copy: short, specific and human (company names, real days), no generic sentences, no exclamation marks. Icons only where they help understand, never in headings or for decoration. Empty states: one sentence and one button.

## Keyboard shortcuts
Inside the app (hooks/useShortcuts.js), by key position so they work with a Hebrew keyboard too; not while typing in a field, not with Ctrl / Alt / Cmd, not while a window is open:
- N – הוספת מועמדות (/applications/new)
- U – זיהוי ועדכון (/update)
No key labels are shown on the buttons; the shortcuts just work.

## Folder structure
- src/styles/globals.css – CSS variables and base styles
- src/styles/new-style.css – the look of every page (paper, thin lines, no boxes, quiet motion): inside AppLayout and on the landing and login pages
- src/hooks/ – shared React hooks (useExitAnimation, useShortcuts, useViewTransitionLocation, useSlidingLine, useFlip, useCountUp, useReveal, useLift)
- src/components/<ComponentName>/ – one folder per component (ComponentName.jsx + ComponentName.css)
- src/pages/ – one file per page (HomePage.jsx, ApplicationPage.jsx, …)
- src/data/ – dummy data (applications.js)

## Shared components
- Navbar – top bar with back button and title
- Footer – bottom navigation: בית, זיהוי ועדכון (round blue button in the middle), פרופיל

## Routes
| URL | Page |
|---|---|
| / | LandingPage |
| /login | LoginPage |
| /register | RegisterPage |
| /forgot-password | ForgotPasswordPage |
| /home | HomePage |
| /applications/:id | ApplicationPage |
| /applications/new | AddApplicationPage |
| /update | UpdatePage |
| /archive | ArchivePage |
| /profile | ProfilePage |

## Stages
הוגש, שיחה, ראיון, הצעה, נדחה

## Way of working
- Build one component or one page at a time.
- After each working step, make a git commit with a short message.
- Submissions: before each submission, create a new annotated tag on the submitted commit (submission-2, submission-3, …) and push it. Never move, change or delete an existing tag (submission-1 = the version submitted for assignment 6, the same commit as the backup-main branch).
