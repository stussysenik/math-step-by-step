# LLM-ready textbook sources — owner list and repo decision

Role: record of the source categories the owner named on 2026-11-27. License verdicts come from
`2026-11-27-corpus-sources.md`, which cites primary pages. Nothing here is a license grant; each
ingest re-checks the source page at fetch time.

| Source category | Named examples | Format | Repo decision | Pointer at ingest | Evidence |
| --- | --- | --- | --- | --- | --- |
| GitHub open-source textbooks | `Calculus-LaTeX`, `Linear-Algebra-LaTeX` (search patterns, not verified repos) | `.tex`, `.md` raw source | **Conditional** — license is per repository; no repo is ingested until its LICENSE and attribution are checked | repo URL + commit SHA + file path + line range | per-repo LICENSE |
| Mathematics LibreTexts | Differential Equations for Engineers and hundreds of books | Clean HTML with MathJax, per-page PDF | **Conditional** — only pages with declared CC BY / CC BY-SA; skip undeclared and NC-SA for a paid product | Page ID + URL + hidden `license:` tag + `source@` URL | LibreTexts terms and licensing page |
| Engineering LibreTexts | signals, systems, applied engineering math | Clean modular HTML | **Conditional** — same per-page license rule | Page ID + URL + `license:` tag | LibreTexts terms |
| OpenStax | Calculus Vol 1–3, Differential Equations, Statistics | Web text + PDF | **Blocked** — explicit ban on LLM ingestion without written permission | not ingested until permission | Calculus Vol 2 preface |
| AIM approved textbooks | linear algebra, abstract algebra, numerical analysis, ODE | Author sites, often `.tex` | **Candidate** — verify each book's license and source files at ingest | author URL + LICENSE + file path | AIM approved-textbooks list |
| Open Textbook Library | faculty-reviewed pure and applied math | PDF + web | **Candidate** — license is per book; filter to CC BY / public domain | book URL + license field + page | OTL book records |
| Kreyszig and solution manuals | Advanced Engineering Mathematics | Commercial PDF | **Rejected** — all rights reserved, reference only | private chapter/section for human lookup, never a corpus pointer | Wiley front matter |
| Mathpix / Marker / Nougat | conversion tools | `.mmd`, Markdown + LaTeX | **Tooling only** — Marker and Nougat are free and local; Mathpix is paid and never a dependency | source PDF hash + page + bbox | tool docs |

## Rules for ingestion
- Copy only text whose license permits the product's use. Non-commercial CC BY-NC-SA material
  (MIT OCW, many LibreTexts pages) cannot ship in a product sold to students without permission.
- Prefer raw `.tex` / `.md` source over PDF OCR; it avoids equation scrambling and keeps exact
  line pointers.
- Record source URL, license string, fetch date, and the exact evidence sentence with every unit.
- Every unit must pass the engine gate before it becomes a solved problem.
- No `llms.txt` index exists at any investigated domain; discovery uses human-facing pages.

## Open owner decision
The product is intended for sale to college students. That conflicts with CC BY-NC-SA content.
Either keep the shipped corpus to CC0 / CC BY material, or obtain written commercial permission
from the rights holder before ingesting OCW or NC-SA pages. This is recorded as a one-way door.
