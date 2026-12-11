# SkillzEngine embedded mode

React katas can run inside a **SkillzEngine** learning path. SkillzEngine shows the path's sidebar, and this app shows one lesson at a time in an iframe and reports progress back to it.

**Opened directly, nothing changes.** The site behaves the same with no `se_*` parameters, or when the page is not inside a frame.

The full contract is in SkillzEngine's `docs/katas-integration.md`. This app implements it as follows.

## How SkillzEngine opens a lesson

```
https://algorisys-oss.github.io/react-katas/?se_api=<SkillzEngine origin>&se_path=<path id>&se_kata=<lesson id>
```

- **`se_kata`** is a lesson id from `src/router/routes.ts` (e.g. `jsx-basics`). `main.tsx` calls `applyInitialKata()` before React renders, which turns it into `#/lessons/<id>`, so the lesson opens with no flash of the home page.
- **The query string stays in place.** Lessons use hash routing, so the query stays for the whole session. It is also copied to `sessionStorage`, so a reload stays embedded.
- **No `se_token`.** SkillzEngine sends none, because the catalog declares `capabilities.needs_token: false` and this static site never calls SkillzEngine's API.

## What changes when embedded (`src/skillzengine/bridge.ts`, `App.tsx`)

| Standalone | Embedded |
|---|---|
| Header (theme toggle, GitHub link), footer | Hidden: SkillzEngine owns the chrome |
| Sidebar, interview tiers, home page | Hidden. A non-lesson page shows "Choose a kata from your learning path"; SkillzEngine sends the iframe to an allowed lesson. |
| Previous / Next | Hidden: navigation is SkillzEngine's sidebar |
| Progress in `localStorage`; the completion button toggles | Progress comes from SkillzEngine. **Mark as Complete** uses the same rule (scroll to the bottom, 30 seconds), then shows **✓ Completed** with no toggle back. `localStorage` is untouched. |

## Messages (`postMessage`)

| Direction | Message | When |
|---|---|---|
| app → SkillzEngine | `GET_KATA_PROGRESS { pathId }` | On start |
| SkillzEngine → app | `KATA_PROGRESS_DATA { completed_katas }` | In reply, and after each completion |
| app → SkillzEngine | `KATA_OPENED { kataId \| null, pathId }` | On every route change (`null` for non-lesson pages) |
| SkillzEngine → app | `NAVIGATE_TO_KATA { kataId }` | The learner picks a lesson in SkillzEngine's sidebar, or a lesson outside their access is bounced back |
| app → SkillzEngine | `KATA_COMPLETED { kataId, pathId }` | Mark as Complete |

**Message security:**
- Messages are posted only to `new URL(se_api).origin`.
- Incoming messages are accepted only from that origin **and** from `window.parent`. The lesson playground's own iframe also posts to this window, and is ignored.

## Catalog and path template

`vite.config.ts` (the `skillzEngineFiles` plugin) generates two files from `src/skillzengine/catalog.ts`. They are served by the dev server and written next to `index.html` in builds.

| File | Contents |
|---|---|
| `kata-catalog.json` | Every lesson in teaching order: track `react` / "React 19", sections "1. Fundamentals" … "8. Architecture & Leadership", `capabilities.needs_token: false` |
| `learning-path-metadata.json` | "React 19 Developer Path": one phase per section (8 phases, 46 katas). The `kata_app_url` defaults to the hosted URL; set `KATA_APP_URL=…` at build time to change it. |

Hosted, they are at:
- https://algorisys-oss.github.io/react-katas/kata-catalog.json
- https://algorisys-oss.github.io/react-katas/learning-path-metadata.json

**To create the path in SkillzEngine:** go to Admin → Learning Paths → Manage Paths → *Autofill from Remote Metadata URL*, and paste the second URL.

## Testing locally

```bash
npm run build
MSYS_NO_PATHCONV=1 npx vite preview --port 4174 --base /react-katas/   # Git Bash: keep /react-katas/ as-is
# → http://localhost:4174/react-katas/  (same sub-path as GitHub Pages; port 3000 is SkillzEngine's)
```

Unit tests are in `src/skillzengine/*.test.ts`:
- **Catalog:** covers every lesson, with unique ids, in order.
- **Bridge:** stays off when opened directly or outside a frame; deep link; checks origin and source; one-way completion; stays embedded after a reload.
