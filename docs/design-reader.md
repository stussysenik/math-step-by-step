# Reader design — Scandinavian study surface

Role: design record for `apps/api/static/reader.html`, the universal study surface.
The named skills `constrained-todo` and `scandinavian design` are not installed in this
environment; their principles are applied directly and recorded here.

## Constrained TODO

Shipped:
- [x] Forge a local working copy: 1283 pages at 150 DPI, TOC with page ranges, page text
- [x] Serve it through `GET /book`, `/book/meta`, `/book/page/{n}`, `/book/page/{n}.png`, `/book/search`
- [x] Reader with TOC, page canvas, page jump, keyboard arrows, search, zoom
- [x] Solver in the same surface: equation, derivative, integral; `clearest` and `fastest`
- [x] Tutor modes from `apps/api/data/prompts.json`; copy prompt + verified answer
- [x] Four states: loading, error with reason, empty, content

Next:
- [ ] Adapters for ODE, linear algebra, Fourier, complex variables behind `claims.py`
- [ ] Page-text selection into the solver for text-only problems
- [ ] Section-level progress and bookmarks, stored locally
- [ ] Expo surface links to the reader on web and mirrors it on native

## Scandinavian direction

- **Calm paper, one accent.** Warm paper `#f4f1eb`, near-black ink `#1c1b18`, one blue-grey
  accent `#3e5c68`. Colour marks state only: verified is sage, refusal is rust.
- **Whitespace is structure.** 8px rhythm, 24–28px stage gutters, 1px hairlines instead of
  shadows. The page is the hero; chrome recedes.
- **Type does the work.** 11px uppercase labels, 13px chrome, 12px steps, 20px final answer.
  The book page stays an image, so its own typography is preserved exactly.
- **Density with air.** 24px rows, 4px radii, no decorative cards. Every control is a noun,
  a value, or a command.
- **Proportion 60/30/10.** 60% page, 30% contents and study rail, 10% state and controls.

## Data-driven interface

The GUI is generated from the book, not hand-built per chapter:

- `book.json` TOC drives the sidebar, active section, page ranges, and search results.
- The engine response drives the answer card: `badge`, `step_count`, `steps`, `reason`.
- `prompts.json` drives the tutor modes; placeholders are filled from the verified answer.
- A missing book, a missing page image, or a refused claim each render a named state,
  never a blank surface.

## Legibility contract

- Pages render at 150 DPI grayscale; formulas are vector drawings in the source, so the
  image is the legible truth, not a re-typeset approximation.
- The text layer powers search and section mapping only; it is not shown as the page.
- Zoom 100–200% keeps every glyph readable without reflowing the page.
