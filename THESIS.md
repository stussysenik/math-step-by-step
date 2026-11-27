# Thesis

**A verified math companion for undergraduates and graduates: it turns open textbooks, lecture notes, and the student's own scans into exact, proof-gated steps — one Expo surface on web and native.**

## North Star
- Core: multi-modal input → verified claim chain → step rendering with a badge and an exact source pointer
- User: a student working through an MIT-OCW-style course and 3–4x homework per chapter
- Value: a step they can trust before it renders, with the engine that proved it and the page it came from
- 20% that survives an 80% cut: input → verification gate → badge, on one cross-platform surface

## Boundaries
- Never render an unverified step; the LLM never sits in the verification path
- Never ingest a source without a checkable license and attribution
- No paid APIs or production licenses in v1; Wolfram and other dev-only engines stay out
- No generic chat, no proof-based scope, no word problems — honest refusal is a feature
- No device-side computation and no web-only throwaway

## Universal engine
The engine is domain-agnostic: claims in, checks out, proof badge out. Mathematics, layout,
typography, and engineering domains are grammars and verifier adapters swapped behind one
seam. The current algebra `/solve` path is the first adapter, not the engine's boundary. Adding
a domain means adding a grammar and a checker, never rewriting the pipeline. Source:
`math/openspec/changes/math-engine-core/proposal.md` on `stussysenik`.

## Math 2.0
Terence Tao's Math 2.0 direction is the load-bearing reference: mathematics becomes formal,
machine-checkable, and assembled with AI assistance rather than trusted on prose. In this
product that means Lean 4 / mathlib is the proof tier, CAS is the render gate, and the badge
is a certificate — not a confidence score.

## Coherence Check
Every spec, task, and PR must trace back to this thesis. Work that does not serve the verified
step plus its pointer is scope creep, however useful it looks.
