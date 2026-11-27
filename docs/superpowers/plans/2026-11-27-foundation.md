# Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up the `math-step-by-step` monorepo with a FastAPI verification core and one Expo web/native surface that returns a full, step-counted answer.

**Architecture:** Python FastAPI owns all computation behind an OpenAPI contract; Expo Router is a renderer only. The engine returns complete claim chains in one response with `clearest` and `fastest` modes, never partial or streamed prose.

**Tech Stack:** pnpm + Turborepo, FastAPI + SymPy + pytest, Expo SDK + Expo Router + TypeScript

**Spec:** `THESIS.md`, `SCOPE.md`, `docs/BRIEF.md`

## Global Constraints
- Free and local tooling only; no paid API or production license
- LLM is never in the verification path
- Full answers only — no streaming partial prose
- Two explanation modes: `clearest` and `fastest`; every answer carries `step_count`
- Refusal is a valid full answer; never render an unverified step
- Web and native come from one Expo source
- No remote push or PR without explicit owner yes

## Review Focus
- Empty input → refuse with a reason, never a blank answer
- Unsafe expression with imports or attributes → reject before eval
- Multi-symbol expression with no target → refuse instead of guessing a variable
- `fastest` must have step_count <= `clearest` on the same problem
- Unknown mode → 422, never a silent fallback to `clearest`

---

### Task 1: Repo foundation and owner brief

**Files:**
- Create: `docs/BRIEF.md`, `THESIS.md`, `SCOPE.md`, `AGENTS.md`, `DOCS.md`, `JOURNAL.md`, `README.md`
- Test: `git log -1`

**Interfaces:**
- Produces: the ledger and thesis docs every later task cites

- [x] **Step 1: Initialize git on `main` and stage the owner brief**
- [x] **Step 2: Write `docs/BRIEF.md` with the verbatim prompt and session id**
- [x] **Step 3: Write `AGENTS.md`, `DOCS.md`, `JOURNAL.md`, `README.md`**
- [ ] **Step 4: Verify with `git status --short` and commit**

### Task 2: Verification core with full answers

**Files:**
- Create: `apps/api/pyproject.toml`, `apps/api/src/engine.py`, `apps/api/src/app.py`, `apps/api/tests/test_engine.py`, `apps/api/tests/test_app.py`
- Test: `uv run --directory apps/api pytest -q`

**Interfaces:**
- Consumes: `docs/BRIEF.md` mode and step-count rules
- Produces: `solve(problem: str, mode: str) -> dict` returning `{answer, steps, step_count, mode, badge}` or `{badge: "refused", reason}`

- [ ] **Step 1: Write failing tests for refusal, whitelist, modes, and full-answer shape**
- [ ] **Step 2: Run them and confirm failure**
- [ ] **Step 3: Implement `validate_expression`, `solve`, and the FastAPI route**
- [ ] **Step 4: Run the suite to green**
- [ ] **Step 5: Commit**

### Task 3: Expo renderer vertical slice

**Files:**
- Create: `apps/app/package.json`, `app.json`, `tsconfig.json`, `app/_layout.tsx`, `app/index.tsx`, `src/api.ts`
- Test: `pnpm --dir apps/app typecheck`

**Interfaces:**
- Consumes: `/solve` contract from Task 2
- Produces: one screen that submits a problem, renders all steps at once, shows badge and step_count

- [ ] **Step 1: Create the Expo Router app and typed API client**
- [ ] **Step 2: Render full answer, badge, step_count, and refusal**
- [ ] **Step 3: Typecheck green**
- [ ] **Step 4: Commit**

### Task 4: Surface commands and verification gate

**Files:**
- Create: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `.gitignore`, `.github/workflows/ci.yml`
- Modify: `README.md`
- Test: `pnpm verify`

**Interfaces:**
- Consumes: Tasks 2 and 3
- Produces: `dev`, `dev:api`, `dev:web`, `dev:app`, `test`, `verify`

- [ ] **Step 1: Wire root scripts and CI**
- [ ] **Step 2: Run `pnpm verify` green**
- [ ] **Step 3: Commit**
