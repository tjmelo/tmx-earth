<div align="center">

# 🌍 TMX Earth

### Explore comprehensive data about any country in the world in a fast, accessible SPA built with specification- and AI-driven engineering.

[![Release](https://img.shields.io/github/release-date/tjmelo/tmx-earth?label=Release&color=brightgreen)](https://github.com/tjmelo/tmx-earth/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/State-Redux%20Toolkit-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)](#docker)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#contributing)

**[🔗 View live demo](https://tjmelo.github.io/tmx-earth/)** · **[🐞 Report a bug](https://github.com/tjmelo/tmx-earth/issues)** · **[📖 Full documentation](DOCS.md)**

</div>

---

<a id="table-of-contents"></a>
## 📌 Table of Contents

- [🔭 Overview](#overview)
- [🖼️ Demo](#demo)
- [✨ Features](#features)
- [🛠️ Tech Stack](#tech-stack)
- [🤖 AI-Driven Engineering — SDD & AIDD](#sdd-aidd)
- [🏗️ Architecture & Project Structure](#architecture)
- [🚀 Getting Started](#getting-started)
- [🐳 Docker](#docker)
- [📜 Available Scripts](#scripts)
- [🧪 Testing & Quality](#testing)
- [📦 Build & Deploy](#build-deploy)
- [🔄 Feature-to-Release Workflow](#feature-release)
- [📖 Documentation](#documentation)
- [🗺️ Roadmap](#roadmap)
- [🤝 Contributing](#contributing)
- [📄 License](#license)
- [🙏 Acknowledgments](#acknowledgments)
- [📊 Project Info](#project-info)

---

<a id="overview"></a>
## 🔭 Overview

**TMX Earth** is a Single Page Application that lets you search, filter, and view detailed information — population, area, languages, currencies, time zones, flags, and more — about any country in the world.

The project started as a case study built on the **REST Countries API v3.1**, but it evolved into a showcase of **integration resilience**: when the primary data source became unstable, the fetching flow was migrated to the `countries.dev` endpoint, with a normalization layer that handles incomplete payloads and explicit loading/error states — keeping the browsing experience stable even when the external provider fails.

Beyond being a data-lookup app, this repository is a showcase of **how a modern front-end project can be driven by Specification-Driven Development (SDD) and supported by AI agents (AIDD)** — see the dedicated section below.

> ℹ️ **[`AGENTS.md`](AGENTS.md)** is the operational source of truth for this repository. Some material in `docs/` and `specs/` is aspirational or historical; trust the code and `AGENTS.md` when in doubt.

**[⬆ back to top](#table-of-contents)**

---

<a id="demo"></a>
## 🖼️ Demo

👉 **[Check out the live preview on GitHub Pages](https://tjmelo.github.io/tmx-earth/)**

<div align="center">
<img src="./public/select-country1.png" alt="Country list with search and filter" width="45%" />
<img src="./public/select-country2.png" alt="Detail screen for a selected country" width="45%" />
</div>

**[⬆ back to top](#table-of-contents)**

---

<a id="features"></a>
## ✨ Features

| | Feature | What was built |
|---|---|---|
| 🔍 | **Search & Filter** | Instantly find any country in the full list |
| 📊 | **Rich country data** | Population, area, languages, currencies, time zones, flags, and continents |
| 🎨 | **Responsive design** | Layout adapted for desktop, tablet, and mobile, with persisted light/dark theme |
| ⚡ | **Performance** | Optimized build with Webpack 5 and Core Web Vitals monitoring |
| 🧪 | **Test coverage** | Jest + React Testing Library suite, coverage enabled by default |
| 📡 | **Data resilience** | Migration to the `countries.dev` endpoint, normalization of incomplete payloads, and clear loading/error feedback |
| 🌐 | **Continuous deployment** | Automated publishing to GitHub Pages via the `Deploy` workflow and `gh-pages` |
| 📦 | **Automated releases** | Semantic versioning via `semantic-release` plus Docker images published to Docker Hub and GHCR |

**[⬆ back to top](#table-of-contents)**

---

<a id="tech-stack"></a>
## 🛠️ Tech Stack

The actual stack, pulled directly from `package.json` and `config/`:

| Layer | Technology | Role in the project |
|---|---|---|
| **UI** | React 19.3 + React DOM | Core component library |
| **Language** | TypeScript 5.4 (`strict` mode in `tsconfig.json`) | Static typing across the codebase |
| **Global state** | Redux Toolkit 2 + React Redux 9 | Selected-country UI state (`country` slice) |
| **Remote data** | TanStack Query v5 + Axios | Fetching, caching, and normalization of country data |
| **Styling** | SCSS/Sass, `shadowStyles` (M3-like tokens), Bootstrap 5 (CDN) | Theme injected into an open Shadow DOM |
| **Style quality** | Stylelint (`stylelint-config-standard`) | SCSS linting |
| **Build** | Webpack 5 + Babel (`config/webpack.common\|dev\|prod.ts`) | Dev server, production bundle, and Module Federation (`./TmxEarth`) |
| **Testing** | Jest (via `react-scripts`) + React Testing Library + `jest-dom` | Unit and component tests, coverage by default |
| **Code linting** | ESLint (`react-app`, `react-app/jest`) | Code standards |
| **Performance** | `web-vitals` | Real in-browser performance metrics |
| **Deploy** | `gh-pages` + `serve` | GitHub Pages publishing and local build preview |
| **Release** | `semantic-release` + `gh` CLI | Conventional Commit-based tags, GitHub releases, and release PR |
| **Containers** | Docker + Docker Compose | Isolated development/runtime images |

> 💡 The current visual theme is a custom M3-inspired layer injected into a Shadow DOM. A migration to the **official Material Design 3 library** is specified under [`specs/003-material-design-m3`](specs/003-material-design-m3) — it is a target direction, not the current implementation.

**[⬆ back to top](#table-of-contents)**

---

<a id="sdd-aidd"></a>
## 🤖 AI-Driven Engineering — SDD & AIDD

This is what sets TMX Earth apart: the project isn't just *coded with the help of AI* — it's **structured** for it, combining two complementary practices that are becoming industry standard for teams that work with AI agents on a daily basis.

### 🧭 SDD — Specification-Driven Development

The repository follows the **Spec Kit** model (evidenced by the `.specify/` folder), where no meaningful feature ships without first going through a formal flow:

```
Constitution  →  Specification  →  Plan  →  Tasks  →  Implementation  →  Validation
(.specify)        (spec.md)      (plan.md)  (tasks.md)     (AI + dev)    (quickstart.md)
```

What's concretely in place in the project:

- **`.specify/memory/constitution.md`** — an engineering constitution laying out non-negotiable principles for any contribution, human or AI-generated: consistent React architecture, strict typing, scalable component organization, UX/accessibility consistency, and mandatory automated tests before merging.
- **`specs/<NNN-feature-name>/`** — every meaningful feature gets its own folder with `spec.md` (user stories, acceptance criteria, and a clarifications log), `plan.md`, and `tasks.md`.
- **`specs/003-material-design-m3`** — a Draft spec defining the adoption of the official **Material Design 3** library as the single source of visual truth, with a `quickstart.md` manual validation checklist (app smoke test, light/dark toggle and persistence, keyboard navigation, color contrast, and production build verification).
- **GitHub Issues** — issue tracking, triage labels, and sub-issues live in GitHub; see [`docs/agents/issue-tracker.md`](docs/agents/issue-tracker.md) and [`docs/agents/triage-labels.md`](docs/agents/triage-labels.md).

### ⚡ AIDD — AI-Driven Design & Development

While SDD guarantees the *what* and the *why*, AIDD speeds up the *how*:

- **`AGENTS.md`** — the operational guide for AI agents working in this repo (architecture, conventions, commands, and known drift).
- **`.cursor/skills/`** — reusable skills packaged for AI agents (Cursor), standardizing how AI should prototype, review, and generate code within the project's conventions.
- **`docs/.instructions.md`** — an instructions file dedicated to AI agents, referenced in the documentation hub as the entry point for any assistant (Copilot, Cursor, Claude Code, etc.) to understand the project's context before generating code.
- **Practical use** — rapid prototyping of UI ideas, theme token suggestions, support in accessibility reviews, and drafting documentation/changelogs, always with **mandatory human review** before any output is merged into the code.

> In practice: AI proposes and accelerates; the project's specification and constitution define the boundaries; human review decides what lands on `main`.

**[⬆ back to top](#table-of-contents)**

---

<a id="architecture"></a>
## 🏗️ Architecture & Project Structure

```
tmx-earth/
├── .specify/                 # Constitution, templates, and the SDD flow engine (Spec Kit)
├── .cursor/skills/           # Reusable AI skills (AIDD)
├── .github/workflows/        # CI (checkout-ci, codeql, image publish) and Deploy
├── specs/                    # Per-feature specifications (spec.md, plan.md, tasks.md)
├── docs/                     # Documentation and AI agent guides
├── config/                   # Webpack configuration (common/dev/prod)
├── public/                   # Static assets
├── src/
│   ├── components/           # React components (Countries/, Load/, Mount/, Skeleton/)
│   ├── feature/country/      # Redux slice for the "country" domain
│   ├── service/              # API calls and response normalization (request.ts)
│   ├── model/                # Axios instance (api.ts)
│   ├── hooks/                # Appearance preference hook
│   ├── store/                # Redux store configuration
│   ├── styles/               # Global SCSS and Shadow DOM styles
│   ├── utils/                # Formatting/order/storage/style-scope helpers
│   ├── interfaces/           # Shared TypeScript types
│   ├── constants/            # Application constants
│   └── App.tsx               # Root component (providers + Shadow DOM portal)
├── build/                    # Production build output
├── Dockerfile / compose.yml  # Containerization
├── AGENTS.md                 # Operational guide for AI agents
├── .releaserc.json           # semantic-release configuration
├── DOCS.md                   # Documentation hub
└── package.json
```

**[⬆ back to top](#table-of-contents)**

---

<a id="getting-started"></a>
## 🚀 Getting Started

### Prerequisites

- **Node.js 22+** (`engines.node: ">=22"` in `package.json`; CI and Docker use Node 22)
- **Yarn 1.22.22** via Corepack — **Yarn is the only supported package manager** (do not use `npm` or `pnpm`; `yarn.lock` is the lockfile)
- **Git**
- Optional for deploying/releasing: **[GitHub CLI (`gh`)](https://cli.github.com/)** authenticated with access to `tjmelo/tmx-earth`

### 1️⃣ Clone the repository

```bash
git clone https://github.com/tjmelo/tmx-earth.git
cd tmx-earth
```

### 2️⃣ Enable Yarn and install dependencies

```bash
corepack enable
yarn install                # or: yarn install --frozen-lockfile (as in CI)
```

### 3️⃣ Start the development server

```bash
yarn start
```

The app opens automatically at **`http://localhost:3000`** (`config/webpack.dev.ts`, hot reload enabled). To use a different port:

```bash
PORT=4000 yarn start
```

### 4️⃣ Verify your local changes (optional but recommended)

```bash
yarn stylelint             # lint SCSS
yarn test                  # Jest + RTL with coverage
yarn build                 # production bundle in build/
yarn serve                 # preview build/ at http://localhost:3000
```

**[⬆ back to top](#table-of-contents)**

---

<a id="docker"></a>
## 🐳 Docker

The [`Dockerfile`](Dockerfile) uses `node:22-alpine`, installs dependencies with `yarn install --frozen-lockfile`, exposes port **3000**, and runs `yarn start`.

### Option 1 — Build locally with Docker Compose

```bash
git clone https://github.com/tjmelo/tmx-earth.git
cd tmx-earth
docker compose up --build
```

The app will be available at `http://localhost:3000`.

### Option 2 — Pull a published image

Release images are pushed to **Docker Hub** (`tmwd/tmx-earth`) and **GHCR** (`ghcr.io/tjmelo/tmx-earth`) with the release version, major.minor, major, and `latest` tags:

```bash
docker pull tmwd/tmx-earth:latest
docker run -p 3000:3000 tmwd/tmx-earth:latest
```

Or pin a specific version (e.g. `2.1.0`):

```bash
docker pull tmwd/tmx-earth:2.1.0
docker run -p 3000:3000 tmwd/tmx-earth:2.1.0
```

> Images are published automatically by the `Deploy` workflow whenever a new release tag is created, or manually via the **Publish Docker image** / **image-docker-ci** workflows (`workflow_dispatch`).

**[⬆ back to top](#table-of-contents)**

---

<a id="scripts"></a>
## 📜 Available Scripts

| Script | Command | What it does |
|---|---|---|
| Development | `yarn start` | Starts the dev server with hot reload on port 3000 (`config/webpack.dev.ts`) |
| Tests | `yarn test` | Runs the Jest suite with coverage enabled (`--watchAll=false`) |
| Style linting | `yarn stylelint` | Validates `**/*.scss` |
| Build | `yarn build` | Generates the production bundle in `build/` (`config/webpack.prod.ts`) |
| Build preview | `yarn serve` | Serves `build/` locally at `http://localhost:3000` |
| Deploy | `yarn deploy` | Runs `gh workflow run deploy.yml --ref main` (requires authenticated `gh` CLI) |
| Release | `yarn release` | Runs `semantic-release` (executed inside the `Deploy` workflow, not normally locally) |

**[⬆ back to top](#table-of-contents)**

---

<a id="testing"></a>
## 🧪 Testing & Quality

```bash
yarn stylelint             # SCSS lint
yarn test                  # full Jest suite + coverage (enabled by default)
yarn build                 # production bundle / compile sanity check
```

- **Framework:** Jest, run via `react-scripts test`, with `--collect-coverage` baked into the script.
- **Component tests:** React Testing Library + `@testing-library/jest-dom`.
- **Key test locations:** `src/components/___tests__/ListCountries.spec.tsx`, `src/service/request.spec.ts`, and other `*.spec.ts(x)` / `__tests__` folders alongside the code.
- **Code linting:** ESLint (`react-app`, `react-app/jest`).
- **Style linting:** Stylelint with `stylelint-config-standard`.
- **Automated CI:**
  - `.github/workflows/checkout-ci.yml` (**Tasks TMX Earth runner**) runs on every `push`: Node 22 + `corepack enable` + `yarn install --frozen-lockfile` + `yarn stylelint` + `yarn test`.
  - `.github/workflows/codeql.yml` runs CodeQL JS/TS analysis on pushes and PRs to `main` (plus a weekly schedule).

**[⬆ back to top](#table-of-contents)**

---

<a id="build-deploy"></a>
## 📦 Build & Deploy

### Local production build

```bash
yarn build
yarn serve
# → http://localhost:3000
```

### Deploy to GitHub Pages

**Prerequisites**

- An authenticated GitHub CLI with access to `tjmelo/tmx-earth`:
  ```bash
  gh auth login
  gh auth status
  ```
- Your changes must already be merged into `main` and up to date:
  ```bash
  git checkout main
  git pull origin main
  ```
- Repository Actions permissions (`contents: write`, `packages: write`, `pull-requests: write`) and secrets `DOCKER_USERNAME` / `DOCKER_PASSWORD` (for Docker Hub publishing). `GITHUB_TOKEN` is provided automatically.

**Trigger the Deploy workflow** (there is **no push/merge trigger** — merging into `main` alone does not deploy, tag, or release):

```bash
yarn deploy
# equivalent to: gh workflow run deploy.yml --ref main
```

Alternatively, go to **GitHub → Actions → Deploy → Run workflow** and select `main`.

**What `.github/workflows/deploy.yml` does**

1. Checks out `main` with full history, sets up Node 22, enables Corepack, and runs `yarn install --frozen-lockfile`.
2. Runs `yarn stylelint`, `yarn test`, and `yarn build`.
3. Publishes `build/` to GitHub Pages (`https://tjmelo.github.io/tmx-earth/`) via `peaceiris/actions-gh-pages`.
4. Runs `yarn release` (`semantic-release`, configured in [`.releaserc.json`](.releaserc.json)) from the `release/next` branch because `main` is protected:
   - Determines the next version from **Conventional Commits** (`feat:` → minor, `fix:` → patch, `BREAKING CHANGE:` → major).
   - Commits the version bump to `package.json`, creates the `vX.Y.Z` tag and a GitHub Release with generated notes (no npm publish).
   - Opens (or updates) a `chore(release): vX.Y.Z` PR from `release/next` into `main` with auto-merge enabled, so the version bump lands on `main`.
5. When a new tag is created, the `publish-docker` job builds and pushes `tmwd/tmx-earth` and `ghcr.io/tjmelo/tmx-earth` with `X.Y.Z`, `X.Y`, `X`, and `latest` tags. Pushing a `v*` tag manually also triggers this Docker publishing job.

> 💡 If there are no releasable commits since the last tag, `semantic-release` creates no new version, tag, GitHub Release, or Docker images — GitHub Pages is still updated. If auto-merge is disabled for the repository, merge the `chore(release): vX.Y.Z` PR manually.

**[⬆ back to top](#table-of-contents)**

---

<a id="feature-release"></a>
## 🔄 Feature-to-Release Workflow

End-to-end steps to take a feature from idea to a deployed, versioned release.

### 1. Create or pick up an issue

Issues are tracked in GitHub using the `gh` CLI (see [`docs/agents/issue-tracker.md`](docs/agents/issue-tracker.md)):

```bash
gh issue create --title "Add country filter by region" --body "Describe the expected behavior and acceptance criteria."
gh issue view <number> --json number,title,body,labels,comments
gh issue edit <number> --add-label "ready-for-agent"   # or: needs-triage, needs-info, ready-for-human, wontfix
```

Use GitHub sub-issues / native dependencies (`gh issue create --parent <n>`, `--blocked-by <n>`) to break down larger work.

### 2. Write the spec (for larger features)

Follow the SDD flow in `.specify/memory/constitution.md` and add `specs/<NNN-feature-name>/`:

- `spec.md` — user stories, acceptance criteria, clarifications
- `plan.md` — design and technical approach
- `tasks.md` — implementation checklist
- `quickstart.md` — manual validation steps where applicable

### 3. Create a branch from `main`

```bash
git checkout main
git pull origin main
git checkout -b feat/<short-feature-name>     # or fix/<short-name>
```

### 4. Implement the feature

Keep the existing architecture boundaries (from [`AGENTS.md`](AGENTS.md)):

- **Redux Toolkit** for selected-country UI state; **TanStack Query + Axios** for remote data.
- Keep API normalization defensive (`src/service/request.ts`): missing provider fields should fall back to `'Unavailable'` or safe empty values.
- Styles affecting the app UI must work inside the **Shadow DOM** (`src/styles/shadowStyles.ts` and `src/utils/styleScope.ts`).
- Preserve the Module Federation exposed module `./TmxEarth` in `config/webpack.common.ts`.
- Use **Yarn only**, TypeScript `strict`, and add/update tests alongside the code.

### 5. Validate locally

```bash
yarn stylelint
yarn test
yarn build
yarn serve                 # or yarn start to iterate with hot reload
```

### 6. Commit using Conventional Commits

```bash
git commit -m "feat: add country filter by region"
git commit -m "fix: handle missing flag URL"
git commit -m "docs: update README release steps"
# Breaking change:
git commit -m "feat!: change selected-country state shape

BREAKING CHANGE: consumers must read the new country code field."
```

Commit messages drive the release version: `feat:` → minor, `fix:` → patch, `BREAKING CHANGE:` → major. `docs:`, `chore:`, `style:`, etc. do not trigger a release on their own.

### 7. Open a Pull Request and merge to `main`

```bash
git push -u origin feat/<short-feature-name>
gh pr create --fill
gh pr status
```

- The **Tasks TMX Earth runner** CI runs `yarn stylelint` and `yarn test` on the push; **CodeQL** analyzes JS/TS.
- Complete human review, resolve feedback, and merge the PR into `main`. Merging alone **does not** deploy or release.

### 8. Deploy and release

```bash
gh auth login                       # skip if already authenticated
git checkout main && git pull origin main
yarn deploy                         # gh workflow run deploy.yml --ref main
```

Follow the run in **GitHub → Actions → Deploy**. On success:

- The updated app is live at **https://tjmelo.github.io/tmx-earth/**.
- `semantic-release` creates tag **`vX.Y.Z`** and a **[GitHub Release](https://github.com/tjmelo/tmx-earth/releases)** with generated release notes.
- The `chore(release): vX.Y.Z` PR lands the `package.json` version bump on protected `main` (merge it manually if auto-merge is not enabled).
- Docker images `tmwd/tmx-earth:X.Y.Z` and `ghcr.io/tjmelo/tmx-earth:X.Y.Z` (plus `latest`) are published.

### 9. Verify the release

```bash
gh release view                                  # latest GitHub Release
gh release list --limit 5
git fetch --tags && git tag --list | tail -n 5
```

Also check the live demo, the `vX.Y.Z` tag, and the Docker images. If the feature needs a follow-up fix, repeat steps 3–8 with a `fix:` commit (patch bump).

**[⬆ back to top](#table-of-contents)**

---

<a id="documentation"></a>
## 📖 Documentation

Start with [`AGENTS.md`](AGENTS.md) for operational guidance and [`DOCS.md`](DOCS.md) for the documentation hub:

| Document | Purpose |
|---|---|
| **[AGENTS.md](AGENTS.md)** | Operational source of truth: architecture, conventions, commands, known drift |
| **[docs/INDEX.md](docs/INDEX.md)** | Navigation hub — start here |
| **[docs/agents/issue-tracker.md](docs/agents/issue-tracker.md)** | GitHub Issues conventions (`gh` CLI) |
| **[docs/agents/triage-labels.md](docs/agents/triage-labels.md)** | Canonical triage labels |
| **[docs/PROJECT_ANALYSIS.md](docs/PROJECT_ANALYSIS.md)** | Architecture and design patterns (partially historical) |
| **[docs/.instructions.md](docs/.instructions.md)** | Context guide for AI agents |
| **[docs/DEVELOPMENT_GUIDELINES.md](docs/DEVELOPMENT_GUIDELINES.md)** | Coding standards and best practices |
| **[docs/ARCHITECTURE_PATTERNS.md](docs/ARCHITECTURE_PATTERNS.md)** | Features and technical roadmap |
| **[docs/QUICK_REFERENCE.md](docs/QUICK_REFERENCE.md)** | Commands and file locations |
| **[docs/DOCUMENTATION_HUB.md](docs/DOCUMENTATION_HUB.md)** | Complete documentation index |
| **[specs/](specs/)** | Source of truth for the SDD flow — specs, plans, and tasks per feature |

**[⬆ back to top](#table-of-contents)**

---

<a id="roadmap"></a>
## 🗺️ Roadmap

- [ ] **E2E tests** (Cypress / Playwright) covering search, selection, and the detail screen
- [ ] **Accessibility audit** with automated checks (axe) in CI + manual WCAG review
- [ ] **Internationalization (i18n)** — extract UI strings and support multiple locales
- [ ] **PWA & offline cache** for offline country browsing
- [ ] **Visual regression tests** to catch unintended style regressions
- [ ] **Centralized design tokens** — evolve into a standalone design system package
- [ ] **Performance budgets** with Lighthouse/CI monitoring
- [ ] **CI pipeline** parallelizing lint/test/build and publishing coverage reports
- [ ] **Storybook** for an isolated component catalog
- [ ] **API resilience** — retry/backoff and local fallback layers
- [ ] **Adopt the official Material Design 3 library** — specified in [`specs/003-material-design-m3`](specs/003-material-design-m3)

**[⬆ back to top](#table-of-contents)**

---

<a id="contributing"></a>
## 🤝 Contributing

Contributions are welcome! See the **[Feature-to-Release Workflow](#feature-release)** above for the complete step-by-step process. In short:

1. **For larger features**, start with a specification under `specs/` and an issue in GitHub before writing code.
2. **Branch off `main`**: `git checkout -b feat/your-feature-name`
3. **Use Conventional Commits**: `feat:`, `fix:`, `docs:`, `BREAKING CHANGE:`
4. **Follow the code standards:**
   - Yarn only, Node 22+, TypeScript `strict`, tests for new behavior
   - Follow [`AGENTS.md`](AGENTS.md) and the guidelines in `docs/DEVELOPMENT_GUIDELINES.md`
   - Run `yarn stylelint`, `yarn test`, and `yarn build` before opening a PR
5. **Push your branch and open a Pull Request**: `git push origin feat/your-feature-name` (or `gh pr create --fill`), then wait for CI and human review.

**[⬆ back to top](#table-of-contents)**

---

<a id="license"></a>
## 📄 License

This project is licensed under the **[MIT License](https://opensource.org/license/mit)**.

**[⬆ back to top](#table-of-contents)**

---

<a id="acknowledgments"></a>
## 🙏 Acknowledgments

- 🔁 **`countries.dev`** — data endpoint adopted during the resilience migration
- ⚛️ **[React](https://react.dev/)** — UI framework
- 🧭 **[Spec Kit](https://github.com/github/spec-kit)** — the SDD methodology behind the `.specify/` flow

**[⬆ back to top](#table-of-contents)**

---

<a id="project-info"></a>
## 📊 Project Info

| Info | Detail |
|---|---|
| **Version** | 2.1.0 (`package.json`; updated automatically by `semantic-release`) |
| **Type** | React SPA (Shadow DOM UI, exposed as Module Federation `./TmxEarth`) |
| **Runtime** | Node 22+, Yarn 1.22.22 |
| **Data API** | `countries.dev` (migrated from REST Countries v3.1) |
| **Hosting** | GitHub Pages (`https://tjmelo.github.io/tmx-earth/`) |
| **Publishing** | `yarn deploy` → `Deploy` workflow (`gh-pages`, `semantic-release`, Docker images) |
| **Methodology** | SDD (Spec Kit) + AIDD |

---

<div align="center">

**🔥 Happy coding! Feel free to contribute and make this project even better.**

[⬆ Back to top](#-tmx-earth)

</div>
