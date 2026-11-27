# math-step-by-step

Verified step-by-step math solving for undergraduate and graduate homework. One full answer
per request, in `clearest` or `fastest` mode, with a proof badge and an exact step count.

Read first: `THESIS.md` (why), `SCOPE.md` (what ships), `docs/BRIEF.md` (owner's words).

## Layout

```
apps/api     Python FastAPI verification core
apps/app     Expo Router surface, web and native
packages/    shared contracts
docs/        brief, plans, journal, reference
```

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
project. Ctrl+C releases every owned port. Commands are a contract; this table changes with
them.
