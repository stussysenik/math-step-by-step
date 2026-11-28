# AGENTS.md — project deltas

Global rule file: `ULTIMATE.md` at `~/Desktop/ULTIMATE.md/ULTIMATE.md`. This file holds
project deltas only and outranks the global mandate.

## Origin
- OpenCode session `ses_de5b4bd1fffeUIk98GE7g336SS`, started in `~/Desktop`
- Owner brief: `docs/BRIEF.md` — record of the owner's words, hands-off
- Thesis: `THESIS.md`; scope and ordering: `SCOPE.md`; history: `JOURNAL.md`

## Deltas
- Backend is Python FastAPI, not Hono — SymPy, Z3, Pint, SciPy and mpmath are Python libraries
- Monorepo: pnpm workspaces + Turborepo; Python app has no JS manifest
- Expo Router is the only product surface; web and native share one source
- `~/Desktop/math-step-by-step-vue` is a read-only source of decisions and code to port; this repo is canonical
- `packages/contracts` holds shared TS types; `packages/design-system` holds framework-free typed tokens
- Root `DESIGN.md` is the design contract; CSS custom properties do not apply in React Native, so token values live in typed TS
- Answers are complete in one response — no streaming partial prose
- Two modes: `clearest` and `fastest`; every answer carries `step_count`
- Refusal is a full answer with a reason — never a blank or unverified step
- Verification is local and free; no paid API, no Wolfram production license
- No remote push or PR without explicit owner authorization in that turn

## Device facts
- Node 24.19.0, pnpm 10.33.2, Python 3.12.1, uv 0.10.12
- Local root: `~/Desktop/math-step-by-step`

## Structure gate
Agreed layout at session start: root owns `THESIS.md`, `SCOPE.md`, `README.md`,
`AGENTS.md`, `DOCS.md`, `JOURNAL.md`; `apps/` holds surfaces; `packages/` holds contracts;
`docs/` holds brief, plans, journal, and reference material. `packages/` was approved
2026-11-29 for shared contracts and design tokens. New top-level folders need a fresh owner
yes.
