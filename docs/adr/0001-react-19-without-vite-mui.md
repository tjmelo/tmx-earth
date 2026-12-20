# React 19 without a Vite/MUI migration

We upgraded React to 19 while keeping Webpack 5, the custom M3-like shadow-DOM styling, and `react-scripts test` where it still works, even though `.specify/memory/constitution.md` mandates Vite and MUI for new development. Migrating build and styling in the same change would have turned a runtime upgrade into a rebuild of the shadow-root styling and test setup. The constitution remains aspirational until a dedicated migration is chosen.

Considered options: full Vite + MUI migration — rejected as out of scope for this upgrade, with no benefit tied specifically to React 19.
