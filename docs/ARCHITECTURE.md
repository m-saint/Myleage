# Architecture

Myleage is a pure client-side SvelteKit static site. All user data lives in `localStorage`; there is no backend.

## Data flow

```
Routes/Components → app.svelte.ts store → persistence.ts → localStorage
                              ↓
                         lib/utils (pure logic)
```

## Directory layout

- `src/lib/components/` — reusable UI (Button, Dialog, ServiceCard, etc.)
- `src/lib/stores/app.svelte.ts` — Svelte 5 rune-based app state
- `src/lib/utils/` — pure business logic (status, health, aggregations, format, validate)
- `src/lib/profiles/` — community vehicle profile integration (empty at launch)
- `src/routes/` — file-based routing (Dashboard, Services, History, Settings, Print, Onboarding)
- `tests/unit/` — Vitest unit tests
- `tests/e2e/` — Playwright E2E tests

## Key design decisions

- **SSG + client-only:** `prerender = true`, `ssr = false` so GH Pages serves static shells while logic runs in the browser.
- **Zero runtime deps:** `package.json` `dependencies` is empty; icons and charts are hand-authored SVG.
- **Status engine:** Per maintenance item, mileage and time intervals are evaluated independently; the worst dimension wins (Good / Warning / Overdue).
- **Health score:** `round(100 × mean(weights))` where Good=1.0, Warning=0.5, Overdue=0.0.

## Profiles integration

Community vehicle profiles are static JSON files in `src/lib/profiles/`. Import them in `manifest.ts` as they are contributed. Profiles pre-fill the maintenance schedule on onboarding.
