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
- Minimum text size 16px, touch targets at least 44px. Two approved exceptions: the table column headings are 14px, and the days of the sidebar calendar have a 32px touch target (desktop only).

## Folder structure
- src/styles/globals.css – CSS variables and base styles
- src/styles/new-style.css – the look of every page (paper, thin lines, no boxes, quiet motion): inside AppLayout and on the landing and login pages
- src/hooks/ – shared React hooks (useExitAnimation.js)
- src/components/<ComponentName>/ – one folder per component (ComponentName.jsx + ComponentName.css)
- src/pages/ – one file per page (HomePage.jsx, ApplicationPage.jsx, …)
- src/data/ – dummy data (applications.js)

## Shared components
- Navbar – top bar with back button and title
- Footer – bottom navigation: בית, זיהוי ועדכון (round raspberry button in the middle), פרופיל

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
