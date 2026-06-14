# Community Vehicle Profiles

Myleage supports community-contributed maintenance schedules for popular vehicles. Profiles are static JSON files loaded at build time — no server required.

## Adding a profile

1. Copy `_template.json` to a new file named `{year}-{make}-{model}.json` (lowercase, hyphenated).
2. Fill in vehicle details and recommended maintenance intervals.
3. Open a pull request with your profile.

## Schema

See `schema.json` for the full JSON schema. Each profile must include:

- `id` — unique slug (e.g. `2021-toyota-camry`)
- `label` — display name (e.g. `2021 Toyota Camry`)
- `year`, `make`, `model`, optional `trim`
- `schedule` — array of maintenance items with at least one interval each

## At launch

The profiles directory ships empty. Users build custom schedules in-app until community profiles are added.
