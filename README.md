# math-step-by-step

Verified step-by-step math solving for undergraduate and graduate homework. One full answer
per request, in `clearest` or `fastest` mode, with a proof badge and an exact step count.

Read first: `THESIS.md` (why), `SCOPE.md` (what ships), `docs/BRIEF.md` (owner's words).

For browser DevTools and React Native DevTools in Expo Go, follow `docs/devtools-setup.md`.

## Layout

```
apps/api              Python FastAPI verification core and static legacy reader
apps/app              Expo Router surface, web and native — one source for all four surfaces
packages/contracts    shared TypeScript contracts
packages/design-system typed tokens, framework-free
docs/                 brief, plans, journal, approved visual proof, reference
```

Surfaces: `/` solve · `/reader` read · `/library` find · `/study` review · `/settings`
control board. The reader carries shelf, TOC, page stage, pins, transcript, ask,
locate, step player, section decks, tutor prompts and the learner packet.

## Commands

| Command | Effect |
| --- | --- |
| `pnpm dev` | Start API and Expo web together |
| `pnpm dev:api` | Start FastAPI only |
| `pnpm dev:web` | Start Expo web on a pinned port |
| `pnpm dev:app` | Start Expo native dev server |
| `pnpm test` | Python suite and typecheck |
| `pnpm verify` | All gates before a verdict |
| `pnpm device:release` | Local release build, no cloud credit |

API listens on 8787. Expo web is pinned to 8085 because 8081 is held by another local
project. Point the app at another engine with `EXPO_PUBLIC_API_URL=http://127.0.0.1:8790`
before `pnpm dev:web` — the value is baked into the bundle. Ctrl+C releases every owned
port. Commands are a contract; this table changes with them.

The reader needs a forged book with line maps:
`uv run python tools/bookforge.py --pdf <book.pdf> --out <dir>` writes `book.json`,
`pages/NNNN.png` and `lines/NNNN.json`. Start the API with `BOOKFORGE_DIR=<dir>` to put
that book on the shelf. An older book without `lines/` answers `available: false` and the
reader offers re-import instead of a misaligned overlay.

## Universal intake

`POST /claim` takes `{domain, payload, mode}` and routes any extracted claim to its
checker. Algebra and calculus adapters ship today; new domains plug into `claims.py`
without rewriting the pipeline. To turn a screenshot of a problem into a verified answer,
follow `docs/screenshot-intake.md`. Copyrighted textbook pages are solve inputs only —
never corpus material.

## Reader

`tools/bookforge.py` turns any PDF into a local working copy: `book.json` with the TOC,
page ranges, and page text, plus `pages/NNNN.png` at 150 DPI. The copy lives outside the
repo; the repo ships the pipeline and the reader shell.

Every forged book sits on a shelf. `LIBRARY_DIR` names the shelf folder (default
`apps/api/data/library`, gitignored); `BOOKFORGE_DIR` adds one existing working copy without
copying its pages. In the reader, `＋ PDF` forges the file you pick straight onto the shelf.

```sh
cd apps/api
uv run python tools/bookforge.py --pdf /path/to/book.pdf --out /path/to/local/book
cd ../..
BOOKFORGE_DIR=/path/to/local/book pnpm dev:api
```

Open `http://127.0.0.1:8787/book`. The reader keeps the book's own page images, so order,
figures, and formulas stay exactly as printed. Search, page jump, zoom, the verified solver,
marginal annotations, and the tutor prompts sit in one surface. Notes are logged, so a
cleared browser re-reads them from `/annotations/{session}`. Design record:
`docs/design-reader.md`.

Every page also offers the verified problems for its own section: the rail lists the CC0
corpus items anchored to that section number, and one click solves any of them in place.
`POST /check` grades the reader's own answer by substitution and explains the miss, so the
loop is read → practise → get graded, not read → retype → hope.
