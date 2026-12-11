# Implementation Plan: Country Input Autocomplete

**Branch**: `005-country-autocomplete` | **Date**: 2026-12-11 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/005-country-autocomplete/spec.md`

## Summary

Replace the native country `<select>` in `ListCountries` with an accessible single-select autocomplete combobox whose interaction mirrors the MUI Autocomplete pattern: suggestions open on focus/click, filter as the user types, support keyboard navigation, show a no-results state, and expose a clear action. The selected country continues to flow through Redux to `InfoCountries`, and the application now defaults to Brazil instead of Angola. The work stays inside the existing React 18 + TypeScript + Redux + React Query + shadow DOM stack, with no new runtime dependency.

## Technical Context

**Language/Version**: TypeScript 5.4.5, React 18.3.1

**Primary Dependencies**: React, Redux Toolkit + React Redux, React Query v3, Axios, existing Bootstrap CDN/shadow DOM styling. No new runtime dependency.

**Storage**: Redux holds the selected country (`country` slice); React Query caches the country list. No persistent storage changes.

**Testing**: Jest + React Testing Library via `react-scripts test`; existing snapshots and component tests.

**Target Platform**: Web browser SPA, mounted as a Module Federation remote and rendered inside an open Shadow DOM.

**Project Type**: Web application (single frontend project).

**Performance Goals**: Filter the ~250-country list synchronously per keystroke with no visible input lag; no additional network requests triggered by typing.

**Constraints**: Preserve React 18 + Webpack 5 + Yarn-only tooling and the existing shadow-root styling/theming. Do not introduce MUI, Emotion runtime, or a new component library for this change. Keep the Module Federation `./TmxEarth` contract unchanged.

**Scale/Scope**: One selector component, one small filter utility, default-value change, styles, and tests. Country data scale is the existing provider list (~250 entries).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Modern React Architecture (React 19, Vite, MUI) | Justified exception | The running app is React 18 + Webpack 5 with custom M3-like shadow styles. `AGENT.md` explicitly prohibits silently migrating stacks; this feature follows the actual stack. Logged in Complexity Tracking. |
| II. Type Safety and Maintainability | Pass | Component props, filter helper, and state transitions are explicitly typed; no `any` introduced. |
| III. Scalable Component Organization | Pass | New presentational component plus a pure utility, tests beside existing component tests, no bespoke design-system layer. |
| IV. UX Consistency and Accessibility | Pass | WAI-ARIA combobox semantics, keyboard navigation, focus visibility, and light/dark token reuse are part of the contract. |
| V. Quality, Testing & Delivery | Pass | Component behavior tests, filter unit tests, updated list tests/snapshots, `yarn test`, `yarn build`, `yarn stylelint` where relevant. |
| Additional Constraints (React 19/Vite/MUI mandatory) | Justified exception | See Principle I. The requested MUI reference is treated as an interaction/behavior reference, not a dependency mandate. |

**Post-design re-check**: The design introduces no new services, dependencies, or state layers. Accessibility and testing gates remain satisfied. The same justified stack exception applies.

## Project Structure

### Documentation (this feature)

```text
specs/005-country-autocomplete/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-autocomplete-contract.md
└── tasks.md              # created later by /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── ListCountries.tsx                 # integrates data + autocomplete, removes <select>
│   ├── CountryAutocomplete.tsx           # NEW: accessible combobox (input + listbox)
│   └── ___tests__/
│       ├── CountryAutocomplete.spec.tsx  # NEW: filtering, keyboard, clear, no results
│       ├── ListCoutries.spec.tsx         # update select-based assertions
│       └── __snapshots__/                # refresh only snapshots that change
├── feature/country/countrySlice.ts       # default country -> Brazil
├── utils/
│   └── countrySearch.ts                  # NEW: normalize + contains filter
├── styles/
│   ├── shadowStyles.ts                   # canonical shadow-root styles for the combobox
│   └── global.scss                       # mirror selector styles for consistency
└── interfaces/index.ts                   # only if a shared prop type is needed
```

**Structure Decision**: Keep the feature in the existing single frontend project. `ListCountries` remains the data/orchestration boundary (React Query + Redux dispatch). A new `CountryAutocomplete` presentational component owns transient interaction state (input text, open state, active option), and a pure `countrySearch` utility owns normalization/filtering so behavior is testable without rendering. Styling stays in the existing shadow-root token system.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Constitution requires React 19 + Vite + Material UI; plan uses React 18 + Webpack + custom shadow styles. | The repository's actual runtime and CI are React 18 + Webpack 5; `AGENT.md` designates the M3/MUI constitution direction as aspirational and forbids silent stack migration. Migrating stacks is far outside the feature scope. | Migrating to React 19/Vite/MUI would touch build, Module Federation, routing, styling, and deployment while adding a large dependency surface. Adding only `@mui/material` is also not simpler: MUI/Emotion styles must be routed into the open Shadow DOM with a custom cache, and the existing shadow token system would still apply. |
| MUI Autocomplete is referenced directly by the requester. | The reference defines the desired interaction (type-ahead list, keyboard navigation, clear, no-results), not a required package. | A native `<datalist>` cannot provide controlled active-option styling, custom no-results feedback, or the required cross-browser combobox semantics. A custom component reuses the existing stack and theme with the smallest dependency footprint. |
