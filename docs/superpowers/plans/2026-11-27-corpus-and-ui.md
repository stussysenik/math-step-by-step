# Corpus and Interactive Surface Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a verified seed problem corpus with dependency links and an interactive, polished surface that shows solved problem chains.

**Architecture:** JSON corpus lives beside the FastAPI app; a corpus loader exposes `/problems`. The Expo screen fetches the list, lets the student pick a problem, and renders one full verified answer plus its prerequisite and next-problem chain. No copyrighted textbook text enters the repo.

**Tech Stack:** FastAPI + pytest, Expo Router + React Native StyleSheet

**Spec:** `THESIS.md`, `SCOPE.md`, `docs/BRIEF.md`

## Global Constraints
- Full answers only; every corpus problem must solve to `badge: verified`
- No copyrighted textbook text or solution-manual OCR in the repo
- Every corpus item carries a source pointer and a license marker
- Four data states in UI: loading, error, empty, content
- Web and native share one screen; no new paid dependency

## Review Focus
- A corpus id pointing to a missing next problem → no broken tap target
- An unsolvable corpus item → test fails before merge, not in the UI
- Slow or failed `/problems` fetch → error state with retry, never a blank library
- Deep link to a problem id → screen opens with that problem solved
- Long topic labels and large system text → controls stay reachable

---

### Task 5: Verified seed corpus and API

**Files:**
- Create: `apps/api/data/problems.json`, `apps/api/src/corpus.py`, `apps/api/tests/test_corpus.py`
- Modify: `apps/api/src/app.py`
- Test: `uv run pytest -q`

**Interfaces:**
- Consumes: `solve()` from `apps/api/src/engine.py`
- Produces: `load_problems() -> list[dict]`, `GET /problems`, `GET /problems/{id}`

- [ ] **Step 1: Write failing tests for corpus coverage, verification, and link integrity**
- [ ] **Step 2: Run them and confirm failure**
- [ ] **Step 3: Add the JSON seed and corpus loader, then wire the routes**
- [ ] **Step 4: Run the suite to green**
- [ ] **Step 5: Commit**

### Task 6: Interactive library and dependency surface

**Files:**
- Create: `apps/app/theme/colors.ts`
- Modify: `apps/app/app/_layout.tsx`, `apps/app/app/index.tsx`, `apps/app/src/api.ts`
- Test: `pnpm typecheck`

**Interfaces:**
- Consumes: `/problems` from Task 5
- Produces: library list, prerequisite chain, next-problem taps, four data states

- [ ] **Step 1: Add typed corpus client and four-state fetch**
- [ ] **Step 2: Style the screen with semantic colors, timeline steps, and dependency chips**
- [ ] **Step 3: Typecheck green and browser-verify the primary flow**
- [ ] **Step 4: Commit**

### Task 7: Gate and proof

**Files:**
- Modify: `DOCS.md`, `JOURNAL.md`, `README.md`
- Test: `pnpm verify`

**Interfaces:**
- Consumes: Tasks 5 and 6
- Produces: green gate, dated journal entry, capture branch screenshots

- [ ] **Step 1: Run `pnpm verify` green**
- [ ] **Step 2: Capture before/after proof on the capture branch**
- [ ] **Step 3: Commit**
