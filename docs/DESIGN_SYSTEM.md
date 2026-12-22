# Design system

Visual reference: `docs/style-board.html`.

## Colour (tokens in `app/globals.css`)
| Token | Value | Use |
| --- | --- | --- |
| night | #141414 | Page background |
| night-2 | #1d1d1d | Cards, inputs |
| paper | #e9e9e7 | Light bands, the Work card stack |
| ink | #141414 | Text on paper |
| signal | #e0141d | Primary action, links, focus |
| signal-deep | #b80f17 | Pressed and deep accents |
| coral | #ff5a4f | Small highlights only |
| mist | #a8a8a5 | Secondary text |

## Type
Archivo Expanded Black (`font-wide`) for headings, Geist for text, Geist Mono for labels, counters and metadata. Inputs use 16px so phones don't zoom on focus.

## Layout
Content width 1240px (`--content`), side padding `--gutter`. Sections are full-width bands with a shared `Heading` (mono eyebrow + large title).

## Motion
- Easing `--ease-out-soft` for UI transitions; durations 200–300ms for hover and press.
- Hero: the name splits apart as a helix ribbon of project screenshots spins through it. With `prefers-reduced-motion`, it is a single still screen.
- Work (large screens): card stack that drives the overview panel. Below `lg`, plain cards.
- Buttons scale to 0.97 on press. Nothing animates on keyboard focus beyond the focus ring.

## Components
Helix Ribbon Hero and Hero Carousel come from templates Ivania provided; the torn paper strip and paper textures (`texture-paper`, `texture-dark`) follow a poster-style video reference. The AI section shows real product screens in device frames instead of a simulated chat. Contact platforms are icon buttons with `aria-label` and `title`.
