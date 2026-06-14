# Myleage

A mobile-first vehicle maintenance dashboard. Track service intervals, log maintenance, and own your data — 100% client-side, no account required.

**Live demo:** [GitHub Pages](https://m-saint.github.io/Myleage/) (after deployment)

## Features

- **Vehicle onboarding** — manual setup with optional community profile pre-fill (profiles ship empty; add your own)
- **Maintenance dashboard** — health score, odometer quick-update, needs-attention list
- **Service logging** — log services with date, mileage, cost, shop/DIY, notes
- **History ledger** — spending stats, monthly chart, filter/sort, edit/delete
- **Data portability** — JSON export/import, print-ready history (Save as PDF via browser)
- **Custom schedules** — add/edit/remove maintenance items in Settings

## Tech stack

- SvelteKit 2 + Svelte 5 (runes, snippets)
- Pure SSG via `@sveltejs/adapter-static`
- Vanilla CSS (zero runtime dependencies)
- Vitest + Playwright + ESLint
- GitHub Actions → GitHub Pages

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output to build/
npm run preview    # preview production build
npm run lint
npm run test:unit
npm run test:e2e
```

## Documentation

- [Product Requirements](Planning/Myleage_%20PRD.md)
- [Technical Design](Planning/Myleage_%20TDD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Contributing / Profiles](CONTRIBUTING.md)
- [Figma mockup](https://medium-puce-89478331.figma.site/)

## License

MIT
