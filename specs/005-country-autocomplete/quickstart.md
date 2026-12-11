# Quickstart — Validate the Country Autocomplete

## Prerequisites

- Node.js 18+ recommended
- Yarn (the repository uses Yarn only)
- Network access to the country data provider while validating the live app

## Setup

```bash
yarn install
```

## Run the app

```bash
yarn start
```

The development server opens the app on the configured port (default `3000`).

## Validate the autocomplete flow

1. **Default selection**
   - Open the app.
   - Confirm the country field shows **Brazil** and Brazil's details are displayed.
2. **Open on focus**
   - Focus or click the country field.
   - Confirm the suggestion list opens with the eligible countries sorted alphabetically.
3. **Type-ahead filtering**
   - Type `an` and confirm matches include countries where `an` appears anywhere in the name (for example, Angola, Japan, Andorra).
   - Type `sao` and confirm São Tomé appears (accent-insensitive match).
   - Type `zzz` and confirm the no-results message appears.
4. **Mouse selection**
   - Click a suggestion and confirm the field shows that country and the details area updates.
5. **Keyboard-only selection**
   - Tab to the field, press ArrowDown, press Enter, and confirm the active suggestion is selected.
   - Reopen the list and press Escape; confirm the list closes and the previous selection remains.
6. **Clear**
   - Use the clear action.
   - Confirm the field returns to its empty placeholder and the details area shows `Type the name of a country`.
7. **Theme check**
   - Toggle dark mode and repeat steps 2–6.
   - Confirm the field, panel, active option, and no-results message remain legible with a visible focus ring.

## Automated validation

Run the component and utility tests:

```bash
yarn test
```

Build and style checks:

```bash
yarn build
yarn stylelint
```

## Expected outcomes

- Suggestions open on focus/click and filter as the user types.
- Matching is case- and accent-insensitive and uses "contains anywhere".
- Keyboard navigation, Enter, Escape, and clear behave as described in the UI contract.
- The no-results state is clear and recoverable.
- Brazil is the initial selection and details load for it.
- Clearing produces the existing empty-state prompt with no stale details.
- Existing loading, error, and detail rendering behavior is unchanged.
