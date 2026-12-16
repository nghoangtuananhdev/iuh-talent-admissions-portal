# IUH Talent Admissions Portal

> Cổng thông tin xét tuyển **Cử nhân tài năng (CNTN)** và **Kỹ sư tài năng (KSTN)** — Trường Đại học Công nghiệp TP.HCM (IUH).
> A role-aware web portal that runs the full talent-program admissions lifecycle: public discovery → student application → multi-level review and approval → published results and class records.

[![Stack](https://img.shields.io/badge/React-19-149eca)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff)](https://vite.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-node%3A%3Atest-3fb950)](https://nodejs.org/api/test.html)

---

## Overview

The portal models the real academic hierarchy `Khoa → Ngành → Lớp` and the institutional approval chain rather than a generic CRUD admin panel. Every screen is scoped by the signed-in user's role and organizational scope.

**Current status:** frontend prototype. All data lives in an in-memory mock backend persisted to `localStorage` (`iuh_talent_v3_db`). No server, no real authentication, no external services.

### Feature highlights

| Area | Capabilities |
|---|---|
| Public site | Landing page, active admission rounds, eligibility info, login / register / password recovery |
| Student | Application wizard with document upload, draft & submit, supplemental requests, eligibility-maintenance applications, profile, notifications |
| Lecturer | Class dashboard, application review, criteria reference, class reports, student password reset |
| Program head (Trưởng ngành) | Major dashboard, CN/KSTN class management, student roster import, review queue, list confirmation, lecturer scoping |
| Faculty leadership (Lãnh đạo khoa) | Faculty dashboard, major & class management, criteria sets, faculty-level approval, reports |
| Training office (Phòng Đào tạo) | School-wide dashboard, applications/classes lookup, final approval & result publication, reports, audit log |
| Administrator | Faculty/major catalog, classes, staff & student accounts, permissions, admission rounds, system configuration, audit log, email outbox |
| Cross-cutting | Role/scope-based permissions, status machines for applications and rounds, ranking & scoring, notifications, audit trail, export, synchronous multi-step approval flow |

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI library | React 19.2 (`react`, `react-dom`) |
| Build tool | Vite 8 (`@vitejs/plugin-react`) with multi-page build (7 HTML entries) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` + project design tokens (`src/styles.css`, `DESIGN.md`) |
| Icons | `lucide-react` |
| Motion | `motion` |
| 3D / hero visuals | `three` |
| State & data | React context + custom mock service layer (`src/mock`) |
| Tests | Node.js built-in test runner (`node --test`) |
| Package manager | pnpm 11 (lockfile committed) |
| Runtime | Node.js ≥ 20 (Node 22 LTS recommended) |
| CI/CD | GitHub Actions → GitHub Pages (`.github/workflows/deploy-pages.yml`) |

---

## Project Structure

```
.
├── index.html                      # Public entry (landing, auth, public pages)
├── quan-tri-vien.html              # Admin workspace entry
├── dai-dien-phong-dao-tao.html     # Training office entry
├── ban-lanh-dao-khoa.html          # Faculty leadership entry
├── chu-nhiem-nganh.html            # Program head entry
├── giang-vien-phu-trach.html       # Lecturer entry
├── sinh-vien.html                  # Student entry
├── vite.config.js                  # Multi-page build + dev server config
├── run.sh / RUN.bat                # One-command local launcher (bash / Windows)
├── TEST.sh / TESTING.bat           # Full verification runner
├── src/
│   ├── main.jsx                    # Bootstraps React, picks role from <body data-role>
│   ├── App.jsx                     # Provider composition + router host
│   ├── app/                        # Router, route table, menus, AuthGate, workspace shell
│   ├── components/                 # Shared UI: layout, primitives (Button, Panel…), tables
│   ├── data/                       # Page metadata, status definitions
│   ├── domain/                     # Pure business logic + unit tests
│   │   ├── application-machine.js  # Application status machine
│   │   ├── round-machine.js        # Admission round lifecycle
│   │   ├── permissions.js          # Role & scope resolution
│   │   ├── scoring.js / ranking.js # Criteria scoring, ranking, publish rules
│   │   └── *.test.js
│   ├── features/                   # Feature modules grouped by role/domain function
│   ├── hooks/                      # Reusable React hooks
│   ├── mock/                       # In-memory backend
│   │   ├── schema.js               # DB shape + schema version
│   │   ├── seed/                   # Demo dataset (accounts, classes, applications…)
│   │   ├── services/               # Service modules behind the mock client
│   │   ├── persistence.js          # localStorage persistence
│   │   └── client.js               # Async client facade used by the UI
│   ├── styles.css                  # Tailwind layers + design tokens
│   └── dev/Gallery.jsx             # Component gallery (?gallery in dev only)
├── assets/                         # IUH brand assets, fonts, images
├── coding_plan/                    # Implementation plan, UAT guide, demo script
├── PRODUCT.md                      # Product brief, users, constraints
├── DESIGN.md                       # Visual system & design tokens
├── NGHIEP-VU.md                    # Business rules (Vietnamese)
└── .github/
    ├── pull_request_template.md
    └── workflows/deploy-pages.yml
```

---

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | ≥ 20 (22 LTS recommended) | `node --version` |
| pnpm | 11.x | `corepack enable` then `corepack prepare pnpm@11.9.0 --activate` |
| Git | any recent | |

> `npm` also works (`npm install`, `npm run dev`), but `pnpm-lock.yaml` is the committed lockfile — prefer pnpm so CI and local installs match.

---

## Installation

```bash
# 1. Clone
git clone https://github.com/nghoangtuananhdev/iuh-talent-admissions-portal.git
cd iuh-talent-admissions-portal

# 2. Install dependencies
corepack enable
pnpm install
```

---

## Environment Variables

The prototype requires **no environment variables** — the mock backend and all configuration are bundled. Nothing is read from `import.meta.env` except Vite's built-in `DEV` flag.

Optional runtime variables (launcher scripts only):

| Variable | Default | Purpose |
|---|---|---|
| `KSTN_PORT` | `5173` | Port used by `run.sh` / `RUN.bat` |

If you add real backend configuration later, create `.env.local` (git-ignored) and document every new variable here. Never commit `.env`, `.env.*`, keys or tokens.

---

## Run

```bash
pnpm dev          # Vite dev server → http://127.0.0.1:5173/
```

Or use the launchers (they validate Node.js and the port, then start Vite):

```bash
bash run.sh               # Linux / macOS
RUN.bat                   # Windows (double-click)
KSTN_PORT=5174 bash run.sh
```

### Entry points

| Role | URL |
|---|---|
| Public | `http://127.0.0.1:5173/` |
| Admin | `/quan-tri-vien.html` |
| Training office | `/dai-dien-phong-dao-tao.html` |
| Faculty leadership | `/ban-lanh-dao-khoa.html` |
| Program head | `/chu-nhiem-nganh.html` |
| Lecturer | `/giang-vien-phu-trach.html` |
| Student | `/sinh-vien.html` |
| Component gallery (dev only) | `http://127.0.0.1:5173/?gallery` |

### Demo accounts

All seeded accounts use the password `demo1234`.

| Username | Role | Scope |
|---|---|---|
| `quantri` | Administrator | whole system |
| `GV900` | Training office | whole school |
| `GV004` | Faculty leadership | Faculty of IT |
| `GV005` | Program head | Software Engineering major |
| `GV001` | Lecturer | KTPM K20 class |
| `21094501` | Student | demo student |

Data is stored in `localStorage` under `iuh_talent_v3_db`. To reset the demo dataset, clear site data for `127.0.0.1:5173` and reload.

---

## Testing & Verification

```bash
pnpm test         # Unit tests (node --test src/**/*.test.js)
pnpm verify       # Tests + production build
bash TEST.sh      # Full check (tests, route/render verification, isolated build)
TESTING.bat       # Windows equivalent
```

`TEST.sh` never touches `dist/`; it builds into a temporary directory.

---

## Build & Deployment

```bash
pnpm build        # → dist/ (multi-page, base "./")
pnpm preview      # Serve the production build locally
```

`.github/workflows/deploy-pages.yml` builds with pnpm and deploys `dist/` to GitHub Pages on every push to `main` (and via manual dispatch).

> The repository is **private**. GitHub Pages on the Free plan requires a public repository or a paid plan — until then the workflow will fail at the deploy step (build steps still pass). Either make the repo public for demos or switch deployment to an internal host.

Static hosting notes: `vite.config.js` uses `base: "./"`, so the build works from any sub-path without extra configuration.

---

## Git Workflow & Conventions

This project uses a two-branch model with protected branches and mandatory pull-request review.

```
main      ← production, always deployable, protected
  └── develop ← integration branch, protected
        └── feat/12-application-wizard
        └── fix/27-ranking-order
        └── docs/git-workflow
```

| Convention | Rule |
|---|---|
| Branch source | Always branch off `develop` (`git switch -c feat/<issue>-<slug> develop`) |
| Branch naming | `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>`, `refactor/<issue>-<slug>`, `chore/<slug>` |
| Commits | [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`, `style:`, `perf:` — imperative, ≤ 72 chars subject |
| Pull requests | Target `develop`, fill `.github/pull_request_template.md`, link the issue with `Closes #<n>` |
| Review | At least **1 approving review** from the other team member before merge |
| Merge | **Squash and merge** only; delete the source branch after merge |
| Direct pushes | Forbidden on `main` and `develop` (enforced by repository rulesets) |
| Releases | `develop → main` PR, reviewed, squash-merged; then tag `vX.Y.Z` |

Full rules: [`CONTRIBUTING.md`](CONTRIBUTING.md). Rules for AI agents: [`AGENTS.md`](AGENTS.md).

---

## Documentation

| File | Content |
|---|---|
| [`PRODUCT.md`](PRODUCT.md) | Product brief: users, purpose, capabilities, constraints |
| [`DESIGN.md`](DESIGN.md) | Visual system, tokens, typography, component rules |
| [`NGHIEP-VU.md`](NGHIEP-VU.md) | Business rules for `Khoa → Ngành → Lớp` (Vietnamese) |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Branching, commit, PR and review process |
| [`AGENTS.md`](AGENTS.md) | Hard safety rules for AI coding agents |
| `coding_plan/` | Implementation plan, UAT guide, demo script |

---

## Ownership

Internal academic project of the IUH Faculty of Information Technology. All displayed people, scores, dates and records are illustrative demo data — not verified institutional facts.
