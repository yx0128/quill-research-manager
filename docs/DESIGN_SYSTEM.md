# Design system

Quill is an **editorial research desk**: a deep evergreen navigation rail anchors
a bright, cool-mint workspace. Oversized serif display type gives the library a
quiet, bookish voice; sea-glass green marks actions and research structure. The
interface should feel considered without competing with the papers.

## Palette

CSS variables live in `src/index.css`; Tailwind exposes them as `bg-paper`,
`text-ink`, and related tokens (`tailwind.config.js` maps RGB channels).

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#F2F7F4` | `#0D1918` | Workspace canvas |
| `--surface` | `#FFFFFF` | `#142321` | Cards, fields, overlays |
| `--raised` | `#EDF3EF` | `#1B2F2B` | Quiet fills, hover, code |
| `--ink` | `#142723` | `#E6F1EC` | Primary text |
| `--muted` | `#536962` | `#A3B7AE` | Secondary text |
| `--faint` | `#80938B` | `#7A9288` | Metadata, placeholders, icons |
| `--line` | `#DAE5DF` | `#2F453E` | Borders and hairlines |
| `--accent` | `#187663` | `#68D2B0` | Actions, links, active controls |
| `--accent-soft` | `#E1F3EB` | `#1B3A30` | Selected chips and subtle emphasis |
| `--sage` | `#C9AB69` | `#E1BE68` | Search highlights |

The desktop sidebar uses a dedicated evergreen gradient (`#173B34` → `#0D2422`)
with mint active states. Status colors remain additive and always include text:

| Status | Light | Dark |
| --- | --- | --- |
| To read | slate 100/600 | slate 800/300 |
| Reading | amber 100/800 | amber 900/200 |
| Read | emerald 100/800 | emerald 900/200 |
| Cited | violet 100/800 | violet 900/200 |

Quote roles use accent, emerald, sky, amber, and violet families with visible
labels; meaning is never encoded by color alone.

## Typography

```css
--font-ui: 'Avenir Next', 'Segoe UI', system-ui, -apple-system, sans-serif;
--font-reading: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
```

- **UI / chrome:** `font-ui`, 12–14 px, compact labels and clear control hierarchy.
- **Display / reading:** `font-reading` for the library hero, paper titles, takeaways,
  blockquotes, and matrix takeaways.
- **Serif/sans toggle:** `.sans-reading` on `<html>` maps the reading stack to the UI
  stack. The preference persists in `localStorage` (`quill-font`); default is serif.
- **Hierarchy:** responsive 32–51 px library title; 28–39 px view titles; 18–19 px
  paper-card titles; 13–15 px reading text; 10–12 px metadata.
- **Line length:** quote feed is capped at `max-w-4xl`; detail body remains a
  comfortable reading column inside the 768 px drawer.

No web fonts are downloaded. Platform fonts preserve speed, privacy, and offline use.

## Layout

- **App shell:** `h-screen`; 276 px evergreen navigation rail on desktop and a
  scrollable content column.
- **Top bar:** 72 px, sticky, translucent surface. Global search is primary; URL/DOI
  quick-add and theme controls remain close at hand.
- **Filter rail:** separate, lightly blurred strip with status chips and compact
  facets; filters wrap rather than causing horizontal page scroll.
- **Library landing:** full-width editorial hero, four compact overview metrics, then
  a three-column paper collection.
- **Paper cards:** status-colored edge, title/byline, highlighted takeaway, topic
  chips, and quote count.
- **Content widths:** up to 1480 px for papers/matrix; approximately 896 px for
  quotes and detail reading.
- **Detail drawer:** right-aligned, full-height, maximum 768 px with a soft backdrop.
- **Mobile:** sidebar becomes a drawer; quick-add hides below 768 px while the Add
  paper action remains available.

Spacing uses a 4 px rhythm. Controls have 8–10 px radii; overview tiles, cards, and
the hero use larger 16–24 px radii. Resting shadows stay soft; overlays receive
stronger elevation.

## Components

| Component | Notes |
| --- | --- |
| `.btn` | 13 px semibold, rounded, clear hover/focus state. |
| `.btn-primary` | Sea-glass fill; evergreen rail uses a mint variant for contrast. |
| `.btn-ghost` | Quiet icon/text action with a visible hover surface. |
| `.input` | Rounded field with a high-contrast accent focus ring. |
| `.label` | Compact uppercase label with generous letter spacing. |
| `.card` | White/dark surface, fine border, soft depth. |
| `.library-hero` | Editorial introduction with a subtle circular line motif. |
| `.library-stat` | Four quick-glance counts; two-column layout on phones. |
| `.paper-card` | Structured source card with a colored status edge. |
| `.nav-item` | Evergreen navigation row; active state uses a mint indicator. |
| `.tag` | Compact labeled status, role, and methodology badge. |
| `.skeleton` | Pulsing raised block for loading cards. |

Shared primitives: `Modal` (Escape, backdrop click, body scroll lock), `ToastStack`
(auto-dismiss), `EmptyState`, `StatusBadge`, `RoleTag`, `MethodologyTag`, and
`Highlight` (token-aware `<mark>`).

## Interaction principles

- **One primary action per surface.** Add paper in the sidebar and library hero; Fetch
  in quick add; Add to library in the modal; Save quote in the editor.
- **Progressive disclosure.** Detail metadata is read-first; Edit reveals a form.
  Takeaway and notes are click-to-edit. Destructive actions require confirmation.
- **Selection is explicit.** Synthesis checkboxes appear on hover/focus and remain
  visible when selected; a selection bar shows count and export action.
- **Search is forgiving.** Fuzzy matching plus substring fallback; matches are
  highlighted across titles, authors, venues, takeaways, topics, and quotes.
- **Failure is actionable.** Extraction warnings sit next to source details; duplicate
  warnings link to the existing paper; blocked pages keep the URL for manual entry.

## Accessibility

- Actions use real `<button>`/`<a>` elements and visible focus rings.
- Inputs have associated labels; icon-only controls have `aria-label`.
- Status and role always include readable text; muted text is reserved for secondary
  information.
- Escape closes editors before the detail drawer; `/` focuses search and `n` focuses
  quick-add when the user is not typing.
- The first visit respects `prefers-color-scheme`; theme and reading-font choices
  persist.
- Motion is brief and nonessential; no autoplay or looping animations.

## Responsive checks

| Width | Expected |
| --- | --- |
| 1440×900 | Sidebar, three paper columns, hero and metrics; content scrolls naturally. |
| 1280×720 | Sidebar, three columns, wrapping filters, no horizontal page scroll. |
| 1024 | Sidebar visible, two columns. |
| 768 | Sidebar behind menu, quick-add hidden, two columns. |
| 390 | Single column, stacked hero action, scrollable matrix. |

## Content voice

Precise, calm, researcher-facing. Labels stay short. Warnings say what happened
and what to do next (“The publisher blocked automated access. Fill in the details
manually — your URL is preserved.”). Empty states invite the next action without
marketing language.
