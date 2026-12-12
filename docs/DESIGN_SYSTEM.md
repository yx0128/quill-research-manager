# Design system

Quill offers three selectable design systems. The style selector lives in the top
bar; its choice persists independently of light/dark mode and the serif/sans reading
toggle. The designs change typography, palette, and navigation/card layout—not the
underlying research data or workflows.

| Style | Visual character | Layout |
| --- | --- | --- |
| **Editorial** | Warm ivory, high-contrast ink, and restrained terracotta; expressive but readable serif. | Horizontal masthead, three-column paper collection on wide screens, quiet print-inspired cards. |
| **Modernist** | Graphite, steel, and signal amber; heavy sans display and compact labels. | Narrow icon rail, dense instrument-panel cards, high-contrast hierarchy. |
| **Analog** | Parchment, pencil blue, and ruled-paper texture; italic book serif. | Notebook sidebar, lined surfaces, annotated reading cards. |

## Palette

CSS variables live in `src/index.css`; Tailwind exposes the active style's tokens
as `bg-paper`, `text-ink`, and related utilities (`tailwind.config.js` maps RGB
channels). `html[data-design-style]` selects the palette; `html.dark` selects its
dark counterpart.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Token | Editorial | Modernist | Analog | Use |
| --- | --- | --- | --- | --- |
| `--paper` | `#F9F7F1` | `#F5F7FA` | `#F0EADC` | Workspace canvas |
| `--surface` | `#FFFDF8` | `#FFFFFF` | `#FBF6E9` | Cards and fields |
| `--ink` | `#282620` | `#191F28` | `#352D24` | Primary text |
| `--accent` | `#A94933` | `#C0891B` | `#476B83` | Actions and active states |

Dark mode supplies corresponding low-glare variants for all three styles. Status
colors remain additive and always include text:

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
- **Style selector:** `quill-design-style` stores `margin`, `lab`, or `journal` in
  localStorage. The selection applies immediately and survives reloads.
- **Hierarchy:** responsive 32–46 px library title; 28–39 px view titles; 18–19 px
  paper-card titles; 13–15 px reading text; 10–12 px metadata.
- **Line length:** quote feed is capped at `max-w-4xl`; detail body remains a
  comfortable reading column inside the 768 px drawer.

No web fonts are downloaded. Platform fonts preserve speed, privacy, and offline use.

## Layout

- **App shell:** `h-screen`; each design has its own responsive navigation treatment
  and a scrollable content column.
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
| `.btn-primary` | Uses the active style's accent; navigation contrast is adjusted per style. |
| `.btn-ghost` | Quiet icon/text action with a visible hover surface. |
| `.input` | Rounded field with a high-contrast accent focus ring. |
| `.label` | Compact uppercase label with generous letter spacing. |
| `.card` | White/dark surface, fine border, soft depth. |
| `.library-hero` | Style-aware editorial intro and library overview. |
| `.library-stat` | Four quick-glance counts; two-column layout on phones. |
| `.paper-card` | Structured source card with a colored status edge. |
| `.nav-item` | Style-aware navigation row and active state. |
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
- The first visit respects `prefers-color-scheme`; design style, theme, and reading
  font persist independently.
- Motion is brief and nonessential; no autoplay or looping animations. The Editorial
  detail drawer uses a short entrance transition, and all motion respects
  `prefers-reduced-motion`.

## Responsive checks

| Width | Expected |
| --- | --- |
| 1440×900 | Sidebar, three paper columns, compact hero and metrics; content scrolls naturally. |
| 1280×720 | Sidebar, two columns, wrapping filters, no horizontal page scroll. |
| 1024 | Sidebar visible, two columns. |
| 768 | Sidebar behind menu, quick-add hidden, two columns. |
| 390 | Single column, stacked hero action, scrollable matrix. |

## Content voice

Precise, calm, researcher-facing. Labels stay short. Warnings say what happened
and what to do next (“The publisher blocked automated access. Fill in the details
manually — your URL is preserved.”). Empty states invite the next action without
marketing language.
