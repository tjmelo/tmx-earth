# Tasks: Country Input Autocomplete

**Input**: Design documents from `/specs/005-country-autocomplete/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-autocomplete-contract.md, quickstart.md

**Tests**: Included because the project constitution (Principle V) and `AGENT.md` require automated verification for behavior changes, and the plan defines a UI test contract. Write the test task first, confirm it fails, then implement.

**Organization**: Tasks are grouped by user story so type-to-find, keyboard selection, and empty/unmatched recovery can be delivered and verified incrementally.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label (`US1`, `US2`, `US3`)
- All paths are repository-relative.

## Path Conventions

Single frontend project: application code in `src/`, component tests in `src/components/___tests__/`, utility tests beside utilities as `*.spec.ts`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish a clean baseline before changing the selector.

- [X] T001 [P] Run the existing suite and record the baseline result for `src/components/___tests__/ListCoutries.spec.tsx` and `src/components/___tests__/InfoCoutries.spec.tsx` with `yarn test`
- [X] T002 [P] Confirm the feature needs no dependency changes and stays Yarn-only by reviewing `package.json` and `yarn.lock`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared filtering logic and visual foundation required by every story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T003 [P] Add unit tests for country-name normalization and contains filtering in `src/utils/countrySearch.spec.ts` (cover case, accents, empty term, no match)
- [X] T004 Implement `normalizeCountryName` and `filterCountryNames` in `src/utils/countrySearch.ts` so T003 passes
- [X] T005 [P] Add autocomplete field, suggestion panel, option, clear-action, and no-results styles using existing tokens in `src/styles/shadowStyles.ts`, mirrored in `src/styles/global.scss`

**Checkpoint**: Filtering helper and shared styles are ready; story work can begin.

---

## Phase 3: User Story 1 - Find a country by typing (Priority: P1) 🎯 MVP

**Goal**: Replace the native dropdown with a field that opens suggestions on focus/click and filters by "contains" as the user types.

**Independent Test**: Open the app, confirm Brazil is selected, type part of a country name, and select a suggestion with the mouse; the details panel updates.

### Tests for User Story 1

- [ ] T006 [P] [US1] Add component tests for open-on-focus, contains filtering, accent-insensitive matching, and mouse selection in `src/components/___tests__/CountryAutocomplete.spec.tsx`
- [ ] T007 [P] [US1] Update list tests for the Brazil default and selection dispatch in `src/components/___tests__/ListCoutries.spec.tsx`

### Implementation for User Story 1

- [ ] T008 [US1] Create the controlled `CountryAutocomplete` component with input, focus/click open, filtered listbox, and pointer selection in `src/components/CountryAutocomplete.tsx` (depends on T003-T007)
- [ ] T009 [US1] Integrate `CountryAutocomplete` into `src/components/ListCountries.tsx`, replacing the `<select>`, excluding `Unavailable` names, and preserving loading/error states (depends on T008)
- [ ] T010 [US1] Change the Redux initial country from Angola to Brazil in `src/feature/country/countrySlice.ts`

**Checkpoint**: User Story 1 is fully functional and independently testable.

---

## Phase 4: User Story 2 - Select a country using only the keyboard (Priority: P2)

**Goal**: Add combobox semantics, arrow-key navigation, Enter/Escape/Home/End handling, and a visible active option.

**Independent Test**: Tab to the field, filter with the keyboard, move through options with ArrowDown/ArrowUp, select with Enter, and dismiss with Escape without using a pointer.

### Tests for User Story 2

- [ ] T011 [P] [US2] Add ARIA and keyboard tests for ArrowDown/ArrowUp, Enter, Escape, and Home/End in `src/components/___tests__/CountryAutocomplete.spec.tsx`

### Implementation for User Story 2

- [ ] T012 [US2] Implement combobox ARIA attributes, active-option tracking, and keyboard handlers in `src/components/CountryAutocomplete.tsx` (depends on T008 and T011)
- [ ] T013 [US2] Add active-option and focus-visible styling for the combobox in `src/styles/shadowStyles.ts` and `src/styles/global.scss`

**Checkpoint**: User Stories 1 and 2 work independently.

---

## Phase 5: User Story 3 - Recover from empty or unmatched searches (Priority: P3)

**Goal**: Show a clear no-results state and provide a clear action that returns to the empty selection state.

**Independent Test**: Type a term that matches no country, see the no-results message, clear the field, and confirm the field is empty with the `Type the name of a country` prompt in the details area.

### Tests for User Story 3

- [ ] T014 [P] [US3] Add no-results and clear-action tests in `src/components/___tests__/CountryAutocomplete.spec.tsx`
- [ ] T015 [P] [US3] Add an integration test that clearing dispatches an empty selection in `src/components/___tests__/ListCoutries.spec.tsx`

### Implementation for User Story 3

- [ ] T016 [US3] Implement the no-results message and clear action in `src/components/CountryAutocomplete.tsx` (depends on T012 and T014)
- [ ] T017 [US3] Confirm clearing renders the existing empty-state prompt via `src/components/Countries/InfoCountries.tsx` and extend `src/components/___tests__/InfoCoutries.spec.tsx` if coverage is missing

**Checkpoint**: All three user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Update snapshots, validate the full experience, and confirm no unintended changes.

- [ ] T018 [P] Review and update affected snapshots in `src/components/___tests__/__snapshots__/ListCoutries.spec.tsx.snap`
- [ ] T019 [P] Run `yarn test` across `src/components/___tests__/` and `src/utils/countrySearch.spec.ts` and fix any remaining failures
- [ ] T020 [P] Run `yarn build` and `yarn stylelint` for `src/styles/shadowStyles.ts` and `src/styles/global.scss` to validate bundling and styles
- [ ] T021 Validate every manual scenario in `specs/005-country-autocomplete/quickstart.md`, including light/dark mode and screen-reader announcements
- [ ] T022 Review `git diff` for scope, confirm no dependency changes, and verify the Module Federation contract in `config/webpack.common.ts` is unchanged

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **User Stories (Phases 3-5)**: Depend on Foundational. US1 establishes the component, so US2 and US3 follow US1 in practice.
- **Polish (Phase 6)**: Depends on all three stories being complete.

### User Story Dependencies

- **US1 (P1)**: Independent after Foundational. Delivers the MVP.
- **US2 (P2)**: Depends on the `CountryAutocomplete` component created in US1 (T008).
- **US3 (P3)**: Depends on the `CountryAutocomplete` component created in US1 (T008) and the clearing path verified in US1/T010.

### Within Each User Story

- Test tasks first; confirm they fail before implementation.
- Utility before component; component before container integration.
- Complete a story checkpoint before moving to the next priority.

### Parallel Opportunities

- T001 and T002 can run in parallel.
- T003 and T005 can run in parallel; T004 follows T003.
- T006 and T007 can run in parallel (different files).
- T014 and T015 can run in parallel (different files).
- T018, T019, and T020 can run in parallel during polish.

---

## Parallel Example: User Story 1

```bash
# Write the two failing test groups together:
Task: "Add component tests in src/components/___tests__/CountryAutocomplete.spec.tsx"
Task: "Update list tests in src/components/___tests__/ListCoutries.spec.tsx"

# Then implement the component and container sequentially.
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: US1 (type-to-find + mouse selection + Brazil default).
4. **STOP and VALIDATE**: Run the US1 component and list tests, and manually verify the type-to-find flow.
5. Deploy/demo if ready.

### Incremental Delivery

1. Foundation + US1 → working type-to-find autocomplete (MVP).
2. Add US2 → keyboard and screen-reader access.
3. Add US3 → no-results and clear recovery.
4. Finish Polish → snapshots, full test/build/lint run, manual quickstart validation.

---

## Notes

- [P] tasks touch different files and have no dependency on an incomplete task.
- Story labels map tasks to the spec's prioritized user stories.
- No new runtime dependency is expected; if one becomes necessary, update `plan.md`/`research.md` and justify it before proceeding.
- Commit after each logical task group.
