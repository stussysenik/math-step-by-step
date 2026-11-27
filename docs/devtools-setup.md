# DevTools setup — web and native

Role: setup runbook. `JOURNAL.md` owns why; this file owns the commands, the URLs and the
two host rules that decide whether a DevTools window actually connects.

Proof of the native connection: `docs/screenshots/rn-devtools-connected.png` — window title
`Expo (agent-cli d525758b) - React Native DevTools`, banner `React Native: 0.86.2`, console
line `Debugger integration: iOS Bridgeless (RCTHost)`, app log visible, no disconnect dialog.

## Versions used

| Item | Value |
| --- | --- |
| Expo SDK | 57.0.34 |
| React Native | 0.86.3 |
| Expo Go | 57.0.9 (simulator build) |
| iOS simulator | 18.6, UDID `2820691F-750F-43FA-9333-21981B7166E3` |
| Node / pnpm | 24.19.0 / 10.33.2 |
| Dev server port | 8085 (8081 is held by another project) |

No native build and no cloud build credit are needed. `expo-dev-client` is not installed: the
app imports no custom native module, and Expo Go already provides Hermes and the DevTools UI.

## 1. Start the dev server

```sh
cd /Users/senik/Desktop/math-step-by-step
pnpm dev:web > /tmp/math-web.log 2>&1 &
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8085/
```

Expected: `200`. `pnpm dev` starts the API too; port 8787 is currently held by another
project, so use `dev:web` until that is free. Keep the server log — the native bundle line
`iOS Bundled ... (1275 modules)` is the proof Expo Go loaded this app.

## 2. Web DevTools

Open `http://localhost:8085` in Chrome, then press `Cmd+Opt+I`. To force DevTools open for a
fresh tab, launch Chrome with `--auto-open-devtools-for-tabs`.

Use a separate Chrome user-data-dir for this. The main profile has extensions and a tab cap
that swallow newly opened tabs:

```sh
'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' \
  --user-data-dir=/private/var/folders/7c/76yhd2613nn5c9y_h7ksv5vm0000gn/T/opencode/chrome-math-profile \
  --no-first-run --no-default-browser-check \
  --auto-open-devtools-for-tabs --new-window http://localhost:8085
```

Web runs JavaScriptCore/Chrome, not Hermes. React Native DevTools does not attach to a web
page — use the browser's own DevTools for web.

## 3. Expo Go on the booted simulator

```sh
curl -L -o Expo-Go-57.0.9.tar.gz \
  https://github.com/expo/expo-go-releases/releases/download/Expo-Go-57.0.9/Expo-Go-57.0.9.tar.gz
tar -xzf Expo-Go-57.0.9.tar.gz
xcrun simctl install 2820691F-750F-43FA-9333-21981B7166E3 "Expo Go.app"
xcrun simctl openurl 2820691F-750F-43FA-9333-21981B7166E3 exp://localhost:8085
```

Accept the `Open in Expo Go?` dialog in the simulator. The app then loads from the dev server
at `http://192.168.1.224:8085` (saved as `math-step-by-step`). Verify with:

```sh
tail -5 /tmp/math-web.log   # expect iOS Bundled ... (1275 modules)
```

## 4. React Native DevTools

Either press `j` in the interactive Expo terminal, or open the URL the dev server advertises:

```sh
curl -s http://localhost:8085/json/list | python3 -c \
  "import sys,json; print(json.load(sys.stdin)[0]['devtoolsFrontendUrl'])"
```

The reply is a path like:

```text
/debugger-frontend/rn_fusebox.html?ws=localhost%3A8085%2Finspector%2Fdebug?device=...&page=2
```

### Host rule — the one that breaks the connection

Prepend **`http://127.0.0.1:8085`**, not `http://localhost:8085`, to that path.

Expo builds `serverBaseUrl` as `http://127.0.0.1:8085` and the inspector socket rejects an
origin whose host is not an exact match. Opening the frontend from `localhost` upgrades the
socket with `101`, then Expo terminates it and the window shows
`DevTools is disconnected / WebSocket disconnected`. Opening from `127.0.0.1` keeps it alive.
The `ws=` parameter can stay as `localhost:8085`; only the page origin must be `127.0.0.1`.

Use a Chrome profile that has never loaded the web app. Expo's web service worker intercepts
`/debugger-frontend/...` and serves the app HTML instead, which renders as
`Unmatched Route / Page could not be found.` A fresh profile avoids that:

```sh
WS=$(curl -s http://localhost:8085/json/list | python3 -c \
  "import sys,json; print(json.load(sys.stdin)[0]['devtoolsFrontendUrl'])")
'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' \
  --user-data-dir=/private/var/folders/7c/76yhd2613nn5c9y_h7ksv5vm0000gn/T/opencode/chrome-rn-profile \
  --no-first-run --no-default-browser-check \
  --new-window "http://127.0.0.1:8085$WS"
```

### Reload rule

Every app reload increments the debugger `page` number (`page=2`, `page=3`, …). The old URL
then points at a stale target and disconnects. After any reload, re-read `/json/list` and
reopen the frontend with the new path. The `Reconnect DevTools` button in the disconnected
dialog reloads the frontend but does not fix a stale `page` value.

### Verify

Connected means all of these hold:

- window title `<device name> - React Native DevTools`
- banner `React Native: 0.86.2`
- console line `Debugger integration: iOS Bridgeless (RCTHost)`
- app startup log in the Console panel
- no `DevTools is disconnected` dialog

## 5. Element inspector

In Expo Go, open the dev menu and choose `Toggle Element Inspector`. The `Components` tab in
React Native DevTools then shows props and styles for the selected element.

## Troubleshooting

| Signature | Cause | Fix |
| --- | --- | --- |
| `DevTools is disconnected / WebSocket disconnected` | frontend opened from `localhost`; origin host mismatch | reopen from `http://127.0.0.1:8085/…` |
| `Unmatched Route / Page could not be found.` at the frontend URL | web service worker intercepts the route | use a clean Chrome profile for RN DevTools |
| `401 Unauthorized` on `/inspector/debug` | missing or disallowed `Origin` on the socket handshake | send `Origin: http://127.0.0.1:8085`; the browser does this automatically from the correct page |
| `Connection from DevTools failed … origin 'devtools://devtools'` | frontend opened from a `devtools://` page | open from the `http://127.0.0.1:8085` frontend URL |
| Console empty, no `Bridgeless` line | app never loaded from this dev server | confirm `iOS Bundled` in `/tmp/math-web.log`, then reopen the app in Expo Go |
| Port 8085 already in use | stale dev server | `lsof -nP -iTCP:8085 -sTCP:LISTEN`, then stop that PID |
| `Corpus unavailable` in the web app | API on 8787 belongs to another project | free 8787 and run `pnpm dev:api` |

## Commands

| Command | Effect |
| --- | --- |
| `pnpm dev:web` | Expo web + native dev server on 8085 |
| `curl -s http://localhost:8085/json/list` | live native debugger targets |
| `xcrun simctl openurl <udid> exp://localhost:8085` | open the app in Expo Go |
| `xcrun simctl install <udid> "Expo Go.app"` | install Expo Go on a simulator |
| `npx expo install --check` | verify the manifest has no version drift |
