# HANDOFF — math-step-by-step

Role: complete state transfer for the next agent. Written 2026-11-27 at the end of the
session that shipped the reader, the interactive study modes, and the learning event store.
Read this file, `AGENTS.md`, `THESIS.md`, `SCOPE.md`, `DOCS.md`, and `JOURNAL.md` before
editing anything. This file is a view, not a second source of truth — when a decision is
made, it lands in `JOURNAL.md` in the same change.

---

## 1. Owner words — verbatim

These are the owner's exact words, kept word for word because they are the spec.

> "scrape these and make sure it's present in the repo...! and work on these types of problems!"

> "YES sell it like a follow-along or different interactive modes this is really perfect also like annotations and like interactive so that you could at the place already be solving it and everything so yeah! Deterministically"

> "Obviously this is a data system... or like you keeping track of what user used cursor to denote and paid attention and then all the conversation assets and such.. figure out from the database perspective and similar but yeah... we're solving the painful learning... and then focus on like using ... essentially make this universal... we're the ultimate like follow-along for any user to be learning and like focus on not having to run new messages each time... cost-optimization and smartly... build it with the knowledge of mit system performance and similar... focus on rapid acquisition and everything"

> "Summarize this entire thread with bullet points... and like main... like word for word... and everything distill it inot a .txt or .md so that the next agent could work on it!"

Interpretation of the last message, stated once: the product is a **universal, deterministic
follow-along learning system**. The cursor denotes attention. Attention, notes, solves, and
reveals are events in a database. The derived state replaces a chat transcript, so a tutor
starts warm without replaying messages. "Rapid acquisition" and "MIT system performance"
mean bounded, local, deterministic work — not a paid LLM loop.

---

## 2. Objective

- Build `math-step-by-step`: standalone Expo web + native deterministic math solver with
  clear step-by-step explanations, verified by local engines.
- Extend into a universal claim/check engine plus a legible, ordered working copy of
  Kreyszig's *Advanced Engineering Mathematics* (10th ed.) and a universal self-learning
  and tutoring GUI.
- Extend further into the universal follow-along described above: event log → learner
  state → compact session packet, subject-agnostic.

### Locked requirements

- Full answers only, never partial streaming. Modes `clearest` and `fastest`, each with
  `step_count`.
- Deterministic verification. The LLM is never in the verification path. Refusal is a full
  answer with a reason, zero steps, no badge.
- Free APIs and local tooling only. No paid production license, no Wolfram, no copyrighted
  textbook OCR.
- Python FastAPI backend (SymPy, Z3, Pint, SciPy, mpmath). pnpm + Turborepo monorepo.
  Expo Router renderer, one source for web and native.
- Multi-modality later: text, LaTeX, PDF, image, handwriting, with exact source pointers.
- Math 2.0 by Terence Tao is the formalization reference; theorem/proof tier via Lean 4 /
  mathlib.
- Corpus target: open college / advanced engineering problems, MIT-OCW-style courses with
  3–4x homework per chapter. Every shipped problem passes the engine in CI.
- Universal seam is `apps/api/src/claims.py`: `{domain, payload, mode}` routes to a checker.
  Algebra is only the first adapter.
- No remote push or PR without explicit owner authorization in that turn. No remote is
  configured on `main`.

---

## 3. Decisions already made — do not re-litigate

- Repo at `~/Desktop/math-step-by-step`, git initialized on `main`. All commits local.
- `/solve` returns one full verified answer; FastAPI owns computation, Expo only renders.
- `/problems` serves an authored CC0 seed corpus with dependency links. No copyrighted
  text in the repo.
- UI shows a problem library, prerequisite/next-problem path, step timeline, badge,
  `step_count`, and four data states (loading / error / empty / content).
- Kreyszig is a **solve input only**. The PDF and rendered pages live outside git at
  `~/Desktop/math-step-by-step-local/kreyszig/`. Never commit them. Text layer powers
  search and TOC mapping; formulas are vector drawings, so the page image is the truth.
- Book pages render at 150 DPI grayscale. Working copy: 1283 pages, 223 TOC entries,
  `book.json` 3.1 MB, `pages/` 155 MB.
- Tutor prompts shape explanation only; the verified engine answer remains the answer key.
  Five original modes in `apps/api/data/prompts.json`: `socratic`, `worked-example`,
  `exam-drill`, `hint-only`, `feynman`. Only the registry idea came from the GPL-3.0
  system-prompts repo; no prompt text was copied.
- `constrained-todo` and `scandinavian design` are not installed skills. Their principles
  are applied directly and recorded in `docs/design-reader.md`.
- The learning log is SQLite, append-only, subject-agnostic. Learner state and the tutor
  packet are derived at read time — the log is the only source of truth. No transcript
  replay, no per-message LLM call.

### Legal one-way door — unresolved

- Owner wants to sell to college students. MIT OCW and many LibreTexts pages are
  CC BY-NC-SA and explicitly non-commercial; OpenStax Calculus bans LLM ingestion without
  written permission; MITQ/MITCourses is DUA-only. None of these can ship in a paid
  product without permission.
- No usable `llms.txt` was found at the investigated domains. Discovery uses human-facing
  pages and direct assets.
- Ask the owner to resolve commercial licensing before ingesting any of these sources.
  This is a genuine one-way door — state a pick and one fork, not an interview.

---

## 4. Architecture

```text
apps/api/src/
  engine.py      algebra adapter, AST whitelist, /solve core
  calculus.py    diff / integrate, inverse-operation cross-check
  ode.py         first-order ODEs: isolate y', classify, checkodesol substitution
  grade.py       grades a student's answer by substitution, never by string match
  claims.py      universal {domain, payload, mode} router
  corpus.py      CC0 seed corpus
  sources.py     license research index
  prompts.py     tutor prompt registry
  books.py       the shelf: one folder per book, resolve by id, forge a PDF
  book.py        /book meta, page, image, search, reader shell (takes a book id)
  learner.py     append-only SQLite events, derived state, annotations, packet
  app.py         all HTTP routes
  static/reader.html   the study surface (book + solver + tutor + progress)
  tools/bookforge.py   PDF -> book.json + 150 DPI page images
  data/prompts.json
apps/app/        Expo Router renderer, library, dependency path, answer view
packages/        shared contracts
docs/            brief, plans, research, design record, this handoff
```

### Routes

- `GET /health`, `POST /solve`, `GET /problems`, `GET /problems/{id}`, `GET /sources`
- `POST /compute` — `expression`, `kind` (`diff`/`integrate`), `variable`, `mode`
- `POST /claim` — `{domain, payload, mode}`
- `GET /prompts`
- `GET /problems?section=1.3` — the corpus items anchored to one book section
- `POST /check` — `{problem, answer}` → `{correct, expected, reason}`; substitution, not match
- `GET /books` — `{items, default}`; `POST /books/import?name=` — raw PDF body, forges one
- `GET /book`, `/book/meta?book=`, `/book/page/{n}?book=`, `/book/page/{n}.png?book=`,
  `/book/search?q=&book=`
  - Route order matters: `.png` route is declared before the int route.
  - No `book` means the configured `BOOKFORGE_DIR` book, else the first on the shelf.
- `POST /events` — `{session, subject, events: [{verb, page, section, object, payload}]}`
- `GET /learner/{session}/state`, `GET /learner/{session}/context`
- `GET /annotations/{session}?book=` — marginalia folded from the log

### Event schema (`learner.py`)

Verbs: `page_view`, `toc_jump`, `search`, `mode`, `spot_create`, `spot_delete`,
`note_edit`, `solve`, `reveal`, `copy_prompt`, `copy_notes`. Unknown verbs are dropped.
Rows: `id, ts, session, subject, verb, page, section, object, payload(JSON)`. Indices on
`(session, id)`. Dwell per page is derived from gaps between consecutive events, capped
at 600 s. Weak pages are derived from reveals and refused solves. `context()` returns
`{session, state, text}` with a text packet under ~1200 chars: subject, current page and
section, study time, solves, reveals, spots, weak pages, last 5 work items, next page.

Reader-side annotations use `localStorage` key `mss.spots.v1` as a cache; session id uses
`mss.session.v1`. A spot is `{id, page, x, y, note, problem, kind, result, createdAt}` with
relative page coordinates. Events queue in memory and flush every 4 s, at 20 events, on
`visibilitychange`, and on `pagehide`.

The server fold is the truth: `spot_create` carries `{id, x, y, kind, book, createdAt}`,
`note_edit` carries `{id, note, problem}`, a `solve` carries `payload.spot`, and
`spot_delete` names the id in `object`. The reader syncs on load and merges remote-wins, so
an unsynced local spot survives while a cleared browser gets its notes back.

---

## 5. Work state — exact

### Commits on `main`

`7d36b72`, `33c757b`, `d8296d5`, `6e91f45`, `96dd1b8`, `120c338`, `ebc477d`,
`2e464d3`, `613c1fe`, `439dbfc`, `9fe5989`, `6c5b844` (HEAD, `feat(book): forge study reader`).

### Landed after this handoff was written

- `feat(learner): log study events` — event store, `/events` + `/learner` routes, reader modes,
  spots, notes, progress packet
- `fix(engine): accept caret powers` — `^` reads as an exponent in algebra and calculus
- `feat(reader): annotate any book` — shelf by id, PDF import, annotations folded from the log
- `feat(engine): solve first order` — the ODE adapter in `ode.py`, routed by `claims.py`

Nothing staged, nothing pushed, no PR.

### Verification evidence

- `pnpm verify` green: **68 Python tests passed**, strict TypeScript clean (`tsc --noEmit`).
- `node --check` on the extracted reader script: syntax ok (21,405 chars).
- Earlier browser proof on the reader (before the newest interactive edits): page 28
  legible with active section highlighted; equation solve 4 steps, answer `2`; derivative
  solve `2*x`; tutor prompt fill from verified answer; favicon 404 fixed; both-tab CSS
  bug fixed with `[hidden] { display:none !important }`; hash-only navigation fixed with
  `hashchange`.
- Browser-verified on 8788 against the real book: Study pin at relative page coordinates,
  in-place solve of `x^2 - 5*x + 6 = 0` (4 steps, `2, 3`), drill gate then reveal, Progress
  packet (`2 verified, 1 refused · reveals: 3 · spots: 3`), spot + note surviving a reload.
  Screenshots: `~/Desktop/math-step-by-step-local/kreyszig/verify-{study,progress}.png`.
- Two defects that pass found and fixed: the packet was read before the event queue flushed,
  and `^` was refused as `unsafe expression`.
- Browser-verified practice on 8788: page 28 showed `Practice 1.1` with 3 problems;
  clicking `y' = cos(x)` solved it in 4 verified steps to `C1 + sin(x)`; the answer `2*x`
  was reported as not reproducing the slope, `C1 + sin(x)` as correct, and Progress showed
  `1 your correct` / `2 your tries`. Screenshot: `…-local/verify-practice.png`.
- Browser-verified the shelf on 8788: the selector lists `Kreyszig` and
  `fixture-linear-algebra`; spot 4 on page 28 solved `y' + y = x` into `C1*exp(-x) + x - 1`
  in 4 verified steps; `localStorage` was cleared and a reload restored the spot, its note
  and its answer from `/annotations`; the fixture book opened with its own 3-page TOC and
  none of the Kreyszig spots. Screenshot: `…-local/verify-shelf.png`. The `＋ PDF` file
  input was not clicked (the harness cannot set files); `POST /books/import` is tested.

---

## 6. What this session added

### Backend

- `apps/api/src/learner.py` — SQLite event store, `record()`, `state()`, `context()`.
- `apps/api/src/app.py` — `EventItem`, `EventBatch`, `POST /events`,
  `GET /learner/{session}/state`, `GET /learner/{session}/context`.
- `apps/api/tests/test_learner.py` — 5 tests: fold dwell/solves/reveals/weak pages,
  unknown verb drop, packet content and size, HTTP routes, short-session 422.

### Reader (`apps/api/static/reader.html`)

- Three study modes in the topbar: **Read** (clean page), **Study** (click page to pin a
  spot, note it, solve it right there), **Drill** (answer hidden behind Reveal; badge and
  step count still shown).
- Pins sit at relative page coordinates and scale with zoom. Colour marks state: sage for
  verified, rust for refused, ink for an unsolved spot. The pin number matches the page's
  spot list in the rail.
- The solve form binds to the active spot: title becomes `Spot N · page P`, note field
  appears, button becomes `Solve here`, and the verified result is stored on the spot.
  Without a spot it stays a free solve.
- Spot list per page, delete, and `Copy` of the page's notes as Markdown. Spots persist
  in `localStorage`.
- Third tab **Progress**: stat grid (minutes, pages, verified, reveals), weak-page list
  that jumps to the page, and the deterministic **session packet** from `/context` with
  `Copy`. This is the "no new messages each time" artifact — paste one packet instead of
  replaying a transcript.
- Tutor tab unchanged: five prompt chips, blurb, filled preview, copy prompt + answer.
- Events emitted for page views, mode changes, spot create/delete, note edits, searches,
  solves (with badge, step count, kind, mode), reveals, and both copy actions.

---

## 7. Next moves — ordered

1. ~~Browser-verify the newest reader work.~~ Done — see §5.
2. ~~Commit the learning store with `DOCS.md` and `JOURNAL.md`.~~ Done —
   `feat(learner): log study events`.
3. **Add more universal adapters behind `claims.py`:** ~~ODE~~ done (`ode.py`, separable and
   linear first order, checked by substitution); next linear algebra, vector calculus,
   Fourier, complex variables, units. This is what makes "any problem from Kreyszig" true.
   The grader in `grade.py` needs the same adapter as the solver: add both together.
   Corpus coverage is the other half — only sections 1.1, 1.3 and 1.5 have practice today.
4. **Add tutor-mode chips and prompt copy/preview to the Expo app** (`apps/app/app/index.tsx`)
   and link the reader from the app. The app currently only has algebra, two mode chips,
   library, dependency path, and answer view.
5. **Surface the learner state in the Expo app** once the web version is proven: fetch
   `/learner/{session}/state` and `/context`; keep one session id across surfaces.
6. **License-gated ingest pipeline** with page/bbox pointers — only after the owner resolves
   commercial rights. Never copy Kreyszig, solution manuals, or OpenStax into the repo.
7. **Ask the owner about commercial licensing** before shipping any CC BY-NC-SA or
   DUA material. Recommendation first, one fork.

---

## 8. Commands and environment

Run from `~/Desktop/math-step-by-step`:

```sh
pnpm verify          # 55 Python tests + strict tsc
pnpm dev             # all local surfaces
pnpm dev:api         # FastAPI only
pnpm dev:web         # Expo web only
```

Reader with the real book (port 8787 is occupied — use 8788):

```sh
cd ~/Desktop/math-step-by-step/apps/api
BOOKFORGE_DIR=/Users/s3nik/Desktop/math-step-by-step-local/kreyszig \
PYTHONPATH=src uv run uvicorn app:app --host 127.0.0.1 --port 8788
```

Port facts:
- `8787` — unrelated `bun` process (PID 6900). **Do not kill it.**
- `8788` — the reader API when started; free after the previous uvicorn was stopped.
- Expo web pinned to `8085` because `8081` is occupied by another local project.

Forge a working copy from any PDF:

```sh
cd apps/api
uv run python tools/bookforge.py --pdf /path/to/book.pdf --out /path/to/local/book
cd ../..
BOOKFORGE_DIR=/path/to/local/book pnpm dev:api
```

Device facts: Node 24.19.0, pnpm 10.33.2, Python 3.12.1, uv 0.10.12.

---

## 9. Failure signatures and gotchas

- **`hidden` attribute defeated by CSS** — `.panel { display:flex }` made both rail tabs
  show at once. Fixed with `[hidden] { display:none !important }`. Do not remove it.
- **Hash-only navigation did not reload the page** — fixed with a `hashchange` listener in
  the reader. A fresh URL (`?r=2#p28`) is needed when testing an edited HTML file.
- **Favicon 404** — fixed with `<link rel="icon" href="data:,">`.
- **`BOOKFORGE_DIR` unset** — `/book` returns 503. Set it before starting the API.
- **Route order** — `/book/page/{n}.png` must precede `/book/page/{n}` or int validation
  swallows `.png`.
- **Port 8787 belongs to an unrelated bun app** — never kill it; use 8788 for the reader.
- **Killing the background shell kills uvicorn** — PID 33083/33107 was stopped at the end
  of this session. Restart with the command in §8.
- **Shared append-only files** — check `git status` before appending to `JOURNAL.md`; if
  already dirty, stage only your own lines with `git add -p`.
- **Commercial licensing is a hard gate** — see §3.
- **Book pages are images** — text layer is for search and TOC mapping only; never
  re-typeset or OCR the formulas into the repo.
- **A tick is a claim** — only check a task after watching the command pass.

---

## 10. File inventory and roles

- `THESIS.md` — why the project exists.
- `SCOPE.md` — ordering and boundaries.
- `README.md` — what it is, how to run it, reader and intake sections.
- `AGENTS.md` — project deltas, outranks the global mandate.
- `DOCS.md` — developer board: `## Active` (mutable) and `## Tasks` (append-only dated).
  Gate recorded there: 40 tests.
- `JOURNAL.md` — append-only decisions. Last entry: `2026-11-27 — bookforge and the study
  surface`. **The learning-store decision is not yet written there.**
- `docs/BRIEF.md` — owner's brief, hands-off.
- `docs/design-reader.md` — Scandinavian + constrained-TODO design record.
- `docs/screenshot-intake.md` — screenshot → claim → verified answer runbook.
- `docs/research/2026-11-27-corpus-sources.md` — primary license research.
- `docs/research/2026-11-27-llm-ready-sources.md` — source discovery research.
- `docs/HANDOFF.md` — this file.
- `apps/api/static/reader.html` — the study surface.
- `apps/api/data/prompts.json` — five tutor system prompts.
- `~/Desktop/math-step-by-step-local/kreyszig/` — local working copy, never committed.

---

## 11. First action for the next agent

Do not start a new adapter or a new document. Do this in order:

1. Read `AGENTS.md`, `DOCS.md`, `JOURNAL.md`, and this file.
2. Start the API on 8788 (§8) and keep the 40-test gate green.
3. Continue with §7 item 3 — the ODE adapter behind `claims.py`, verified by substitution.

Keep the bar: binary truth, smallest correct diff, one concern per commit, evidence on disk,
one fork at the end. No push or PR without explicit owner authorization in that turn.
