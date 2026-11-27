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
