# AGENTS.md — TMX Earth

Guidance for AI coding agents working in this repository. Prefer this file as the operational source of truth; some material in `docs/` and `specs/` is aspirational or historical.

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues for `tjmelo/tmx-earth` (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles map to GitHub labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Project Snapshot

- **Name:** `tmx-earth` (v2.1.0)
- **Purpose:** React SPA for exploring country data (search/select a country, view details).
- **Runtime stack (actual):** React 19 + TypeScript, Redux Toolkit + React Redux, TanStack Query v5, Axios, SCSS/global styles injected into a Shadow DOM, Webpack 5.
- **Package manager:** **Yarn only.** Use `yarn` / `yarn <script>`. Do not use `npm` or `pnpm` for install or scripts.
- **Node:** Use Node 22+ (Dockerfile and GitHub Actions use Node 22). Some transitive dependencies now declare `node >=22`.

## Commands

Run from repo root (`/home/thiago/Documents/projects/tmx-earth`).

```bash
yarn install          # install dependencies
yarn start            # webpack-dev-server (config/webpack.dev.ts), default port 3000
yarn build            # production build to build/ (config/webpack.prod.ts)
yarn test             # Jest via react-scripts, coverage enabled, non-watch
yarn stylelint        # lint SCSS (**/*.scss)
yarn serve            # serve built output from build/ (port 3000)
yarn deploy           # gh workflow run deploy.yml --ref main (requires authenticated gh CLI)
yarn release          # semantic-release (run by the Deploy workflow)
```

Notes:
- There is no `predeploy` script. `yarn deploy` dispatches the manual `Deploy` workflow on `main`; merging into `main` alone does not deploy or release.
- The `Deploy` workflow runs `yarn stylelint`, `yarn test`, `yarn build`, publishes `build/` to GitHub Pages, then runs `semantic-release` via a `release/next` PR (main is protected) and publishes Docker images on a new release tag.
- There is no dedicated `lint`/`typecheck` script. TypeScript is `strict` (`tsconfig.json`); validate changes with `yarn test`, `yarn build`, and/or `yarn stylelint` as relevant.

## Architecture (How It Actually Works)

### Entry / composition
- `src/index.ts` dynamically imports `./bootstrap`.
- `src/bootstrap.tsx` mounts `<App />` into `#root`.
- `src/App.tsx` composes providers and UI:
  - `Provider` (Redux store) + `QueryClientProvider` (TanStack Query v5).
  - `AppContent` attaches an **open Shadow DOM** to `#tmx-earth`, injects Bootstrap CDN links/scripts and local `shadowStyles` into the shadow root, then portals the app UI into it.
  - Main UI: header + `DarkModeToggle` + `ListCountries` + `InfoCountries`.

### State and data flow
- **Redux (client/UI selection state):** `src/store/store.ts` registers `country` reducer.
  - `src/feature/country/countrySlice.ts` holds `{ country: string }` with initial `"Brazil"` and `update(payload: string)` action.
- **Server/remote data:** TanStack Query v5 in `ListCountries` (`useQuery({ queryKey: ['requestAll'], queryFn: toRequestAll })`).
  - `src/components/ListCountries.tsx`: loads all countries, normalizes/selects display names, sorts alphabetically, and renders `CountryAutocomplete` (`src/components/CountryAutocomplete.tsx`, search helper in `src/utils/countrySearch.ts`), dispatching the selected country to Redux.
- **Country details:** `src/components/Countries/InfoCountries.tsx` reads selected country from Redux and fetches details via `toRequestOne(country)` through TanStack Query v5 (`placeholderData: keepPreviousData` preserves the previous country's details while loading).
  - Handles loading/error/empty states; renders `MountListCountries` for detail cards.
- **Detail rendering:** `src/components/Mount/mountListCountries.tsx` (presentational; defensive formatting/defaults). `sectionList.tsx` exists as a small row component.

### API layer
- `src/model/api.ts`: Axios instance with `baseURL: 'https://countries.dev/'` and 10s timeout.
  - Header comment mentions REST Countries contract preservation/field expectations; keep response handling defensive and backward-compatible.
- `src/service/request.ts`:
  - `normalizeCountry` / `normalizeCountryResponse` map incomplete/mixed payloads into the app's `Country` shape with safe fallbacks (`'Unavailable'`, empty arrays/objects).
  - `toRequestAll()` -> `GET /countries`.
  - `toRequestOne(nameOrCca3)` -> `GET /countries/alpha/{cca3}` when input is a 3-letter code, else `GET /countries/name/{name}`.

### Styling / theming
- Global base: `src/styles/global.scss`.
- Shadow DOM styles: `src/styles/shadowStyles.ts` (large template string; M3-like CSS variables/tokens, light/dark via `:host([data-theme="dark"])`).
- `src/utils/styleScope.ts` is used by webpack `style-loader` to insert styles into the component shadow root (see `config/webpack.common.ts`).
- Appearance preference: `src/hooks/useAppearancePreference.ts` + `src/utils/appearanceStorage.ts` (persisted; default handled by util). `src/components/DarkModeToggle.tsx` toggles it.

## Key Files / Map

```text
src/
  App.tsx                         # providers, shadow DOM, portal, app shell
  bootstrap.tsx / index.ts        # mount/entry
  components/
    ListCountries.tsx             # country selector (TanStack Query + Redux dispatch)
    CountryAutocomplete.tsx       # searchable country selector UI
    Countries/InfoCountries.tsx   # selected-country details fetch/render
    Mount/                        # detail presentation
    Load/                         # loading/error message component
    Skeleton/                     # skeleton/loading UI
    DarkModeToggle.tsx            # theme toggle
  feature/country/countrySlice.ts # Redux slice
  store/store.ts                  # Redux store
  service/request.ts              # API calls + normalization
  model/api.ts                    # Axios base config
  hooks/useAppearancePreference.ts
  interfaces/index.ts             # shared TS types
  utils/                          # formatting/order/storage/style helpers
  styles/                         # SCSS + shadow styles
config/
  webpack.common.ts               # Module Federation + babel/style loaders
  webpack.dev.ts / webpack.prod.ts
docs/                             # project docs (some may be stale vs code)
specs/                            # Spec Kit feature specs (includes aspirational M3 work)
.specify/memory/constitution.md   # engineering principles / governance
.github/workflows/checkout-ci.yml # CI: install, stylelint, test
```

## Conventions for Changes

- **Match existing patterns.** This codebase is not fully normalized; prefer local consistency over broad refactors.
- **TypeScript:** keep strict-safe types; avoid `any` unless justified. Shared types live in `src/interfaces/index.ts`.
- **State boundaries:** Redux for selected-country UI state; TanStack Query/async fetch for remote data. Preserve this unless the task requires a deliberate refactor.
- **API resilience:** keep normalization defensive. Missing/partial provider fields must not crash the UI; prefer `Unavailable`/safe defaults.
- **UI/Shadow DOM:** styles that must affect the app UI should work inside the shadow root. Be careful when adding global CSS or external assets.
- **Module Federation:** `config/webpack.common.ts` exposes `./TmxEarth` from `./src/App.tsx`; preserve the exposed module name/contract unless explicitly changing integration.
- **Naming:** follow existing file names even when inconsistent (`mountListCountries.tsx`, mixed casing in older docs). Place tests under `src/**/__tests__` or `*.spec.ts(x)` consistent with nearby code.

## Testing & Validation

- Unit/component tests use Jest + React Testing Library (`react-scripts test`).
- Existing tests: e.g. `src/components/___tests__/ListCountries.spec.tsx`, `src/service/request.spec.ts`.
- After changes, run the smallest relevant set:
  - logic/data changes: `yarn test` (or targeted test pattern via CRA/Jest args if needed)
  - style changes: `yarn stylelint`
  - bundling/config changes: `yarn build`

## Known Drift / Gotchas (important)

- **Docs status:** `README.md`, `AGENTS.md`, and the main `docs/` guides were refreshed to match the code (React 19, Node 22, Yarn, TanStack Query v5, `countries.dev`, port 3000, manual `Deploy` workflow). `docs/pre-code-review-research.md` is a dated recommendation document; `specs/` and `.specify/memory/constitution.md` remain aspirational. Trust code over stale docs.
- **Aspirational specs:** `.specify/memory/constitution.md` and `specs/003-material-design-m3/*` describe a target direction (React 19/Vite/Material UI/MUI, TDD workflow). The current implementation is React 19 + Webpack + custom M3-like styling. Do not silently migrate stacks.
- **Package manager:** Yarn is the only supported package manager (`yarn.lock` is the lockfile); CI and Docker use Yarn. Do not add `package-lock.json` or use npm/pnpm.
- **API naming:** code uses `https://countries.dev/`; some docs/comments still reference REST Countries. Keep behavior stable and defensive.
- **Shadow DOM + Bootstrap CDN:** `App.tsx` injects Bootstrap CSS/JS via CDN inside shadow root. Changes to layout/styles may need shadow-root-aware selectors.

## When Adding Features

1. Read the relevant code path first (`App.tsx`, component, service, slice, types).
2. Check `specs/` for an active spec only if the task maps to one; otherwise follow the current codebase behavior.
3. Implement the smallest coherent change.
4. Add/update tests for behavior changes.
5. Validate with Yarn commands.
6. Update docs only when they are part of the requested task or are directly misleading for the change made.
