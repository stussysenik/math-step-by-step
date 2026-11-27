# JOURNAL.md

Append-only. One dated entry per decision. Supersession is a new entry, never an edit.

## 2026-11-27 — foundation
- Decision: repo named `math-step-by-step`; goal is better step-by-step explanations for homework
- Decision: two explanation modes, `clearest` and `fastest`, distinguished by step count
- Decision: full answer in one response — no partial streaming; the student moves to the next problem without waiting
- Decision: FastAPI owns computation because the verification libraries are Python
- Decision: monorepo with pnpm + Turborepo; Expo Router owns web and native from one source
- Decision: free and local tooling only; no paid API or production license
- Decision: Math 2.0 is the formalization reference — Lean proof tier, CAS render gate, badge as certificate
- Rejected: Hono as primary backend (extra hop, duplicate contract)
- Rejected: streaming partial prose (conflicts with full-answer rule)
- Rejected: remote push or PR this turn (owner has not authorized publishing)
- Source: `docs/BRIEF.md`, session `ses_de5b4bd1fffeUIk98GE7g336SS`, started in `~/Desktop`

## 2026-11-27 — renderer slice
- Decision: Expo Router route `apps/app/app/index.tsx` owns one input, two mode controls, one Solve action
- Decision: full answer arrives in one fetch — no stream, no partial steps, no waiting between problems
- Decision: every step carries `badge: verified` and a `check` string; refusal carries a reason and zero steps
- Decision: React Native controlled `TextInput` and `Pressable` for v1; `@expo/ui` was consulted and deferred because its `TextInput` requires native `ObservableState` and this surface is web-first
- Decision: Expo web pinned to 8085; 8081 is held by another local project
- Evidence: browser snapshot showed verified/4 steps in `clearest`, verified/2 steps in `fastest`, refused/0 steps on unsafe input; no console errors
- Captures live on branch `capture/foundation`, not on `main`

## 2026-11-27 — corpus and problem path
- Decision: seed corpus is authored CC0 JSON with a source pointer per item, not scanned textbook pages
- Decision: every corpus item must solve to `verified` in CI; a bad item fails the suite before merge
- Decision: dependency links are problem ids (`requires`, `next`) and are checked for integrity in CI
- Decision: library shows four states — loading, error with retry, empty, content
- Decision: selecting a problem solves it immediately and writes `?problem=<id>` to the URL
- Decision: semantic colors from `expo-router` `Color` with web fallbacks in `theme/colors.ts`
- Rejected: OCR of copyrighted Kreyszig text or solution manuals into the repo — not licensed
- Rejected: MITQ dataset — distributed under a data-use agreement, not shippable
- Evidence: browser proof of quadratic and cubic selection, both modes, deep link, no console errors; `pnpm verify` green
- Captures live on branch `capture/corpus-ui`, not on `main`

## 2026-11-27 — universal engine constraint
- Owner correction: this is a universal engine, not an algebra-only solver
- Decision: core contract is domain-agnostic claim/check/badge; algebra `/solve` is the first adapter
- Decision: adding ODE, Fourier, complex-variable, units or layout means a new grammar plus checker, not a pipeline rewrite
- Rejected: treating the current SymPy equation path as the engine boundary
- Home: `THESIS.md` owns the constraint; `SCOPE.md` owns the adapter order; this entry owns the history
