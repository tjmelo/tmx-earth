# Data Model

## Entities

### Country Option

Represents one selectable country in the autocomplete.

- `name`: string — the display name derived from `name.common`, then `name.official`, then `cca3`, falling back to `Unavailable`.
- `normalizedName`: string — the display name lowercased and stripped of diacritics for matching.
- `cca3?`: string — optional country code retained from the provider for detail lookup fallback.

Only options whose display name is not `Unavailable` are eligible for suggestions.

### Country Selection

Represents the currently selected country held in the Redux `country` slice.

- `country`: string — a valid display name from the loaded option list, or `''` when no country is selected.
- Initial value: `Brazil`.
- Source: default on first load, user selection from the list, or cleared by the user.

### Autocomplete State

Transient component state owned by `CountryAutocomplete`.

- `inputValue`: string — current text in the input; may be a partial search or the selected country name.
- `isOpen`: boolean — whether the suggestion listbox is visible.
- `activeIndex`: number — index of the keyboard-active option within `filteredOptions`; `-1` when none is active.
- `filteredOptions`: Country Option[] — options matching the current search term.

### Search Term

The normalized form of `inputValue` used for filtering.

- Empty/whitespace-only term matches all options.
- Comparison is case-insensitive and accent-insensitive.
- Matching is "contains anywhere" in `normalizedName`.

## Validation rules

- A displayed selection must be a valid option name or the empty string; arbitrary typed text is never committed as a country.
- `inputValue` may temporarily differ from the selection while the user searches.
- Typing must not trigger network requests; detail lookup happens only after a valid selection is committed.
- `activeIndex` must be within `0..filteredOptions.length - 1` or `-1`.
- The no-results state is only shown while the list is open, the search term is non-empty, and `filteredOptions` is empty.
- When all options are filtered out, the user can still clear the text and recover the full list.
- Clearing the selection resets the field and causes `InfoCountries` to render the existing `Type the name of a country` prompt.

## State transitions

| From | Event | To | Effect |
|------|-------|----|--------|
| Closed | Focus / click on field | Open | Show all eligible options; `activeIndex = -1` |
| Open | User types | Open (filtered) | Recompute `filteredOptions`; reset `activeIndex` or clamp it |
| Open | ArrowDown / ArrowUp | Open | Move `activeIndex` with wrap-around |
| Open | Enter with active option | Closed | Commit option via `onChange(name)`; input shows the selected name |
| Open | Click/tap option | Closed | Commit option via `onChange(name)` |
| Open | Escape | Closed | Close without committing; preserve current selection |
| Open | Blur | Closed | Close without committing; restore the selected value |
| Any | Clear action | Closed | Clear input, `onChange('')`, restore placeholder |
| Open | Term matches nothing | Open (empty) | Show no-results message |
| Closed | Data still loading | Closed | Keep existing loading feedback from the container |
