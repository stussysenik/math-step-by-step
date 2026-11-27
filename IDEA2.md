```
I'll trace where the ebook reader actually lives versus what pnpm dev shows.
+4 commands, 5 thoughts, 8 reads, 1 tool
The reader and the Expo app are two different surfaces, and your shelf is empty — that's why pnpm dev showed no ebook UI.
Ask
- What the ebook interface was, and whether Expo web differs from cross-platform
Did
- curl 127.0.0.1:8787/book — 200, 46,094 bytes of HTML
- curl localhost:8787/book — 404 from an unrelated bun app on *:8787
- curl 127.0.0.1:8085/ — Expo web solver page, not a reader
- curl /books — {"items":[],"default":null}; forged copy sits at ~/Desktop/math-step-by-step-local/kreyszig/
Resolution
- Reader is plain HTML at apps/api/static/reader.html:1, served only by FastAPI — apps/api/src/app.py:166, apps/api/src/book.py:112
- Expo web (pnpm dev:web, 8085) runs the solver: input, two modes, problem library — apps/app/app/index.tsx:75
- Expo native shares that same source; apps/app/app/ has only _layout.tsx and index.tsx, no book route
- Open the reader with http://127.0.0.1:8787/book — localhost resolves to the bun app and 404s
- Fill the shelf by starting the API with BOOKFORGE_DIR=~/Desktop/math-step-by-step-local/kreyszig pnpm dev:api — README.md:51-56
Fork: start with that URL and env var to see the reader as built — or port reader.html into an Expo Router screen if you want it inside the cross-platform app.
```
