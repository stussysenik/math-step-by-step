# Corpus sources — primary license and pointer research

Role: research record for the v1 open corpus in `SCOPE.md`. Every claim below was fetched from
its primary URL on 2026-11-27; recall was not used. No copyrighted problem text is reproduced
here or recommended for the repo.

## Summary

- MIT OCW is the only investigated source that explicitly permits AI training on its content:
  CC BY-NC-SA 4.0, attribution + non-commercial + share-alike, including derivative models.
- OpenStax Calculus 1–3 are CC BY-NC-SA 4.0 **and** carry an explicit ban on LLM ingestion
  without prior written permission. Treat as not reusable for a corpus until permission arrives.
- LibreTexts is reusable only page by page, by each page's declared license. Its site terms say
  copying follows the material's own license; there is no site-wide AI clause.
- Terence Tao's Math 2.0 post and slides are reference material for the thesis, not a problem
  corpus: his blog allows "reasonable portions" with citation and asks for contact first on a
  significantly larger fraction.
- MITQ / MITCourses (arXiv:2306.08997) is DUA-only, withdrawn, and its own co-authors state the
  instructors never gave permission. The GitHub repo is gone. It cannot ship in any form.
- Kreyszig's *Advanced Engineering Mathematics* and its solution manuals are copyrighted Wiley
  works, all rights reserved. Reference only. Do not OCR or copy problems into the repo.
- No usable `llms.txt` exists at any of these domains; see the probe ledger below.
- Good first corpus: MIT OCW problem-set/solution PDF pairs. They carry a text layer and word
  bounding boxes, so `page + char range` and `page + bbox` pointers both round-trip.

## Source table

| Source | Primary URL | License / terms | Reusable? | Exact pointer format available | Evidence line |
| --- | --- | --- | --- | --- | --- |
| MIT OCW — site license | https://ocw.mit.edu/pages/privacy-and-terms-of-use/ | CC BY-NC-SA 4.0. Non-commercial only. Share-alike. Explicit AI-training permission with attribution, non-commercial and share-alike obligations on derivative models. Trademark restriction on MIT name/logo. | **Yes**, with attribution, non-commercial use, share-alike; no MIT branding. Paid distribution needs separate permission. | Course URL → resource URL → direct PDF. PDF page (1-based) + char range in extracted text + word bbox (`xMin/yMin/xMax/yMax`). PDF footer carries citation + terms URL. | "Unless otherwise specified, OCW content may be used to train, develop, and improve artificial intelligence and machine learning models"; "Non-Commercial Use Only ... Any commercial application of OCW content through AI training is strictly prohibited" — terms page |
| MIT OCW 18.03 Differential Equations, Spring 2010 | https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/ · assignments: /pages/assignments/ | Same OCW license. Problem sets are authored by MIT faculty (Miller, Mattuck); Part II solutions are OCW resources. | **Yes** for the OCW-hosted problem-set and solution PDFs. Check each resource for a third-party "Courtesy of ... Used with permission" line. | 9 paired problem-set/solution PDFs; verified `MIT18_03S10_ps1s.pdf` = 4 pages with text layer + bbox words. Pointer: PDF + page + char range or word bbox. | Assignments table pairs "Problem set 1 (PDF)" with "Problem set 1: Part II solutions (PDF)"; solution PDF page 4 footer: "For information about citing these materials or our Terms of Use, visit: http://ocw.mit.edu/terms." |
| MIT OCW 18.04 Complex Variables with Applications, Spring 2018 | https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/problem-sets-and-solutions/ | Same OCW license. Instructor Dr. Jeremy Orloff. | **Yes**, with the same OCW conditions. Best match for the complex-variables slice of a Kreyszig-style syllabus. | 9 problem sets, each with a paired solutions PDF. Direct PDF URLs are stable course assets. Pointer: PDF + page + char range / bbox. | Page table: "PROBLEM SETS / SOLUTIONS", Problem Set 1 … 9 with "Problem Set N Solutions (PDF)"; verified `mit18_04_s18_pset02_sol.pdf` = 6 pages, extractable text. |
| MIT OCW 18.06 Linear Algebra, Spring 2010 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/assignments/ | Same OCW license. Assignments page points to Strang's *Introduction to Linear Algebra* for problem numbers; verify solution PDFs before ingest for reproduced textbook text. | **Conditional**: OCW solution PDFs are reusable under OCW terms, but confirm they do not reproduce copyrighted textbook problem statements before shipping. | 10 problem sets with solution PDF links; PDF page + char range / bbox. | Resource list: `/resources/mit18_06s10_pset1_s10_soln/` … `pset10_s10_sol/`; assignments text: "Problems are assigned from the required text: Strang, Gilbert. Introduction to Linear Algebra. 4th ed." |
| MIT OCW Fourier: 18.103 and RES.18-015 | https://ocw.mit.edu/courses/18-103-fourier-analysis-fall-2013/pages/assignments/ · https://ocw.mit.edu/courses/res-18-015-topics-in-fourier-analysis-spring-2024/lists/solutions/ | Same OCW license. 18.103 assignments have problem sets but no paired solutions on that page; RES.18-015 publishes solutions to its lecture-note exercises. | **Yes** for the OCW-hosted PDFs, with OCW conditions. | 18.103: 11 problem-set PDFs. RES.18-015: one 347 kB solutions PDF. Also 18.03SC "problems and solutions related to fourier series" resources. Pointer: PDF + page + char range / bbox. | 18.103 assignments page lists "Problem Set 1 (PDF)" … "Problem Set 11 (PDF)"; RES.18-015 page: "These are the solutions to the exercises in the lecture notes." |
| OpenStax Calculus Volumes 1–3 | https://openstax.org/books/calculus-volume-1/pages/preface · /books/calculus-volume-2/pages/preface · /books/calculus-volume-3/pages/preface | CC BY-NC-SA 4.0 plus an explicit AI-ingestion prohibition. Logos, book covers, Rice name excluded from the license. Reuse request form at https://openstax.org/r/content-reuse-request. | **No** for a shipped corpus without OpenStax's prior written permission. Reference-only for syllabus mapping (ODE in Vol 2, vector calculus and second-order ODE in Vol 3). | Section URL (e.g. `/books/calculus-volume-2/pages/preface`), per-element HTML ids, print page numbers in the PDF. Pointer mechanics exist but permission is the blocker. | Vol 2 preface: "This book may not be used in the training of large language models or otherwise be ingested into large language models or generative AI offerings without OpenStax's prior written permission." Site footer: "Except where otherwise noted, textbooks on this site are licensed under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 ... license." |
| LibreTexts (mathematics library) | https://libretexts.org/terms-conditions · example: https://math.libretexts.org/Bookshelves/Calculus/Calculus_(Guichard)/00%3A_Front_Matter/04%3A_Licensing | Site terms: materials are open-copyright; "Content can be downloaded or copied consistent with the licensing of the material." License is declared per page via machine tags (e.g. `license:ccbyncsa`, `licenseversion:40`, `source@...`), with a book-level "Detailed Licensing" back-matter page. Mixed licenses and "not declared" pages occur. | **Conditional**: only pages with an explicit CC BY (or CC BY-SA) declaration; CC BY-NC-SA pages are non-commercial only; "not declared" is a record, not a license. Prefer the upstream source named in the page tag. | Page URL + stable Page ID (e.g. Licensing page = 115413, Detailed Licensing = 115414); hidden tag block carries license and `source@` URL; each page offers "Download Page (PDF)". | Terms, effective 10/15/2020: "Content can be downloaded or copied consistent with the licensing of the material." Licensing page: "A detailed breakdown of this resource's licensing can be found in Back Matter/Detailed Licensing." |
| Terence Tao — Math 2.0 | https://terrytao.wordpress.com/2026/10/10/math-2-0/ · slides: https://teorth.github.io/tao-web/slides/math-2-0-caltech-2026.pdf · blog terms: https://terrytao.wordpress.com/about/ | Blog: permission for "reasonable portions" with citation; contact first for a significantly larger fraction. Slides show no CC license marker in the 30-page PDF. No problem sets or worked homework. | **Reference-only** for thesis and design language. Not a problem corpus. | Post URL + paragraph; slides PDF page (30 pages) for quoted design claims. | Blog About: "Readers are welcome to copy, link to, quote from, or translate reasonable portions ... (e.g. a single article) ... If you wish to copy a significantly larger fraction of the content (e.g. an entire series of articles), please contact me about it first." |
| MITQ / MITCourses paper (idrori) | https://arxiv.org/abs/2306.08997 · full text v1: https://arxiv.org/html/2306.08997v1 · co-author statement: https://people.csail.mit.edu/asolar/CoursesPaperStatement.pdf | The **paper text** is CC BY 4.0. The **dataset** is DUA-only, not public; withdrawn by submitter; arXiv comments say permission was not received. The repo https://github.com/idrori/MITQ returns HTTP 404. | **No**. Cannot ship the dataset, samples, or a derived corpus. Paper text may be cited with attribution. | Dataset: no public pointer at all. Paper: arXiv ID + version + section/paragraph. | v1 §1: "the dataset will not be made publicly available but will be made available to researchers upon request through a data use agreement (DUA)"; abs page: "This paper has been withdrawn by Iddo Drori" and "Did not receive permission to release the data or model fine-tuned on the data"; co-author statement: "Iddo did not have permission from all the instructors to collect the assignment and exam questions". |
| Kreyszig, *Advanced Engineering Mathematics* | Publisher page: https://www.wiley.com/en-us/advanced-engineering-mathematics-10th-edition-p-9781119455929 · copyright front matter scan: https://archive.org/stream/AdvancedEngineeringMathematics10thEdition_201510/Advanced%20Engineering%20Mathematics%2010th%20Edition_djvu.txt | Commercial Wiley textbook, ISBN 978-1-119-45592-9, no open license. Front matter: "Copyright © 2011, 2006, 1999 by John Wiley & Sons, Inc. All rights reserved. No part of this publication may be reproduced, stored in a retrieval system, or transmitted in any form or by any means ... without either the prior written permission of the Publisher". Solution manuals are separate copyrighted works. | **No — reference only**. Do not copy, OCR, or paraphrase problem text into a shipped corpus. Topic outline may inform syllabus mapping only. | Chapter / section / problem number in a privately held copy, for human lookup only. Not a corpus pointer. | Wiley page lists the book at $166.95 with WileyPLUS access; front-matter scan carries the all-rights-reserved notice quoted above. |
| mathlib4 (Lean proof tier) | https://github.com/leanprover-community/mathlib4 · license: https://raw.githubusercontent.com/leanprover-community/mathlib4/master/LICENSE | Apache License 2.0. | **Yes** for proof-tier support and verified declarations, with Apache attribution/NOTICE. Not a source of worked homework solutions. | Module path + declaration name + commit SHA; line range in source file. | LICENSE begins "Apache License / Version 2.0, January 2004". |

## `llms.txt` probe ledger

No usable `llms.txt` was found. HTTP status and effective content checked with `curl -sS -L`:

- `https://ocw.mit.edu/llms.txt` → 404, 3431-byte error page.
- `https://openstax.org/llms.txt` → HTTP 200 but returns the SPA homepage HTML (`<title>OpenStax</title>`); not an LLM index.
- `https://libretexts.org/llms.txt` → 404. `https://math.libretexts.org/llms.txt` → 404.
- `https://arxiv.org/llms.txt` → 404. `https://info.arxiv.org/llms.txt` → 404.
- `https://terrytao.wordpress.com/llms.txt` → 404. `https://teorth.github.io/tao-web/llms.txt` → 404.
- `https://github.com/idrori/MITQ` → 404; `raw.githubusercontent.com/idrori/MITQ/main/README.md` → 404.

Consequence: discovery must use the human-facing course/resource pages and direct PDF assets, not an
`llms.txt` index. Record the exact resource URL at ingest.

## Verification approach

A unit ships only when its source bytes, its license, and its answer are all proved. No step is
trusted on prose alone.

- **MITQ is excluded up front.** Its data is DUA-only, the paper was withdrawn, its own co-authors
  say instructor permission was missing, and the repo is gone. No samples, no fine-tuned-model
  extraction, no "derived from MITQ" claim. The CC BY 4.0 license covers the paper text only, not
  the dataset.
- **License gate at ingest.** Store source URL, license string, fetch date, and the exact evidence
  sentence. Reject pages whose license is undeclared or whose terms forbid LLM ingestion (OpenStax
  math books). Reject any source that is a copyrighted commercial textbook.
- **Pointer gate.** Every unit records `{resource_url, pdf_sha256, page, char_start, char_end, bbox}`
  where applicable. Round-trip test: re-fetch the bytes, slice at the pointer, hash-compare. For
  image-only figures, store the word/figure bbox from `pdftotext -bbox` plus the page image hash.
- **Solve gate.** Only ship a unit that the local engines prove: SymPy/Z3/SciPy/mpmath for the
  computational tiers, Lean 4/mathlib for the proof tier. Badge is the certificate, not a guess.
- **No OCR of copyrighted books.** Do not transcribe Kreyszig, Strang solution manuals, or any
  all-rights-reserved text. Institute problem numbers may be listed as a human lookup aid; problem
  statements and solutions must come from an open source.
- **Commercial-use gate.** If the product becomes paid, OCW-derived units and CC BY-NC-SA content
  must be replaced or permission obtained. The OCW terms explicitly prohibit commercial AI use.

## Recommended first corpus shortlist

1. **MIT OCW paired problem sets + solutions** — start with 18.03 (ODE, 9 pairs), 18.04 Spring 2018
   (complex variables, 9 pairs) and RES.18-015 / 18.03SC (Fourier series solutions). Add 18.06 only
   after confirming its solution PDFs do not reproduce Strang textbook problem text. Strongest
   legal position: OCW explicitly permits AI training; PDFs have text layers and bboxes; the course
   shape matches "chapters paired with homework and verified solutions" in `SCOPE.md`.
2. **LibreTexts pages with declared CC BY / CC BY-SA licenses** — filter by the hidden
   `license:` tag and the page's own license footer; skip "not declared" and CC BY-NC-SA pages for
   a potentially commercial product; prefer the upstream `source@` URL named in the tag. Useful for
   ODE, vector calculus and Fourier chapters not covered by the chosen OCW sets.
3. **mathlib4 (Apache-2.0)** — not a homework bank; use it as the proof tier behind the badge and
   as a source of machine-checked declarations with module path + declaration + commit SHA pointer.

Deferred until written permission: OpenStax Calculus 1–3. Reference-only, never corpus: Kreyszig and
its solution manuals, Tao's Math 2.0 writings, and MITQ/MITCourses.
