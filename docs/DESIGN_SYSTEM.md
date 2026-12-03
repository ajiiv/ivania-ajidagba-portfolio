# Design system

Visual reference: `docs/style-board.html`.

## Colour (tokens in `app/globals.css`)
| Token | Value | Use |
| --- | --- | --- |
| night | #130f18 | Page background |
| night-2 | #1c1624 | Cards, inputs |
| paper | #f5f2ee | Light bands, the Work card stack |
| ink | #17131c | Text on paper |
| iris | #8b6cff | Primary action, links, focus |
| iris-deep | #5b3fd6 | Pressed and deep accents |
| coral | #ff6b47 | Small highlights only |
| mist | #a79fb3 | Secondary text |

## Type
Geist for text and headings, Geist Mono for labels, counters and metadata. Inputs use 16px so phones don't zoom on focus.

## Layout
Content width 1240px (`--content`), side padding `--gutter`. Sections are full-width bands with a shared `Heading` (mono eyebrow + large title).

## Motion
- Easing `--ease-out-soft` for UI transitions; durations 200–300ms for hover and press.
- Hero: halo ring of project screenshots with an intro sequence. With `prefers-reduced-motion`, the hero settles immediately.
- Work (large screens): card stack that drives the overview panel. Below `lg`, plain cards.
- Buttons scale to 0.97 on press. Nothing animates on keyboard focus beyond the focus ring.

## Components
Halo Ring Hero and Case Stack Scroll come from the provided templates (weighted "more halo, less case stack"). The AI section shows real product screens in device frames instead of a simulated chat. Contact platforms are icon buttons with `aria-label` and `title`.
