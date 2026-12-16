# JobTrack (ג'ובטרק) – Design System

Mobile-first app, Hebrew, right-to-left (dir="rtl").
Style: warm pastel background, a white sheet that rises from the bottom, a winding "path" for the application stages, one big number. Dark raspberry is used only for what matters right now.

## Colors

| Role | Hex | Usage |
|---|---|---|
| Primary | #C93D78 | Current stage on the path, the "זיהוי ועדכון" button, the + button |
| Secondary / Ink | #1B1820 | Main buttons, headings, path dots |
| Accent – Peach | #FFE0B8 | Top background areas, path screen background |
| Accent – Butter | #FFF6C9 | Path road, stats bar |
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
Font: Rubik (Google Fonts), one family for everything.

| Role | Size | Weight |
|---|---|---|
| Display heading | 36px | 800 |
| Screen heading | 28px | 800 |
| Subheading | 18px | 500 |
| Body | 16px | 400 |
| Label / tag | 16px | 400 |
| Big number | 52px | 800 |

Minimum text size: 16px.

## Spacing
Base unit 8px: 8, 16, 24, 32.

## Radius
- Inputs: 16px
- Cards: 22–26px
- Bottom sheet: 32px (top corners only)
- Buttons and tags: fully rounded (999px)

## Glass style
- **App background:** not plain white. A light base (#FCF9F7) with a few large, soft color blobs in peach, blush, butter and lavender (#E9DDFF). The blobs are fixed behind the content and do not scroll.
- **Glass surfaces:** cards, tables, the sidebar and the Footer are semi-transparent white (about 60%) with a background blur (`backdrop-filter: blur(20px)`), a thin white border and rounded corners, so the background colors show through. Hover: a little more opaque (about 80%).
- **Not glass:** buttons, tags and text keep their solid colors, so readability and contrast stay the same.
- In code: the `.glass` class and the `--glass-*` variables in globals.css.

## Layout
- **Mobile (up to 1023px):** one column (max 640px), Navbar on top, Footer at the bottom.
- **Desktop (from 1024px):**
  - No Footer. Instead, a fixed glass sidebar on the right, 240px wide: the JobTrack logo, a raspberry "זיהוי ועדכון" button, and links: המסלול שלי, הוספת מועמדות, פרופיל. The current page's link is highlighted (dark background, white text).
  - The content fills the rest of the screen, up to 1200px wide.
  - Home ("המסלול שלי"): title on one side, search and notifications on the other. Below, two columns: a wide one with "כל המועמדויות", stage filter tags and a table (company, role, stage, updated), and a narrow one (360px) with the upcoming event card and a "השבוע" card listing this week's interviews and calls. Between 1024 and 1279px there is not enough room for two columns, so the two cards sit side by side above a full-width table.
  - Empty states: illustration and text side by side, at a reasonable size (illustration up to 420px).

## Components
- **Buttons:** height 52px, fully rounded. Primary: #1B1820 with white text. Accent ("זיהוי ועדכון"): #C93D78 with white text. Secondary: white with 1.5px #1B1820 border.
- **Icon buttons:** round, 44×44px.
- **Cards:** glass (see Glass style), radius 22–26px. The upcoming-event card has a colored pastel area on top with a stage tag.
- **Inputs:** background #F6F1EE, height 52px, radius 16px, label above (16px, muted), error message in #A4231B below.
- **Navigation:** top bar (Navbar) with a round back button and a title; bottom bar (Footer, glass) with "בית" and "פרופיל" and a round raspberry button in the middle for "זיהוי ועדכון". On desktop the Footer is replaced by the sidebar (see Layout).

### Component states
- Default: the component's color
- Hover: slightly darker shade
- Disabled: light grey background, grey text
- Focus: 2px #C93D78 outline
- Error: red border and a text message under the field

## Accessibility
- Text contrast at least 4.5:1 (dark text on pastel, white text on dark or raspberry).
- Touch targets at least 44×44px.
