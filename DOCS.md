# DOCS.md — developer board

Role: mutable board. `JOURNAL.md` owns why; `THESIS.md` owns direction; `docs/BRIEF.md` owns
the owner's words.

## Active
- Book reader, verified solver, tutor prompts, and learner log shipped as one study surface
- Local working copy: 1283 pages at 150 DPI, 223 TOC entries, 155 MB, outside the repo
- Plan: `docs/design-reader.md`; state transfer: `docs/HANDOFF.md`
- Gate: `pnpm verify` green — 40 Python tests, strict TypeScript clean
- Browser-proven on 8788: Study pin → solve in place, Drill reveal, Progress packet, reload persistence
- Next: ODE and linear-algebra adapters behind `claims.py`; then the license-gated corpus
- Constraint: OCW terms are non-commercial; paid distribution needs separate permission
- Constraint: Kreyszig is a solve input from owner screenshots, never corpus text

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
