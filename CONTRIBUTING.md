# Contributing to Myleage

## Vehicle profiles

See [src/lib/profiles/README.md](src/lib/profiles/README.md) for how to add community maintenance schedules.

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run test:unit
npm run test:e2e
npm run build
```

## Pull requests

- Keep `package.json` `dependencies` empty (TDD constraint).
- Add unit tests for new business logic in `tests/unit/`.
- Add or update E2E tests for new user flows in `tests/e2e/`.
- Do not commit demo/seed data — use `*.local.json` (gitignored) for local dev only.
