# UI Contract: Country Autocomplete

This contract describes the user-facing component boundary and interaction guarantees. It is intentionally implementation-agnostic at the API level but concrete enough to drive component tests.

## Component boundary

`CountryAutocomplete` is a controlled presentational component.

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `options` | `string[]` | yes | Eligible country display names, already deduplicated and alphabetically sorted by the container. |
| `value` | `string` | yes | Currently selected country name, or `''` when nothing is selected. |
| `onChange` | `(value: string) => void` | yes | Called with a valid option name on selection, or `''` on clear. Never called with partial typed text. |
| `label` | `string` | no | Visible field label. Defaults to the current selector label (`SELECIONE UM PAÍS`). |
| `placeholder` | `string` | no | Placeholder shown when no value is selected and the field is empty. |
| `id` | `string` | no | Base id used for the input and listbox; defaults to a stable component id. |
| `disabled` | `boolean` | no | Disables all interaction; defaults to `false`. |

### Events

- `onChange(name)` — a country was chosen from the list or committed with the keyboard.
- `onChange('')` — the clear action was used.
- No callback fires for partial text, dismissed searches, or blur without selection.

## Accessibility contract

- The text input has `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded="true|false"`, `aria-controls="<listbox-id>"`, and `aria-activedescendant="<active-option-id>"` when an option is active.
- The input is labelled by the visible label (label/for or `aria-labelledby`).
- The suggestion container has `role="listbox"` and an accessible name; each suggestion has `role="option"` and `aria-selected` reflecting the committed selection.
- The active option is visually distinct and has a stable id referenced by `aria-activedescendant`.
- The clear action is a button with an accessible label (for example, `Limpar seleção`) and is keyboard reachable.
- The no-results message is announced as part of the listbox content.
- Focus-visible styling meets the existing application focus-ring treatment.

## Keyboard contract

| Key | Behavior |
|-----|----------|
| `ArrowDown` | Open the list if closed; otherwise move the active option down, wrapping to the first option. |
| `ArrowUp` | Move the active option up, wrapping to the last option. |
| `Enter` | Commit the active option and close the list. If no option is active, do nothing. |
| `Escape` | Close the list without changing the committed selection. |
| `Home` / `End` | Move the active option to the first / last filtered option while open. |
| `Tab` | Close the list and move focus normally without committing partial text. |
| Typing | Open the list and filter options by the current term. |
| `Backspace` | Update filtering; clearing the text returns the full option list. |

## Pointer contract

- Clicking or focusing the field opens the list with all eligible options.
- Hovering an option makes it visually active but does not commit it.
- Clicking/tapping an option commits it and closes the list.
- Clicking/tapping the clear action clears the selection and closes the list.
- Clicking outside the component closes the list without committing.

## Filtering contract

- Filtering uses the displayed country name.
- Matching ignores case and accents/diacritics.
- Matching is "contains anywhere" in the name.
- An empty or whitespace-only term returns all eligible options.
- Options remain alphabetically ordered by display name.
- `Unavailable` entries are excluded by the container before reaching the component.

## Visual and theme contract

- The field, listbox, active option, and no-results message use the existing shadow-root CSS variables.
- The component is legible in both light and dark appearance.
- The listbox is visually attached to the field, overlays surrounding content, and scrolls when the filtered list is taller than the available panel height.
- The selected value is visible in the input after selection.
- The layout follows the existing responsive behavior on narrow screens; the listbox must not overflow the viewport horizontally.

## Test contract

Component tests must cover:

1. Default Brazil value rendering.
2. Open-on-focus showing all options.
3. Case-insensitive contains filtering.
4. Accent-insensitive filtering (for example, `sao` matches `São Tomé`).
5. Keyboard navigation and Enter selection.
6. Escape dismissal without changing selection.
7. Clear action invoking `onChange('')`.
8. No-results message for an unmatched term.
9. Exclusion of `Unavailable` values by the container.
10. Existing loading and error states unchanged.
