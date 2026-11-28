# Port the Vue surface into Expo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make this repo the single Expo surface carrying every feature recorded in the Vue repo, with the Python engine gaining the two modules the Vue engine added.

**Architecture:** This repo keeps FastAPI as the only backend and Expo Router as the only product surface; the Vue repo is a read-only source of decisions, approved mocks and code to port, never a second runtime. Contracts and design tokens move into framework-free packages, then the four surfaces, the reader tools and the control board are rebuilt in Expo web/native from one source.

**Tech Stack:** Expo SDK 57, React Native 0.86, Expo Router 57, TypeScript 6, pnpm 10, Turborepo, Python 3.12/FastAPI/SymPy, pytest, CSS-free typed tokens.

**Spec:** `docs/BRIEF.md`, `THESIS.md`, `SCOPE.md`, `apps/app/AGENTS.md`, and the approved design records under `~/Desktop/math-step-by-step-vue/docs/mocks/`.

## Context

```mermaid
mindmap
  root((Vue port))
    P0 Foundation
      contracts package
      typed tokens
      SDK 57 docs pinned
    P1 Engine parity
      line maps
      locator
      step decks
    P2 Data and state
      typed API client
      session and theme
      96 feature flags
    P3 Solver and Library
      solver route
      library route
    P4 Reader
      shelf and TOC
      page stage
      pins and study
    P5 Ask and steps
      locate and ask
      step player and decks
      transcript
    P6 Calm and mobile
      tokens applied
      touch and safe area
      settings drawer
    P7 Close boundary
      docs synced
      final gate
      local commit
```

The two repos diverged on 2026-11-27. The Vue repo added a reader, ask/locate/steps, decks, a transcript, a calm design system, mobile responsiveness and an uncommitted control board. The owner chose to keep Expo Router and bring every one of those features here, closing the divergence. No Hono, Vue or Drizzle code lands in this repo: the FastAPI engine already owns the learner folds.

## Global Constraints

- Expo SDK 57 (`apps/app/package.json`: `expo ^57.0.1`, `expo-router ~57.0.2`, `react-native 0.86.3`); read versioned docs before any Expo API call
- Run Expo commands through `npx --yes @expo/agent-cli@latest`; install packages only with `agent-cli install`
- Routes live in `apps/app/app/`; every non-route file lives in `apps/app/src/`; never hand-edit `ios/` or `android/`
- Consult `expo-ui` before choosing a list, sheet, picker, slider, switch, menu or button; `expo-router` for navigation, `expo-design-system` for tokens
- Full answers in one response; two modes `clearest` / `fastest`; every answer carries `step_count`; refusal is a full answer with a reason
- Verification stays local and free; no paid API, no production Wolfram license
- No remote push, PR or reviewer reply without explicit owner authorization in that turn
- Every phase ends `pnpm verify` green (`pytest` + `tsc --noEmit`), a journal entry and one local commit
- Visual phases capture live Expo-web screenshots in `docs/mocks/<date>-<slug>/`; approved Vue mocks are the inherited design record, not new permission
- Top-level `packages/` is approved; new top-level folders still need a fresh yes

## Review Focus

- Missing line maps on an older forged book: `/book/page/{n}/lines` must answer `available: false`, and the reader must offer re-import, not a misaligned overlay
- A bare `y` on an ODE right-hand side: must not be read as a constant; the engine already pins this and the port must not regress it
- A hidden active surface in the control board: URL must still resolve, with a redirect to a visible surface and focus returned to Settings
- Deep link into the reader (`?page=41`): must open that page; a book switch may reset the page, a render may not
- Transcript of a page with control glyphs: must keep the gap without inventing a missing math symbol, and copy must match what is rendered

---

### Task 1: Record the plan and the approved structure

**Files:**
- Create: `docs/superpowers/plans/2026-11-29-port-vue-surface.md` (this file)
- Modify: `DOCS.md`, `JOURNAL.md`, `AGENTS.md`

**Interfaces:**
- Consumes: owner approval of the target structure on 2026-11-29
- Produces: a dated plan path and a recorded `packages/` structure delta every later task cites

- [ ] **Step 1: Append a JOURNAL entry**

Write one dated entry: the decision to close the two-repo divergence, Expo stays the one surface, Vue repo is read-only, one commit per phase, no push.

- [ ] **Step 2: Update the board**

Add the plan path to `## Active` in `DOCS.md`; add a dated `## Tasks` row marked active.

- [ ] **Step 3: Record the structure delta**

Append to `AGENTS.md` deltas: `packages/contracts` holds shared TS types, `packages/design-system` holds framework-free typed tokens, root `DESIGN.md` is the design contract.

- [ ] **Step 4: Commit**

```bash
git add docs/superpowers/plans/2026-11-29-port-vue-surface.md DOCS.md JOURNAL.md AGENTS.md
git commit -m "docs(plan): record vue port"
```

### Task 2: Contracts, tokens and SDK baseline

**Files:**
- Create: `packages/contracts/{package.json,tsconfig.json,src/index.ts}`
- Create: `packages/design-system/{package.json,tsconfig.json,src/index.ts,src/tokens.ts}`, `DESIGN.md`
- Modify: `package.json`, `pnpm-workspace.yaml`, `turbo.json`

**Interfaces:**
- Consumes: `packages/contracts/src/index.ts` and `packages/design-system/src/tokens.css` from the Vue repo (read-only)
- Produces: `contracts` package exporting `SolveResponse`, `Problem`, `EventItem`, `Annotation`, `BookLine`, `BookLines`, `DeckItem`; `design-system` package exporting `space`, `text`, `themes`, `colors(theme)`, `touch`, `radius`

- [ ] **Step 1: Pin the SDK docs**

Run `npx --yes @expo/agent-cli@latest --help`, then `status --json` and `docs:search "AppRouter dark mode colors"`. Record the SDK version and the URL of the page used. Expected: SDK 57 pages, no `latest` doc.

- [ ] **Step 2: Prove the baseline**

Run `pnpm verify`. Expected: exit 0, 68 Python tests, `tsc --noEmit` clean. If red, repair before any port code lands.

- [ ] **Step 3: Port contracts verbatim**

Copy the Vue `packages/contracts/src/index.ts` type exports into `packages/contracts/src/index.ts`; add a `package.json` named `contracts` and a strict `tsconfig.json`. Run `pnpm --filter contracts typecheck`. Expected: exit 0.

- [ ] **Step 4: Port tokens as typed values**

Create `packages/design-system/src/tokens.ts` with one home for values: concrete colors, the `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96` spacing scale, `11 / 12 / 14 / 20 / 28` type sizes, `44px` touch, radii and the calm light/dark paper/ink/accent/verified/refused pairs. Record the OKLCH origin in root `DESIGN.md`; do not keep two value sources. Run `pnpm --filter design-system typecheck`. Expected: exit 0.

- [ ] **Step 5: Wire the workspace and commit**

Add both packages to `pnpm-workspace.yaml` and a `typecheck` task to `turbo.json`; add a root `typecheck` that includes both packages. Run `pnpm verify`. Expected: exit 0. Commit `build(tokens): add contracts and tokens`.

### Task 3: Engine parity — line maps and locator

**Files:**
- Modify: `apps/api/tools/bookforge.py`, `apps/api/src/book.py`, `apps/api/src/books.py`, `apps/api/src/app.py`
- Create: `apps/api/src/locator.py`, `apps/api/tests/test_locator.py`
- Test: `apps/api/tests/test_book.py`, `apps/api/tests/test_app.py`

**Interfaces:**
- Consumes: Vue `apps/engine/src/locator.py` and the `build_lines` function from Vue `apps/engine/tools/bookforge.py`
- Produces: `GET /book/page/{n}/lines`, `GET /book/locate?q=…`; `BookLines.available` false on old books

- [ ] **Step 1: Write the failing tests**

Add tests to `test_book.py` and `test_app.py`: `line_map` returns `available: False` with empty lines when `lines/NNNN.json` is absent; a written map returns normalized `x/y/w/h` and ids `L0001-000`; `/book/locate?q=p%2042` returns a `page` hit.

- [ ] **Step 2: Run them red**

Run `cd apps/api && uv run pytest -q tests/test_book.py tests/test_app.py -k "line or locate"`. Expected: FAIL, `line_map` undefined.

- [ ] **Step 3: Port the modules**

Copy `locator.py` verbatim; add `build_lines(doc, out)` to `bookforge.py` and call it from the forge path; add `line_map` to `book.py`; add `section_count` and the `build_lines` call to `books.py`; add the two routes to `app.py`.

- [ ] **Step 4: Run them green**

Run `pnpm verify`. Expected: exit 0, 69 Python tests including the existing `y' = x*y` regression that proves a bare `y` is never read as a constant; typecheck clean.

- [ ] **Step 5: Commit**

```bash
git add apps/api/src apps/api/tools apps/api/tests
git commit -m "feat(engine): add line maps and locator"
```

### Task 4: Engine parity — step decks

**Files:**
- Create: `apps/api/src/deck.py`, `apps/api/tests/test_deck.py`
- Modify: `apps/api/src/app.py`

**Interfaces:**
- Consumes: Vue `apps/engine/src/deck.py`
- Produces: `GET /book/steps`, `GET /book/steps/{section}`, `POST /book/steps/build`

- [ ] **Step 1: Write the failing test**

`test_deck.py`: an `EXAMPLE n` block with a `Solution` produces one `DeckItem`; two examples on one page do not borrow each other's equation; an unparseable example is a stored refusal with a reason.

- [ ] **Step 2: Run it red**

Run `cd apps/api && uv run pytest -q tests/test_deck.py`. Expected: FAIL, module missing.

- [ ] **Step 3: Port the module and routes**

Copy `deck.py` verbatim; add `deck_build`, `deck_coverage`, `deck_section` imports and the three routes to `app.py`.

- [ ] **Step 4: Run it green**

Run `pnpm verify`. Expected: exit 0, all Python tests green, no TypeScript regression.

- [ ] **Step 5: Commit**

```bash
git add apps/api/src apps/api/tests
git commit -m "feat(engine): add step decks"
```

### Task 5: Typed API client

**Files:**
- Modify: `apps/app/src/api.ts`
- Test: `apps/app/src/api.test.ts` (pure URL/param helpers only)

**Interfaces:**
- Consumes: `contracts` types from Task 2
- Produces: `api` object with `solve`, `check`, `problems`, `prompts`, `books`, `importBook`, `bookMeta`, `bookPage`, `bookSearch`, `bookLines`, `locate`, `deckCoverage`, `deckSection`, `deckBuild`, `pageImage`, `events`, `learnerState`, `learnerContext`, `annotations`

- [ ] **Step 1: Write the failing test**

Assert the built path for a section `1.3`, a locate query with spaces, and `pageImage` with a book id. Expected red before the helper exists.

- [ ] **Step 2: Implement the client**

Keep `EXPO_PUBLIC_API_URL` with the `http://127.0.0.1:8787` default; one `request<T>` helper throws on non-2xx; all 18 methods return typed values from `contracts`. Do not add Hono.

- [ ] **Step 3: Verify**

Run `pnpm typecheck`. Expected: exit 0. Commit `feat(app): type the api client`.

### Task 6: Session, theme and feature flags

**Files:**
- Create: `apps/app/src/session.ts`, `apps/app/src/features.ts`, `apps/app/src/theme/tokens.ts`
- Modify: `apps/app/package.json`

**Interfaces:**
- Consumes: `api.events` from Task 5, `enabled()` guard from `features.ts`
- Produces: `session`, `theme`, `track`, `flushEvents`, `resetSession`; `features`, `surfaceOrder`, `hiddenSurfaces`, `visibleSurfaces`, `enabled`, `toggle`, `moveSurface`, `showSurface`, `resetAll`, `v-feature` equivalent

- [ ] **Step 1: Check the storage API**

Run `npx --yes @expo/agent-cli@latest docs:search "secure store"`. Install the recommended small key/value module with `agent-cli install`; record the version. No direct `npm add`.

- [ ] **Step 2: Port the feature model**

Port the 96 flags, 10 groups, three locked invariants, validation of saved flags/order/hidden, persistence and `enabled`/`toggle`/`moveSurface`/`showSurface`/`resetAll` from Vue `features.ts` into `apps/app/src/features.ts`. Replace the DOM directive with a `<Feature id="…">` component or `useFeature(id)` hook in `apps/app/src/components/feature.tsx`.

- [ ] **Step 3: Port session and theme**

Port the append-only event queue, 500ms flush, 20-event trigger, `flushEvents`, `resetSession`, session-id and theme persistence; use the storage module from Step 1 and `Appearance.getColorScheme()` for the initial theme instead of `matchMedia`.

- [ ] **Step 4: Verify**

Add a pure test for saved-state validation and event queue ordering; run `pnpm typecheck` and `pnpm test`. Expected: exit 0. Commit `feat(app): add session and flags`.

### Task 7: Solver route

**Files:**
- Modify: `apps/app/app/index.tsx`, `apps/app/src/components/answer-view.tsx`, `apps/app/src/components/dependency-chain.tsx`, `apps/app/src/components/problem-library.tsx`
- Create: `apps/app/src/views/solver-view.tsx`

**Interfaces:**
- Consumes: `api.solve`, `api.problems`, `theme tokens`, `useFeature`
- Produces: the solver surface with modes, busy state, badge + count, refusal reason, show-all steps, check answer, empty/error states and provenance

- [ ] **Step 1: Split the route from the view**

Move the current body of `app/index.tsx` into `src/views/solver-view.tsx`; keep `index.tsx` as a thin route that renders `<SolverView />`. Run `pnpm typecheck`. Expected: exit 0.

- [ ] **Step 2: Add the missing states**

Add `check` via `api.check`, a `Show all steps` control, a refusal card with reason, a busy state and an honest empty state. Guard optional regions with `useFeature("solver-…")` ids from Task 6.

- [ ] **Step 3: Verify visually**

Run `pnpm dev:web` and capture `docs/mocks/2026-11-29-expo-solver/{light.png,dark.png}`; solve `3*x + 5 = 11` and confirm `2`, 4 verified steps. Console clean.

- [ ] **Step 4: Commit**

Commit `feat(app): rebuild the solver surface`.

### Task 8: Library route

**Files:**
- Create: `apps/app/app/library.tsx`, `apps/app/src/views/library-view.tsx`
- Modify: `apps/app/app/_layout.tsx`

**Interfaces:**
- Consumes: `api.problems`, `api.check`, `Problem` from contracts
- Produces: `/library` with text filter, topic filter, rows, concept tags, source and license, state rail and honest corpus states

- [ ] **Step 1: Write the view**

Build `LibraryView` with the four states from the current `ProblemLibrary` component plus the Vue filters and source/license line. Keep FlatList for the problem rows; no `@expo/ui` `List` (it renders grouped rows, not a virtualized list).

- [ ] **Step 2: Add the route and nav**

Add `app/library.tsx` and a `_layout` Stack screen; link from the solver header. Run `pnpm typecheck`.

- [ ] **Step 3: Verify visually**

Capture `docs/mocks/2026-11-29-expo-library/{light.png,dark.png}` from the live web surface; confirm filter and deep link. Commit `feat(app): add library surface`.

### Task 9: Reader shell

**Files:**
- Create: `apps/app/app/reader.tsx`, `apps/app/src/views/reader-view.tsx`, `apps/app/src/components/reader/{shelf.tsx,toc.tsx,pager.tsx,page-stage.tsx}`
- Modify: `apps/app/app/_layout.tsx`, `apps/api/src/books.py`

**Interfaces:**
- Consumes: `api.books`, `api.bookMeta`, `api.bookPage`, `api.bookSearch`, `api.pageImage`, `api.importBook`
- Produces: `/reader` with shelf + book switch, PDF import, TOC, search, pager, zoom, deep link `?page=N`, page image with text fallback, honest states

- [ ] **Step 1: Consult the leaf skills**

Load `expo-router` and `expo-ui`; read versioned docs for `useLocalSearchParams`, image display and file import. Record the URLs in the phase journal note.

- [ ] **Step 2: Build the shell**

Implement the shelf, TOC, pager and stage from the approved reader mock; `openBook(id)` is the only handler that resets `page`, so `?page=41` survives a render. Serve page images through `api.pageImage`.

- [ ] **Step 3: Verify**

Run `pnpm verify`; replay `/reader?page=41` with `BOOKFORGE_DIR` set to the local book. Expected: HTTP 200, page 41 shown, console clean. Capture two-theme screenshots.

- [ ] **Step 4: Commit**

Commit `feat(app): add reader shell`.

### Task 10: Reader study and pins

**Files:**
- Create: `apps/app/src/components/reader/{pin-layer.tsx,study-panel.tsx,tutor-panel.tsx,progress-panel.tsx}`
- Modify: `apps/app/src/views/reader-view.tsx`, `apps/app/src/session.ts`

**Interfaces:**
- Consumes: `api.annotations`, `api.learnerState`, `api.learnerContext`, `api.problems`, `api.solve`, `track`, `flushEvents`
- Produces: pin layer with spot create/delete and note edit, Study/Section problems, Tutor prompts, Progress packet, one-click solve, graded own answers

- [ ] **Step 1: Flush before folding**

Make the reader call `flushEvents()` before `learnerContext()` so a fresh solve/reveal appears in Progress. Add a test that a queued event is present in the returned packet.

- [ ] **Step 2: Build the panels**

Port the fold of append-only events: annotations from `spot_create`/`note_edit`/`solve`/`spot_delete`; weak pages folded one row per page with the strongest reason; counts derived at read time. `localStorage` cache becomes the storage module from Task 6.

- [ ] **Step 3: Verify**

Browser run: pin a spot, solve `y' + y = x`, reveal, check own answer, clear storage, reload and confirm the spot and its answer survive. Capture screenshots. Commit `feat(app): add reader study`.

### Task 11: Ask, locate, steps and decks

**Files:**
- Create: `apps/app/src/components/reader/{locate-bar.tsx,ask-composer.tsx,step-player.tsx,deck-panel.tsx}`
- Modify: `apps/app/src/views/reader-view.tsx`, `apps/app/src/api.ts`

**Interfaces:**
- Consumes: `api.bookLines`, `api.locate`, `api.deckCoverage`, `api.deckSection`, `api.deckBuild`
- Produces: line drag selection, locate hits with rings, composer with quote and intents, 3/4 step player, lazy per-section decks, manual `Build book`, honest refusals

- [ ] **Step 1: Wire the readers**

Use `api.bookLines` for normalized boxes; when `available: false` show the PDF re-import offer. Ring the exact line on hit click; clear the ring on page load.

- [ ] **Step 2: Build the panels**

Port `locating` as one ref driving both the locate bar and the ask composer; `solve()` returns `SolveResponse | null` so the composer can open the player. Deck loads lazily by section.

- [ ] **Step 3: Verify**

Replay `/reader?page=42`: lines 200, locate 200, deck 200, build 200. Capture light/dark screenshots of hit, composer, player and deck. Commit `feat(app): add ask and decks`.

### Task 12: Transcript and show on page

**Files:**
- Create: `apps/app/src/lib/transcript.ts`, `apps/app/src/lib/transcript.test.ts`, `apps/app/src/components/reader/transcript-view.tsx`
- Modify: `apps/app/src/views/reader-view.tsx`

**Interfaces:**
- Consumes: `BookLine[]`, `Annotation[]` from contracts
- Produces: `buildTranscript`, `transcriptToText`, `Page | Transcript` segment, `SOURCE`/`NOTE` roles, `Copy transcript`, `↗` refs that jump to the printed line

- [ ] **Step 1: Write the pure tests red**

Port the 8 Vue transcript tests against real page-42 line data. Expected red before `buildTranscript` exists.

- [ ] **Step 2: Port the pure module**

Copy `lib/transcript.ts` logic unchanged; it imports `Annotation` and `BookLine` from `contracts`. Run the tests green.

- [ ] **Step 3: Wire the view**

Add the segment, counts, copy with the clipboard module approved by versioned docs, hover/focus-only `↗`, `flashRing` and scroll reset on `nextTick` equivalent. `NOTE` refs stay plain text.

- [ ] **Step 4: Verify and commit**

Run `pnpm verify`; replay page 42 transcript, assert `SOURCE 24 · NOTE 0` and `Copied`. Capture both themes. Commit `feat(app): add reader transcript`.

### Task 13: Calm shell and mobile

**Files:**
- Create: `apps/app/src/theme/{tokens.ts,provider.tsx}`
- Modify: `apps/app/app/_layout.tsx`, all four views

**Interfaces:**
- Consumes: design-system tokens from Task 2, `theme` from Task 6
- Produces: neutral hue-250 paper/ink, one accent, hairlines, 30/60/10 solver, one primary action per surface, 44px coarse-pointer targets, 480px compaction, safe-area insets, reduced motion

- [ ] **Step 1: Apply tokens**

Replace `theme/colors.ts` usages with `design-system` tokens; keep platform semantic colors only where a native control needs them. Dark is a variant of the same token set.

- [ ] **Step 2: Responsive pass**

Apply the Vue mobile rules at 320/375/414/480/720/1080/1180/1440; focus return, touch minimums, folio nowrap and safe-area insets. Run `expo-doctor` via agent-cli.

- [ ] **Step 3: Verify visually**

Capture both themes at 320 and 1440 for all four routes; assert zero overflow and zero sub-44px targets. Commit `style(app): adopt calm shell`.

### Task 14: Control board

**Files:**
- Create: `apps/app/app/settings.tsx`, `apps/app/src/views/settings-view.tsx`, `apps/app/src/components/settings-panel.tsx`
- Modify: `apps/app/app/_layout.tsx`, all four views

**Interfaces:**
- Consumes: `features.ts` from Task 6
- Produces: one settings surface with filter, 10 grouped switches, three locked invariants, surface reorder/hide, `Restore defaults`, real persisted state in DOM, handlers and storage

- [ ] **Step 1: Build the panel**

Port the approved 96-switch panel; the entry control sits beside the theme tool and always carries the noun `Settings`. On native present via an expo-router modal route; on web keep the right-aligned drawer.

- [ ] **Step 2: Wire the handlers**

Every toggle must guard a real handler or region. Locked invariants cannot switch off. Hidden active surface redirects and returns focus. No "feels off" toggle.

- [ ] **Step 3: Verify**

Test chain: hide Library, hide active Study, reorder Solver, reduced motion on, events off, `Restore defaults`, Escape/close and focus return. Capture light/dark/mobile proof; console clean. Commit `feat(app): add control board`.

### Task 15: Close the boundary

**Files:**
- Modify: `README.md`, `DOCS.md`, `JOURNAL.md`, `SCOPE.md`, `THESIS.md`, `AGENTS.md`

**Interfaces:**
- Consumes: all phase results
- Produces: one documented canonical repo, local tip committed, nothing pushed

- [ ] **Step 1: Sync the views**

README run table and layout match the new tree; DOCS `## Active` carries the port result; SCOPE marks the feature set shipped; THESIS records that Expo remains the one surface; AGENTS deltas list the new packages and the Vue repo as read-only source.

- [ ] **Step 2: Append the journal entry**

Record what landed phase by phase, what was rejected (Hono, Vue, Drizzle, push), the visual proof paths and the final gate output.

- [ ] **Step 3: Final gate**

Run `pnpm verify` and `git status --short`. Expected: exit 0, clean tree, local commit only. Commit `docs(repo): close vue boundary`.

- [ ] **Step 4: Fork**

Read back the local tip with `git log -1 --oneline`. Do not push, open a PR or reply to reviewers without explicit owner authorization in that turn.
