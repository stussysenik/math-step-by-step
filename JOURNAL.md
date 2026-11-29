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

## 2026-11-27 — universal intake and screenshots
- Owner ask: solve any problem from the Kreyszig PDF, and work from any screenshot of it
- Decision: `claims.py` is the universal seam — `{domain, payload, mode}` routes to a checker; response keeps steps, step_count, badge, full refusal
- Decision: calculus is the second adapter (diff/integrate), cross-checked with the inverse operation; constant-of-integration handled by checking the residual is constant
- Decision: screenshot workflow lives in `docs/screenshot-intake.md` — agent reads image, transcribes a claim, engine verifies
- Decision: vision may read an image but never verifies the answer; badge always comes from a deterministic checker
- Rejected: downloading or OCR-ing the copyrighted Kreyszig PDF into the repo or corpus
- Rejected: treating "any problem" as already covered — only algebra and calculus have checkers today; uncovered claims refuse with a reason
- Evidence: `pnpm verify` green — 29 Python tests, strict TypeScript clean
- Process cleanup verified: `pnpm dev` exited 143, Expo web port 8085 has no listener, our uvicorn process is gone
- Port 8787 is held by an unrelated `bun` app (`gemini:gemini-3.5-flash-lite`, turso) — left untouched

## 2026-11-27 — bookforge and the study surface
- Owner ask: keep a legible, ordered working copy of the Kreyszig PDF, then build the universal self-learning and tutoring GUI
- Decision: the PDF is the source of truth; formulas are vector drawings, so pages render at 150 DPI instead of being re-typeset
- Decision: `tools/bookforge.py` forges `book.json` (223 TOC entries, page ranges, page text) plus 1283 page images
- Decision: the working copy lives at `~/Desktop/math-step-by-step-local/kreyszig/` (155 MB), outside git; `.gitignore` also blocks `local/` and `*.pdf`
- Decision: the reader is `apps/api/static/reader.html` — TOC, search, page jump, zoom, verified solver, tutor prompts in one surface
- Decision: `apps/api/data/prompts.json` holds five original tutor modes; every prompt names the engine as the answer key and forbids recomputation
- Decision: prompts shape explanation only; the badge still comes from the deterministic checker
- Rejected: committing the book or its page images; rejected copying prompt text from the GPL-3.0 system-prompts repo — only its registry idea transferred
- Evidence: 33 Python tests green, strict TypeScript clean; browser proof of page 28, equation solve (4 steps, answer 2), derivative solve (`2*x`), tutor prompt fill, no console errors after the favicon fix
- Note: the named `constrained-todo` and `scandinavian design` skills are not installed; principles applied directly in `docs/design-reader.md`
- Note: port 8787 is occupied by an unrelated bun app, so the reader was verified on 8788

## 2026-11-27 — learning store and the study proof
- Owner ask: track what the reader paid attention to, and keep the whole thing universal
- Decision: the learning log is append-only SQLite; learner state and the tutor packet are derived at read time, so the log is the only source of truth
- Decision: the reader flushes its event queue before reading the packet — the browser showed a fresh solve and reveal missing from Progress
- Decision: `^` normalizes to `**` at the single `validate_expression` boundary; a typed quadratic was refused as "unsafe expression"
- Decision: weak pages fold to one row per page, strongest reason wins; a page listed twice is noise
- Evidence: browser run on 8788 — spot at relative page coordinates, verified quadratic `x^2 - 5*x + 6 = 0` in 4 steps to `2, 3`, drill gate then reveal, packet showing `2 verified, 1 refused · reveals: 3 · spots: 3`, spot and note surviving a reload
- Evidence: `pnpm verify` green — 40 Python tests, strict TypeScript clean
- Note: the browser panel delivered no pointer input (document hidden), so handlers were driven with DOM events on the same elements; layout was checked from screenshots

## 2026-11-27 — the shelf and the margin
- Owner ask: a universal reader for any book, annotations, specialised on college math
- Decision: a book is one folder on a shelf (`apps/api/data/library`, gitignored) resolved by id; `BOOKFORGE_DIR` is listed as one more book instead of the only one
- Decision: `POST /books/import` forges a working copy from raw PDF bytes; the reader uploads the picked file and the PDF never enters the repo
- Decision: annotations stay a fold of the append-only log — `spot_create`, `note_edit`, `solve` carrying `spot`, `spot_delete`; no second table and no mutable projection
- Decision: the server fold is the truth and `localStorage` is a write-through cache; a cleared browser re-reads its marginalia, and a spot whose event never reached the server is kept rather than dropped
- Rejected: a multipart upload plus `python-multipart` for one file — a raw request body needs no new dependency
- Rejected: a durable `annotations` table — derived state already has one home, the log
- Evidence: `pnpm verify` green — 54 Python tests, strict TypeScript clean; reader script parses (24,406 bytes)
- Defects the gate caught: solve events lost the spot link in the fold, so a solved spot forgot its answer; an unknown book id on an empty shelf answered 503 instead of 404

## 2026-11-27 — first order, checked by substitution
- Owner ask: specialise the universal reader on college math, not just algebra
- Decision: the ODE adapter isolates `y'` first, so `y' = f(x, y)` and `y' + p(x)y = q(x)` arrive as one grammar
- Decision: `checkodesol` substitution is the badge; a solution that does not reduce to zero refuses the whole answer with a reason and zero steps
- Decision: separable means every factor of `separatevars` touches one variable — the bare call called the linear `x - y` separable
- Decision: `yp` joins the expression whitelist as the one internal token for the derivative; no second parser and no regex evaluator
- Rejected: a `/ode` route — `/claim` already takes any domain, and a route per domain multiplies the seam
- Defect the smoke run caught: `dsolve` read the bare symbol `y` on the right-hand side as a constant, so `y' = x*y` "verified" `C1 + x**2*y/2`; the slope now substitutes `y(x)` before solving and the test pins that no bare `y` survives the answer
- Evidence: `pnpm verify` green — 54 Python tests; `y' = x*y` → `C1*exp(x**2/2)`, `y' + y = x` → `C1*exp(-x) + x - 1`, `dy/dx = 2*x` → `C1 + x**2`

## 2026-11-27 — the shelf reads its own names
- Defect the browser pass caught: Kreyszig's PDF metadata title is `fendpaper.qxd`, so the book selector and the tab title showed a layout file name
- Decision: a shelf title that looks like a file name falls back to the folder id, and `/book/meta` reads the shelf title instead of the raw index
- Evidence: `pnpm verify` green — 55 Python tests; `/books` and `/book/meta` both report `Kreyszig`
- Evidence: browser pass on 8788 — the selector lists `Kreyszig` and `fixture-linear-algebra`; a pinned spot solved `y' + y = x` to `C1*exp(-x) + x - 1` in 4 verified steps; clearing `localStorage` and reloading restored the spot, its note and its answer from `/annotations`; the fixture book opened with its own 3-page TOC and none of the Kreyszig spots

## 2026-11-27 — practice beside the page
- Owner correction: the reader looked finished but solved nothing — the authored corpus was unreachable from it and nothing graded the owner's own work
- Decision: every corpus item carries a book `section`, and `/problems?section=1.3` feeds a practice list in the Study rail for the section the open page belongs to, one click per problem
- Decision: `POST /check` grades by substitution — algebra values must zero the equation and account for every root, an ODE answer must differentiate into the slope; string match is never the verdict
- Decision: `check` is a logged verb, so the packet carries `Own answers: 1 correct of 2 checked` and Progress shows both counts
- Rejected: decoding the book's exercise formulas from the text layer — the font stream is scrambled (`y ␃ x2>4`), and a mis-read equation would ship a confidently wrong answer
- Defect the corpus gate caught: `_sympify_side` bound `sin`, `cos`, `exp` and `pi` to plain symbols, so trigonometric slopes were unreadable in algebra, calculus and ODE alike
- Evidence: `pnpm verify` green — 68 Python tests, strict TypeScript clean; browser run on 8788 — Practice 1.1 lists 3 problems, `y' = cos(x)` solved in 4 steps to `C1 + sin(x)`, `2*x` answered "does not reproduce the slope", `C1 + sin(x)` answered Correct, Progress shows `1 your correct` / `2 your tries`
2026-11-27 — desktop sync: local work pushed to remote; tip verified against remote ref

## 2026-11-27 — remote pickup
- Owner ask: push everything so another machine can pick the work up
- Decision: commit `IDEA2.md`, a chat scratch note, at owner request; all tracked branches were already at remote tips before this change
- Evidence: `git push --all` exit 0; main tip re-read with `git ls-remote origin refs/heads/main`

## 2026-11-27 — DevTools needs no native build
- Owner ask: get React Native DevTools and the visual element inspector working in the Expo app
- Decision: run the app in Expo Go — DevTools, the element inspector and the Components tab are built in; `expo-dev-client` buys nothing because the app imports no custom native modules
- Decision: reverted the whole detour — dev-client, generated `ios/`, eslint tooling and reanimated/worklets pins; tree is clean and the original manifest passes `expo install --check`
- Evidence: local Expo docs — press `J` in the Expo terminal to open DevTools, dev menu has "Toggle element inspector", Components tab inspects props and styles; `agent-cli status` reports `expo go compatible`
- Gap: Expo Go download held ~80 KB/s and was abandoned at 49 MB, so no live inspector capture; open the app in Expo Go and press `J` to confirm
- FYI: port 8787 is held by `reminder-wall-monorepo`'s API, so this project's `dev:api` cannot bind there until that process stops

## 2026-11-27 — DevTools connected, setup written
- Owner ask: open the app with React Native DevTools and write the setup down as markdown
- Decision: Expo Go 57.0.9 on the booted simulator; no native build, no `expo-dev-client`, no cloud credit
- Defect the socket trace caught: Expo builds `serverBaseUrl` as `http://127.0.0.1:8085`, so a frontend opened from `localhost` upgrades then gets terminated — `DevTools is disconnected / WebSocket disconnected`
- Decision: open the frontend from `http://127.0.0.1:8085/debugger-frontend/…`; the `ws=` parameter may stay on `localhost`
- Defect the CDP capture caught: Expo's web service worker serves app HTML for the frontend route in a reused Chrome profile — use a profile that never loaded the web app
- Defect the target list caught: every app reload increments `page=N`; re-read `/json/list` and reopen the URL after a reload
- Evidence: CDP `Page.captureScreenshot` and DOM read show title `Expo (agent-cli d525758b) - React Native DevTools`, banner `React Native: 0.86.2`, console `Debugger integration: iOS Bridgeless (RCTHost)`, no disconnect dialog; capture at `docs/screenshots/rn-devtools-connected.png`
- Evidence: web DevTools restored in a separate Chrome profile — CDP lists both `DevTools - localhost:8085/` and the `math-step-by-step` page; `http://localhost:8085/` returns 200
- Home: `docs/devtools-setup.md` owns the commands, host rules and troubleshooting; README and `DOCS.md` point to it

## 2026-11-27 — Pushed DevTools docs
- Owner ask: push everything to the remote
- Decision: committed `docs(devtools): document devtools setup` on `main`; pushed to `origin/main` and re-read the tip with `git ls-remote`
- Defect the pre-push hook caught: `npm test` failed because `apps/api/.venv` held only runtime deps — `pytest` was missing
- Fix: `cd apps/api && uv sync --extra dev`; `pnpm verify` green — 68 tests, strict TypeScript clean; push passed on retry
## 2026-11-29 — close the vue boundary
- Owner ask: close the boundary and implement the Vue repo's features here, in phases
- Decision: Expo Router stays the one product surface; the Vue repo is a read-only source of recorded decisions, approved mocks and code to port
- Decision: no Hono, Vue or Drizzle code lands here — FastAPI already owns the learner folds
- Decision: `packages/contracts` and `packages/design-system` are added; design tokens become typed TS values because CSS custom properties do not apply in React Native
- Decision: one local commit per phase; no push, PR or reviewer reply without owner yes in that turn
- Plan: `docs/superpowers/plans/2026-11-29-port-vue-surface.md`; eight phases 0–7
- Source repos: `~/Desktop/math-step-by-step-vue` (read-only), `~/Desktop/math-step-by-step` (canonical)

## 2026-11-29 — phases 0–2 landed
- Evidence: `pnpm verify` green, 68 → 69 Python tests, three strict typechecks
- Decision: contracts and tokens are framework-free TS packages; OKLCH origin recorded in `DESIGN.md`, hex values have one home in `tokens.ts`
- Decision: two Python modules (`locator.py`, `deck.py`) and five routes ported verbatim; `bookforge.build_lines` writes 1283 page maps into the local book
- Decision: FastAPI stays the only backend — Hono, Drizzle and Turso were not ported
- Evidence: `git` commits `20c9b9f`, `c0209d2`, `8ee61b6`, `d043563`, `c433b66`

## 2026-11-29 — reader and tools landed
- Decision: reader tabs are Page / Transcript / Study / Steps / Deck / Tutor / Progress / Spots; one `locating` ref drives locate and ask
- Decision: pins, notes and solves stay folds of the append-only event log; `flushEvents()` runs before re-reading the learner packet
- Decision: `buildTranscript` is pure over line maps, never flat page text; control glyphs become spaces, missing maths is never invented
- Evidence: live replay with `BOOKFORGE_DIR` on 8790 and Expo web on 8085 — page 42 renders, transcript `SOURCE 24 · NOTE 0`, step player `1/4`, 57 deck sections
- Evidence: commit `ce3e02e`

## 2026-11-29 — control board and live defects
- Defect browser pass caught: `Link asChild` with an array style crashed Expo Router on `/`; fixed with `StyleSheet.flatten` in `surface-nav.tsx`
- Defect interaction pass caught: `expo-secure-store` has no web implementation, so toggles threw `setValueWithKeyAsync is not a function`; added a typed `src/lib/storage.ts` boundary — keychain on native, localStorage on web
- Decision: `Settings` is one modal route with 96 real switches, three locked invariants, surface reorder/hide and Restore defaults; hiding Library removed `Find` from the nav and Restore defaults brought it back
- Evidence: `docs/mocks/2026-11-29-expo-port/` — five surfaces in light and dark, transcript, steps, deck, 390px mobile; console clean (info/log only), 390px overflow 0, no target under 44px
- Defect server log caught: `api.annotations` and `api.deckSection` appended `&book=…` with no leading `?`, so the engine read `book` as part of the session/section path — replay proved `200` only after the fix; `withBook()` now chooses `?` or `&` from the path
- Rejected: pushing, PR or reviewer reply — publishing stays owner-gated; this change commits locally

## 2026-11-29 — accessibility and colour sweep
- Evidence: WCAG ratios computed before editing — `inkTertiary` was 3.47:1 on light paper, 3.56:1 on light surface and 4.08:1 on dark surface; input and chip borders were 1.27–1.48:1
- Decision: `inkTertiary` darkened to `#6a6f74` / lightened to `#94999e`; new `controlBorder` token clears 3:1 on paper, surface and accentSoft in both themes; `hairline` stays decorative only
- Decision: deleted `apps/app/theme/colors.ts`; the four solver components now read the live `colors(useTheme())` palette, so web and native follow the same in-app choice
- Defect browser pass caught: Expo Router's header painted `DefaultTheme.colors.background` (`rgb(242,242,242)`) over dark-theme ink at 2.07:1; a token-built `ThemeProvider` now drives background, card, text, border, primary and notification
- Defect browser pass caught: `@expo/ui` has no `[data-theme='light']` rule, so white switch labels stayed on light paper when the OS prefers dark; the root document theme is now pinned to the in-app choice
- Defect browser pass caught: Library topic chips were 22px tall; `minHeight: touch` brings them to 44px
- Decision: page-scan line hotspots stay below 44px by the WCAG 2.5.8 essential exception — they mirror printed lines and larger targets select the wrong line
- Evidence: live DOM sweep of five surfaces × two themes — unnamed controls 0, text below 4.5:1 0, non-essential sub-44px targets 0, overflow 0; `pnpm verify` exit 0, 69 tests, three strict typechecks, browser console clean
- Evidence: commits `a1ccb45`, `eebf3a8`, `031547d`, and the shell theme fix in this change

## 2026-11-29 — published the port
- Owner ask: push everything to the remote and document it in markdown
- Defect: first push rejected — remote held two 2026-11-27 DevTools doc commits (`84982fd`, `8fabfa1`) absent locally
- Decision: merged `origin/main` instead of rebasing — rebasing would rewrite the 13 SHAs the ledger cites; the `JOURNAL.md` conflict was resolved chronologically, keeping both sides
- Evidence: `pnpm verify` exit 0 after the merge; `git push origin main` accepted `8fabfa1..4a13d47`; `git ls-remote origin refs/heads/main` re-read `4a13d47`, equal to local `HEAD`
- Outcome: 14 commits published to `origin/main` — the eight port phases, the accessibility sweep, and the DevTools docs merge; no PR or reviewer reply
