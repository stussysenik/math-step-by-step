# Scope

Role: what ships, in what order. `THESIS.md` owns why. Nothing here is a promise until the
owner says yes; candidate sources are unverified until checked.

## v1 — functional GUI, end of this build
- Expo Router surface: web first, native from the same source, one input → steps → badge flow
- Input: text, LaTeX, PDF, image, handwriting — every unit carries a pointer (page, char range, bbox)
- Universal engine seam: domain-agnostic claim/check pipeline; algebra adapter ships first, ODE, Fourier, complex-variable and layout adapters are added without rewriting the core
- Modular checkers behind a typed contract: SymPy (CAS render gate), Z3 (constraints), Pint (units), SciPy/mpmath (numeric), Lean 4 / mathlib (proof tier)
- Sandbox: AST whitelist, process boundary, rlimits, known-answer bank in CI
- Free APIs only: local engines first; LLM providers optional with a deterministic mock fallback
- Repo: pnpm + Turborepo monorepo; FastAPI backend, Expo apps, shared contract package

### 2026-11-29 — v1 surface status
- Shipped in the Expo surface: solver, library, reader with page images and line maps, pins, notes, section practice, own-answer grading, transcript, locate, step player, decks, tutor prompts, learner packet, calm tokens, mobile, control board
- Backend parity: `/book/page/{n}/lines`, `/book/locate`, `/book/steps`, `/book/steps/{section}`, `POST /book/steps/build`; `section_count` on the shelf
- Still open: linear-algebra adapter, license-gated corpus, proof tier, OCR intake, camera capture

## v1 corpus — open material, exact pointers
- Ingest open-license college math books and course notes; content-address each unit
- MIT-OCW-style course shape: chapters paired with 3–4x homework sets, each problem linked to a verified solution
- "Train yourself" means ingestion with citations and a replayable decision trace, not weight training
- Every unit must round-trip to source bytes at its recorded pointer; no pointer, no answer

## Candidate sources — verify license before ingest
- MIT OpenCourseWare Scholar courses
- OpenStax and LibreTexts mathematics texts
- mathlib documentation and Lean problem corpora
- Terence Tao's writing on Math 2.0 and formalized mathematics

## Later — only after the core sells
- Camera capture of handwritten problems
- Socratic guidance in the style of Khanmigo
- Spaced repetition over solved problems
- Multi-engine cross-verification as a hard requirement
- Paid college-student distribution

## Explicitly out
- Wolfram Alpha in production, closed textbooks, proof-only research mathematics
- Generic chat UX, unverified rendering, client-side computation as ground truth
