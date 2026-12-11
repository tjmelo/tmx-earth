# Quickstart — Validate Dark Mode & Data Flow

Prerequisites:
- Node.js (v18+ recommended)
- Yarn (Corepack enabled)

Steps:
1. Install dependencies

```bash
yarn install
```

2. Start dev server

```bash
yarn start
```

3. Validate country data flow
- Open the app at `http://localhost:3000` (or the port printed by the dev server).
- Verify that the country list loads and you can open a country detail view.

4. Validate dark mode
- Toggle the dark mode control in the UI.
- Verify the theme updates immediately across screens.
- Refresh the page and confirm the selected preference persists.

Expected outcomes:
- Country data renders as before.
- Dark mode toggles and persists using `localStorage` key `tmx:appearance`.
