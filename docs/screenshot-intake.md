# Screenshot intake runbook

Role: how any screenshot of a math problem becomes a verified answer through the
universal engine. This is the repeatable workflow for owner-supplied screenshots,
including pages of a copyrighted textbook the owner already owns.

## Boundary before anything else

- The Kreyszig PDF is copyrighted. Never download it into the repo, never OCR it into
  the corpus, never commit a page image or transcribed problem as shippable corpus text.
- A screenshot the owner takes of their own copy is a **solve input**, not corpus material.
  Transcribe the claim; keep the image only if the owner asks, outside the shipped corpus.
- The badge comes from a deterministic checker. A vision step may read the image; it never
  verifies the answer. If no checker covers the claim, refusal is the full answer.

## Workflow

1. Owner supplies the image path or pastes the screenshot, and names the topic if known.
2. Agent reads the image with the `read` tool, which renders images.
3. Agent transcribes the problem into a universal claim:
   `domain` + `payload` + `mode` (`clearest` or `fastest`).
   - algebra: `{"domain": "algebra", "payload": {"problem": "..."}}`
   - calculus: `{"domain": "calculus", "payload": {"expression": "...", "kind": "diff|integrate", "variable": "x"}}`
4. Agent verifies by calling `POST /claim` on the local API, or `check()` in `claims.py`.
5. Verified: present the full answer, every step, and `step_count`.
   Refused: present the reason from the engine, never a fabricated or partial answer.
6. If no adapter covers the topic, add a new grammar plus checker behind `claims.py`.
   Never bypass the checker to answer from prose.

## Exact pointers for provenance

Record the claim, not the book page:

`owner screenshot <YYYY-MM-DD> -> domain + payload + engine_version`

A page/bbox pointer into the copyrighted PDF never enters `apps/api/data/problems.json`.

## Honest limit

"Any problem" means any problem expressible in a grammar a checker covers. Today those
are algebra equations and differentiation/integration. ODEs, linear algebra, vector
calculus, Fourier, complex variables, and PDEs are adapter work, not claims the engine
already verifies. An uncovered claim returns `refused` with a reason; that is a full answer,
not a failure of the workflow.

## Verification contract

- Local and free: SymPy only; no paid OCR, no Wolfram, no network model in the answer path.
- Full answers only; no partial streaming.
- Every answer carries `step_count` and a badge from the checker.
