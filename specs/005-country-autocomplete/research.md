# Research: Country Input Autocomplete

## Decision 1: Build the combobox with the existing React stack

**Decision**: Implement a custom accessible single-select combobox in `src/components/CountryAutocomplete.tsx` using React 18, TypeScript, and the existing shadow-root styles.

**Rationale**:
- The application currently runs React 18 + Webpack 5 and renders inside an open Shadow DOM (`src/App.tsx`). `AGENT.md` identifies React 19/Vite/MUI as aspirational and explicitly says not to silently migrate stacks.
- MUI's Emotion-based styles are injected into `document.head` by default and would need a custom Emotion cache targeting the shadow root, plus a `ThemeProvider` nested inside the portal. That is a larger, riskier change than the feature requires.
- The existing shadow token system already covers light/dark surfaces, borders, focus rings, and typography, so the requested interaction can be delivered consistently without a new dependency.
- The MUI reference is an interaction reference: type-ahead filtering, a suggestion panel, keyboard navigation, clear action, and a no-results state.

**Alternatives considered**:
- **Add `@mui/material` Autocomplete**: rejected because it introduces `@mui/material`, `@emotion/react`, and `@emotion/styled`, requires shadow-root-aware style injection, and conflicts with the current custom component/styling approach.
- **Native `<datalist>`**: rejected because it offers no control over the suggestion panel rendering, active-option styling, no-results presentation, or consistent combobox announcements across browsers.
- **Headless library such as Downshift**: rejected to avoid another dependency for a single selector; the required behavior is small enough to implement and test locally.

## Decision 2: Filter with normalized "contains" matching

**Decision**: Normalize both the option label and the search term with `String.prototype.normalize('NFD')`, strip diacritic combining marks, and compare with `includes` after lowercasing and trimming. Empty input shows all options.

**Rationale**:
- Matches the clarified rule: contains anywhere, case-insensitive, accent-insensitive.
- Keeps "sao" matching "São Tomé" and "cote" matching "Côte d'Ivoire".
- Runs synchronously and predictably for ~250 country names, so no debounce, worker, or virtualization is needed.
- The helper remains a pure function that can be unit tested independently of the component.

**Alternatives considered**:
- **Starts-with matching**: rejected during clarification because it hides countries where the term appears mid-name.
- **Fuzzy/typo-tolerant matching**: rejected because it adds ranking/ambiguity complexity without a product requirement.
- **Locale-aware `Intl.Collator` search**: not needed for a simple contains filter and does not strip accents by itself.

## Decision 3: Keep state ownership split between the container and the combobox

**Decision**:
- `ListCountries` keeps React Query data, derives sorted display names, reads the selected country from Redux, and dispatches `update`.
- `CountryAutocomplete` owns transient state: current input text, open/closed state, active option index, and pointer/keyboard interaction.
- The selected value is a controlled prop; clearing calls `onChange('')`.

**Rationale**:
- Preserves the existing state boundaries in `AGENT.md` (Redux for selection, React Query for remote data).
- Keeps the component presentational and independently testable.
- Avoids storing filter/open state in Redux, which is intentionally limited to the selected country.

**Alternatives considered**:
- Keeping everything in `ListCountries`: rejected because filtering, keyboard handling, and ARIA state would clutter the data container and be harder to test.
- Moving selection into local component state: rejected because `InfoCountries` already reads the selection from Redux.

## Decision 4: Default to Brazil and treat clear as an explicit empty selection

**Decision**: Change the Redux initial value from `Angola` to `Brazil`. Clearing the field dispatches `update('')`, which `InfoCountries` already renders as the `DEFAULT.title` prompt (`Type the name of a country`).

**Rationale**:
- Directly encodes the clarification answers.
- Reuses the existing empty-state behavior instead of adding a new fallback path.
- Ensures no stale details remain after clearing.

**Alternatives considered**:
- Keeping Angola: rejected by clarification.
- Restoring Brazil on clear: rejected by clarification; an empty field with the prompt is the expected behavior.

## Decision 5: Use the WAI-ARIA combobox pattern

**Decision**: Implement the input as `role="combobox"` with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, and `aria-activedescendant`; render suggestions in a `role="listbox"` with `role="option"` and `aria-selected`. Support ArrowDown/ArrowUp, Enter, Escape, Home/End, Tab, pointer hover/click, and a labelled clear button.

**Rationale**:
- Meets the accessibility requirements and the project constitution's keyboard/focus mandate.
- The combobox and listbox live in the same shadow root, so ARIA ID references work without portal issues.
- Explicit active-option tracking is required for keyboard selection and `aria-activedescendant`.

**Alternatives considered**:
- Native `<input>` + `<ul>` without combobox roles: rejected because screen readers would not announce the popup relationship or active option.
- Portaling the listbox to a different DOM root: rejected because it complicates ARIA ID references and shadow-root styling.

## Decision 6: Reuse the existing shadow token system for styling

**Decision**: Add `.country-autocomplete*` classes to `src/styles/shadowStyles.ts` (canonical shadow-root styles) and mirror them in `src/styles/global.scss`. The suggestion panel is absolutely positioned under the field, uses the existing `--surface`, `--line`, `--ink`, `--muted`, `--purple`, and `--shadow` tokens, and has a max-height with scrolling.

**Rationale**:
- `App.tsx` injects `shadowStyles` into the shadow root, while `global.scss` is also loaded through the shadow-aware style loader; keeping both in sync avoids environment-specific differences.
- Token reuse guarantees light/dark legibility and consistent focus treatment.
- Absolute positioning keeps the listbox inside the same stacking/ARIA context and avoids portal complexity.

**Alternatives considered**:
- A separate CSS module: rejected because the existing selector styles live in the global shadow stylesheet and theme tokens.
- Inline styles only: rejected because hover/active/dark-mode states would be harder to maintain and lint.

## Research outcomes

- No unresolved `NEEDS CLARIFICATION` items remain in the Technical Context.
- No new runtime dependencies are required.
- The feature is testable through component behavior tests plus a pure filter utility, with `yarn test`, `yarn build`, and `yarn stylelint` as validation commands.
