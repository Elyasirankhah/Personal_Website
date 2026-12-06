# Design system

All tokens live in `src/styles/tokens.css`. Components use tokens only; raw values appear in one place.

## Colour

Tokens keep the same names in both appearances. Night is the default for every visitor. Light is `html[data-theme="light"]` and appears only after the visitor chooses it in the header. That choice is stored locally.

| Token | Night | Light | Use |
| --- | --- | --- | --- |
| `--obsidian` | `#101216` | `#FFFFFF` | Page ground |
| `--graphite` | `#1C2028` | `#F2F7FD` | Raised surfaces, media frames |
| `--graphite-2` | `#262B35` | `#E5F0FB` | Hover surfaces |
| `--rule` | `#2C323D` | `#D3E3F6` | Hairlines |
| `--rule-strong` | `#3C4452` | `#9EB8D8` | Emphasised rules, input borders |
| `--platinum` | `#EEEDE8` | `#0B1220` | Primary text |
| `--titanium` | `#8D99AA` | `#3D5470` | Secondary text, captions |
| `--ice` | `#ABC8F5` | `#1563E8` | Accent: active state, focus, links on hover |

Night contrast on obsidian: platinum 16.6:1, titanium 6.4:1, ice 11.1:1. Light contrast on white: ink 18.7:1, titanium 7.8:1, ice 5.3:1. Titanium is the lowest-contrast text colour allowed. There are no gradients in the interface; the only colour field is the artwork.

## Typography

- **Geist Variable** for display, headings and body. A precise contemporary grotesk with a good variable weight range; used at moderate sizes with tight but not extreme tracking.
- **Geist Mono Variable** for captions, metadata, labels and figure numbers. It shares proportions with Geist, so the two sit on the same baseline grid.

Considered and rejected: Space Grotesk (overused in AI portfolios), Manrope (soft, rounded terminals undercut the precision), IBM Plex Mono with Geist (two different construction logics).

| Token | Size (fluid) | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `--step-name` | 2.6rem → 4.6rem | 500 | -0.035em | The name, once per site |
| `--step-3` | 2rem → 3.1rem | 500 | -0.03em | Page titles |
| `--step-2` | 1.45rem → 1.95rem | 450 | -0.02em | Role line, section titles, project titles |
| `--step-1` | 1.125rem → 1.3rem | 400 | -0.01em | Lead paragraphs |
| `--step-0` | 1rem → 1.0625rem | 400 | 0 | Body |
| `--step-mono` | 0.75rem | 450 | 0.04em | Mono captions, uppercase labels at 0.12em |

Body measure: 62ch maximum. Line height: 1.55 body, 1.05 display.

## Grid and spacing

- 12 columns, 24px gutters, outer margin `clamp(20px, 4vw, 56px)`, maximum content width 1440px.
- Space scale on a 4px base: `--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96, `--s-10` 144.
- Sections are separated by hairline rules and `--s-9` / `--s-10` spacing, not by background bands.

## Borders and shape

- Hairlines are 1px `--rule`.
- Corner radius is 0 everywhere except focus rings (2px). No pills, no rounded cards.
- Images and media sit in square-cornered frames with a mono caption underneath.

## Iconography

A small set of inline SVG icons drawn on a 24px grid with 1.5px square-capped strokes: arrow up-right, arrow down, arrow left, play, plus, close, copy, and external profile glyphs set as text labels rather than logos. Profiles are named in mono text (GitHub, LinkedIn, Scholar, ORCID) instead of brand marks, which keeps the line calm and avoids trademark styling.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.1, 1)` | Entrances |
| `--ease-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transitions between states |
| `--dur-1` | 160ms | Hover, focus |
| `--dur-2` | 320ms | Small state changes |
| `--dur-3` | 700ms | Entrances, page transitions |

- Homepage entrance runs once, under 1.4 seconds, in reading order: name, role, affiliation, actions, then the artwork being strung.
- Section reveals: 16px rise and fade, once, triggered at 85% of the viewport.
- View transitions: the navigation marker, the portrait and project titles keep their identity between pages.
- `prefers-reduced-motion: reduce` removes entrances, reveals and the artwork animation, and keeps instant state changes.

## Layering

| Layer | z-index |
| --- | --- |
| Artwork canvas | 0 |
| Content | 1 |
| Sticky header | 20 |
| Mobile menu dialog | top layer (native `<dialog>`) |
| Skip link | 100 |

## Interaction states

- Links: platinum text; on hover, an underline is drawn from left to right in ice blue.
- Primary action: a square-cornered, 1px platinum outlined block that fills with platinum (text turns obsidian) on hover.
- Focus: 2px ice outline, 3px offset, on every interactive element. Never removed.
- Active navigation: an ice square marker before the label, which moves between pages.
- Pressed filter buttons: platinum text with an ice marker; `aria-pressed` reflects the state.
