# DOCS.md — developer board

Role: mutable board. `JOURNAL.md` owns why; `THESIS.md` owns direction; `docs/BRIEF.md` owns
the owner's words.

## Active
- Practice sits beside the page: the section's verified problems, one click each
- `POST /check` grades the reader's own answer by substitution, and the log counts it
- Shelf: any forged book opens by id; a PDF imported in the reader becomes one
- Annotations fold from the learning log; the browser cache is only a cache
- Book reader, verified solver, tutor prompts, and learner log are one study surface
- Local working copy: 1283 pages at 150 DPI, 223 TOC entries, 155 MB, outside the repo
- Plan: `docs/design-reader.md`; state transfer: `docs/HANDOFF.md`
- DevTools runbook: `docs/devtools-setup.md`; native proof: `docs/screenshots/rn-devtools-connected.png`
- Gate: `pnpm verify` green — 68 Python tests, strict TypeScript clean
- Next: linear-algebra adapter behind `claims.py`; then the license-gated corpus
- Constraint: OCW terms are non-commercial; paid distribution needs separate permission
- Constraint: Kreyszig is a solve input from owner screenshots, never corpus text
- Port closed: 8 phases landed — engine parity, typed client, session/flags, four surfaces, reader tools, control board
- Plan: `docs/superpowers/plans/2026-11-29-port-vue-surface.md`
- Gate: `pnpm verify` green — 69 Python tests, three strict typechecks; browser console clean
- Visual proof: `docs/mocks/2026-11-29-expo-port/` — five surfaces in light and dark, transcript, steps, deck, 390px mobile
- `~/Desktop/math-step-by-step-vue` is read-only from now on; this repo is canonical
- Accessibility sweep: five surfaces × two themes — 0 unnamed controls, 0 text below 4.5:1, 0 overflow, 0 non-essential sub-44px targets
- Published: 14 commits to `origin/main`, port tip `4a13d47`; remote tip re-read after push

## Tasks
- [x] 2026-11-27 — Foundation docs and git init — commit `7d36b72`
- [x] 2026-11-27 — Verification core with full answers and step count — commit `33c757b`
- [x] 2026-11-27 — Expo renderer vertical slice — commit `d8296d5`
- [x] 2026-11-27 — Surface commands and verification gate — commit `6e91f45`
- [x] 2026-11-27 — Seed corpus and `/problems` routes — commit `96dd1b8`
- [x] 2026-11-27 — Library, dependency path, polished renderer — commit `120c338`
- [x] 2026-11-27 — Source license and pointer research — commit `2e464d3`
- [x] 2026-11-27 — Calculus adapter and source registry — commit `439dbfc`
- [x] 2026-11-27 — Universal claim router and screenshot runbook
- [x] 2026-11-27 — Bookforge: 1283-page local working copy with TOC and text
- [x] 2026-11-27 — Scandinavian reader, verified solver, tutor prompt registry
- [x] 2026-11-27 — Caret powers accepted as exponents in algebra and calculus
- [x] 2026-11-27 — Learning event store, session packet, browser proof of Study/Drill/Progress
- [x] 2026-11-27 — Book shelf, PDF import, annotations folded from the log
- [x] 2026-11-27 — First-order ODE adapter checked by substitution
- [x] 2026-11-27 — Shelf titles fall back to folder names
- [x] 2026-11-27 — Section practice list and deterministic answer grading
- [x] 2026-11-29 — done — Plan, board, journal, structure delta — commit `20c9b9f`
- [x] 2026-11-29 — done — Contracts and typed design tokens — commit `c0209d2`
- [x] 2026-11-29 — done — Line maps, locator, step decks — 69 tests — commit `8ee61b6`
- [x] 2026-11-29 — done — Typed API client and session/flags — commits `d043563`, `c433b66`
- [x] 2026-11-29 — done — Solver split and library surface — commits `d043563`, `47d8364`
- [x] 2026-11-29 — done — Reader, transcript, ask/locate/steps/decks — commit `ce3e02e`
- [x] 2026-11-29 — done — Calm nav, theme, mobile, control board — live proof above
- [x] 2026-11-29 — done — Close boundary: docs sync, final gate, local commit `1bbb1b5`
- [x] 2026-11-29 — done — AA contrast tokens and single live theme — commits `a1ccb45`, `eebf3a8`
- [x] 2026-11-29 — done — Labels, roles and states on every control — commit `031547d`
- [x] 2026-11-29 — done — Router theme pin, document-theme pin, refreshed visual proof
- [x] 2026-11-29 — done — Published to origin/main — commit `4a13d47`
