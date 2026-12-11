# Feature Specification: Country Input Autocomplete

**Feature Branch**: `005-country-autocomplete`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Update the input behavior. I need the input with autocomplete like this: https://mui.com/material-ui/react-autocomplete/."

## Clarifications

### Session 2026-12-11

- Q: How should typed text match country names in the suggestion list? → A: Contains anywhere in the country name (case- and accent-insensitive), matching the common autocomplete default.
- Q: What should the autocomplete show when the application first loads? → A: Preserve today's pre-selected behavior but start with Brazil instead of Angola.
- Q: When the user clears the country field, what should happen to the selection and the details area? → A: The field returns to its empty placeholder and the details area shows the existing "Type the name of a country" prompt, with no stale details.
- Q: When should the suggestion list open? → A: On focus or click, showing all available countries, then filtering as the user types.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find a country by typing (Priority: P1)

A visitor can type part of a country name into the country field and see a filtered list of matching suggestions, then choose the desired country from that list.

**Why this priority**: Typing to narrow the list is the core value of the change; it makes finding a country faster than scanning a long dropdown.

**Independent Test**: A user can open the application, type a few letters of a known country name, see the list narrow to matching countries, and select one to view its details.

**Acceptance Scenarios**:

1. **Given** the application is loaded and country data is available, **When** the user focuses the country field, **Then** the field opens a suggestion list of all available countries and accepts typed text.
2. **Given** the country field contains typed text, **When** the user continues typing, **Then** the suggestion list updates to show only countries whose names match the typed text, ignoring letter case.
3. **Given** a suggestion list is visible, **When** the user chooses a country, **Then** that country becomes the selected country and its details are displayed.
4. **Given** a country is selected, **When** the user types to search again, **Then** the field allows a new search without losing the ability to see the current selection.

---

### User Story 2 - Select a country using only the keyboard (Priority: P2)

A visitor who cannot or prefers not to use a pointing device can operate the country field entirely from the keyboard, including moving through suggestions and confirming a selection.

**Why this priority**: The previous control was keyboard-friendly, and the replacement must not reduce accessibility or exclude keyboard users.

**Independent Test**: A user can tab to the country field, type a search term, move through suggestions with the arrow keys, select with the Enter key, and dismiss the list with Escape, without using a mouse.

**Acceptance Scenarios**:

1. **Given** the country field has focus, **When** the user presses the down or up arrow key, **Then** the active suggestion moves accordingly and is visibly distinguishable.
2. **Given** an active suggestion is highlighted, **When** the user presses Enter, **Then** that suggestion is selected and the suggestion list closes.
3. **Given** the suggestion list is open, **When** the user presses Escape, **Then** the list closes without changing the current selection.
4. **Given** the user is navigating suggestions with the keyboard, **When** they use a screen reader, **Then** the field is announced as a country selection control and the active suggestion is announced.

---

### User Story 3 - Recover from empty or unmatched searches (Priority: P3)

A visitor who types text that matches no country receives clear feedback and can easily return to a valid selection.

**Why this priority**: Well-handled empty results prevent users from believing the application is broken when a search simply has no match.

**Independent Test**: A user can type a string that matches no country, see a clear no-results message, clear the text, and select a valid country afterward.

**Acceptance Scenarios**:

1. **Given** the user has typed text that matches no country, **When** the suggestions are shown, **Then** the user sees a clear message that no countries were found.
2. **Given** a no-results message is shown, **When** the user clears the typed text, **Then** the full set of available countries becomes available again.
3. **Given** a country is currently selected, **When** the user clears the field, **Then** the field shows its empty placeholder and the details area shows the "Type the name of a country" prompt.

---

### Edge Cases

- What happens when the country data source fails to load, is still loading, or returns no countries?
- How does the field behave when the currently selected country is not present in the loaded list?
- How are country names containing accents or special characters matched when the user types the unaccented form?
- What happens when the user types text and leaves the field without choosing a suggestion?
- How does the field behave when the user pastes text, uses autocomplete, or enters only whitespace?
- How does the suggestion list behave when the country list is very large or the field is used on a small screen?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST replace the country dropdown with a single-select autocomplete field that accepts typed input and suggests matching countries.
- **FR-002**: The system MUST present country suggestions as the user types, showing countries whose displayed name contains the typed text anywhere in the name, without regard to letter case.
- **FR-003**: The system MUST match countries by their displayed name, including names containing spaces or punctuation, and MUST match names regardless of accents or diacritics (for example, typing "sao" matches "São Tomé").
- **FR-004**: The system MUST allow the user to select a suggested country, and selecting a suggestion MUST update the currently selected country and its displayed details.
- **FR-005**: The system MUST keep the selected country visually identifiable in the field after a selection is made.
- **FR-006**: The system MUST support keyboard navigation of the suggestion list, including moving the active suggestion with arrow keys, confirming with Enter, and dismissing with Escape.
- **FR-007**: The system MUST expose the control with accessible semantics, including an accessible name, the expanded/collapsed state of the suggestion list, the active suggestion, and the currently selected value.
- **FR-008**: The system MUST show a clear no-results message when the typed text matches no available country.
- **FR-009**: The system MUST allow the user to clear the typed text and return to the full list of available countries.
- **FR-010**: The system MUST NOT treat arbitrary typed text as a selected country unless it corresponds to a valid country option.
- **FR-011**: The system MUST preserve the existing loading, error, and unavailable-data feedback while the country list is being retrieved.
- **FR-012**: The system MUST preserve the current visual theme, including light and dark appearance, and keep the field and suggestion list legible in both.
- **FR-013**: The system MUST keep the existing country detail behavior unchanged once a country is selected.
- **FR-014**: The system MUST provide a way to clear the current selection, return the field to its empty placeholder state, and replace the details area with the existing empty-state prompt instead of stale country details.
- **FR-015**: The system MUST start with Brazil selected and show Brazil's details on first load, replacing the previous Angola default.

### Key Entities

- **Country**: A country available from the country data source, identified by its display name and used to retrieve details.
- **Country Selection**: The country currently chosen by the user and shown in the field; it determines which details are displayed.
- **Suggestion List**: The filtered set of country options presented while the user types or focuses the field.
- **Search Term**: The text entered by the user that determines which country suggestions are shown.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can locate and select a target country by typing a partial name in under 10 seconds during representative testing.
- **SC-002**: At least 95% of country searches with a valid partial name present the correct country in the suggestion list.
- **SC-003**: Keyboard-only users can complete the full search-and-select flow without using a pointing device.
- **SC-004**: The country field remains usable and understandable in both light and dark appearance, with no loss of contrast or focus visibility.
- **SC-005**: Existing country detail viewing continues to work for 100% of selections made through the new field.

## Assumptions

- The field supports a single country selection at a time, matching the current behavior.
- The application starts with Brazil selected instead of the previous Angola default.
- Users select from available country options; free-form text is not treated as a valid country.
- Suggestions appear when the field receives focus and continue to filter as the user types.
- The interaction follows the commonly used autocomplete/combobox pattern referenced by the requester.
- Existing country data, loading behavior, and detail rendering remain the source of truth for what is displayed.
- Visible field copy (label, placeholder, and no-results message) continues in the same language as today's selector (Portuguese).
- Small-screen behavior reuses the application’s existing responsive layout conventions.
