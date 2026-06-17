# Project Report — Constructiebeurzen Directory

**Date:** 2026-06-11  
**Project:** Lean Local-First Next.js Trade Fair Directory  
**Repo branch:** `main`

---

## Overview

A Next.js 16 + TypeScript (App Router) website that lists Dutch construction trade fairs ("constructiebeurzen"). The project went through two distinct phases:

1. **Phase 1 — Typed seed data (local-first MVP):** No database; data lived in `src/data/` TypeScript files behind a repository layer. Zero infrastructure to run.
2. **Phase 2 — PostgreSQL + Prisma:** Full database migration implemented. Repository function bodies were swapped to Prisma queries; pages and components were untouched.

---

## Work Completed

### Architecture & Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16, App Router, TypeScript |
| Styling | Plain CSS design tokens (`src/app/globals.css`) — no Tailwind |
| Database | PostgreSQL via Prisma ORM |
| Hosting | Railway (Docker / standalone build) |
| CI/CD | GitHub Actions (`.github/workflows/cicd.yml`) |

### Data Model (`prisma/schema.prisma`)

Four models reflecting the brief's schema:

| Model | Key fields |
|---|---|
| `Category` | `id`, `name`, `slug`, `description`, `icon` |
| `Venue` | `id`, `name`, `city`, `country`, `address` |
| `Exhibitor` | `id`, `name`, `slug`, `description`, `website?`, `boothNumber?`, `categories[]` |
| `TradeShow` | `id`, `name`, `slug`, `description`, `longDescription`, `startDate`, `endDate`, `venue`, `featured`, `ticketPrice?`, `categories[]`, `exhibitors[]` |

Relations: many-to-many between `TradeShow ↔ Category`, `TradeShow ↔ Exhibitor`, and `Exhibitor ↔ Category`.

### Seed Data (`src/data/`)

All seed data is kept in TypeScript so it can be re-used by the Prisma seeder (`prisma/seed.ts`).

**Categories (4)**

| ID | Name | Slug |
|---|---|---|
| cat-1 | Bouw & Renovatie | `bouw-renovatie` |
| cat-2 | Installatietechniek | `installatietechniek` |
| cat-3 | Interieur & Afwerking | `interieur-afwerking` |
| cat-4 | Duurzaamheid & Energie | `duurzaamheid-energie` |

**Trade Shows (5)**

| ID | Name | Dates | Venue | Featured |
|---|---|---|---|---|
| ts-1 | Bouwbeurs Utrecht 2026 | 15–18 Sep 2026 | Jaarbeurs Utrecht | Yes |
| ts-2 | Installatie Amsterdam 2026 | 7–9 Oct 2026 | RAI Amsterdam | Yes |
| ts-3 | Duurzaam Gebouwd Expo 2026 | 19–20 Nov 2026 | Greenpark Almere | No |
| ts-4 | Interieur & Afwerking Vakbeurs 2026 | 11–13 Feb 2027 | Brabanthallen Den Bosch | No |
| ts-5 | Renovatiebeurs Rotterdam 2027 | 22–24 Apr 2027 | Ahoy Rotterdam | No |

**Exhibitors (8)**

| ID | Name | Booth | Categories |
|---|---|---|---|
| ex-1 | Heijmans Bouw | A12 | Bouw & Renovatie |
| ex-2 | Daikin Nederland | B05 | Installatietechniek, Duurzaamheid |
| ex-3 | Saint-Gobain Building Glass | C08 | Bouw & Renovatie, Interieur |
| ex-4 | Sungevity Solar | D03 | Duurzaamheid & Energie |
| ex-5 | Interface Vloeren | E14 | Interieur & Afwerking |
| ex-6 | Rockwool Benelux | F07 | Bouw & Renovatie, Duurzaamheid |
| ex-7 | Legrand Nederland | G11 | Installatietechniek |
| ex-8 | Forbo Flooring | H02 | Interieur & Afwerking |

### Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero section, category grid, featured shows |
| `/beurzen` | Listing page — filterable by category slug and `?upcoming=1` |
| `/beurzen/[slug]` | Individual trade show detail page |

All pages use `export const dynamic = 'force-dynamic'` to prevent build-time pre-rendering against the database.

### Repository Layer (`src/lib/repository.ts`)

Single import point for all data access. Exposes:

- `getCategories()` / `getCategoryById()` / `getCategoryBySlug()`
- `getTradeShows(filters?)` — supports `query`, `categoryId`, `upcoming` filters
- `getFeaturedTradeShows()`
- `getTradeShowBySlug()`
- `getExhibitorsByIds()`
- `getCategoriesByIds()`

All functions are async Prisma queries. Pages never import from `src/data/` directly.

### CI/CD (`.github/workflows/cicd.yml`)

Single workflow file handles all environments:

- **All pushes/PRs to `main` or `stag`:** Lint → type-check → build
- **Push to `stag`:** Auto-deploy to Railway staging environment
- **Push to `main` or tag `v*`:** Auto-deploy to Railway production environment

**Required GitHub repository secrets:**
- `RAILWAY_TOKEN_STAG`
- `RAILWAY_TOKEN_PROD`
- `RAILWAY_PROJECT_ID`
- `RAILWAY_SERVICE_ID`

### Infrastructure

- Hosted on **Railway** (project: `truthful-enchantment`)
- Docker build via `Dockerfile` + `next.config.ts` `output: 'standalone'`
- `.env` (gitignored) holds `DATABASE_URL` and `RAILWAY_TOKEN`

---

## Remaining / Deferred Work

These items were explicitly deferred per ADR-0001 and are the next developer roadmap:

### 1. Domain / DNS Setup

The Railway deployment is running but no custom domain has been configured yet.

**What needs to be done:**
- Purchase or point an existing domain (e.g. `constructiebeurzen.nl` or similar)
- In Railway Dashboard → Service → Settings → Domains, add the custom domain
- Update DNS at your registrar: add the CNAME record Railway provides
- Optionally add `www` redirect

### 2. Database Seeding on Production

The Prisma schema is deployed but the production database must be seeded before the site shows any data.

**Steps:**
```bash
# Set DATABASE_URL to the Railway production Postgres URL, then:
npx prisma db push          # apply schema (or use migrations)
npx prisma db seed          # runs prisma/seed.ts
```

Alternatively, run this as a one-off Railway command via the dashboard.

### 3. Postgres Full-Text Search

Currently `getTradeShows({ query })` uses Prisma `contains` (ILIKE). The brief calls for Postgres full-text + trigram search (`pg_trgm` extension).

**What to add:**
- Enable `pg_trgm` extension in a migration
- Add `@@index` with `GIN` on `name`, `description` in `schema.prisma`
- Update `getTradeShows` to use a raw `to_tsvector / to_tsquery` query

### 4. Worker / Crawler

The brief specifies an `/apps/worker` service: a robots-aware crawler that discovers new trade fairs, stages them, and feeds an admin review queue. Not started.

**Scope:**
- Separate Next.js or Node service
- Crawl target sites, normalise to the `TradeShow` shape
- Write to a `StagedTradeShow` table with status `pending | approved | rejected`
- Admin UI to review/approve staged shows

### 5. Admin UI & Claim Flow

No admin panel exists. The brief calls for:
- Admin login (NextAuth or similar)
- List/approve/reject staged trade shows from the crawler
- Exhibitor "claim your listing" flow
- Edit/delete trade shows and exhibitors

### 6. Zod Validation

Input validation (search query params, future form inputs) is not yet validated with Zod. Add Zod schemas for `SearchFilters` and any future API route bodies.

### 7. Tests (Vitest + Playwright)

No automated tests exist. The brief specifies:
- **Vitest** for unit tests on repository functions and utilities
- **Playwright** for E2E tests on the listing and detail pages

### 8. Database Migrations (vs. `db push`)

Currently the schema is applied with `prisma db push`. For a production database, proper migration files (`prisma migrate dev` / `prisma migrate deploy`) should be used so schema changes are tracked and reversible.

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Set up .env
cp .env.example .env          # if it exists, otherwise create:
# DATABASE_URL="postgresql://user:password@localhost:5432/constructiebeurzen"

# 3. Apply schema & seed
npx prisma db push
npx prisma db seed

# 4. Start dev server
npm run dev
```

## How to Deploy

Push to `main` — the CI/CD workflow lints, builds, and deploys to Railway production automatically once the four GitHub secrets are set.
