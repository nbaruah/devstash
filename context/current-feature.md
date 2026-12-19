# Current Feature

<!-- Feature Name -->

Database — Neon PostgreSQL + Prisma setup

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

Set up Prisma ORM with a Neon (serverless) PostgreSQL database (see @context/features/database-spec.md):

- Use Neon PostgreSQL (serverless)
- Use Prisma 7 (has breaking changes — read the upgrade guide first)
- Create the initial schema from the data models in @context/project-overview.md (will evolve)
- Include NextAuth models (Account, Session, VerificationToken)
- Add appropriate indexes and cascade deletes
- Always create migrations (`prisma migrate dev`); never push directly unless specified

## Notes

<!-- Any extra notes -->

- Data models: @context/project-overview.md
- Prisma 7 upgrade guide: https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7
- Prisma Postgres quickstart: https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres
- Branching: a dev branch in `DATABASE_URL` and a separate production branch

## History

<!-- Keep this updated. Earliest to latest -->

- Initial setup of Next.js 16.3.6 with Tailwind CSS v4
- Project setup and boilerplate cleanup
- Added `src/lib/mock-data.ts` mock data source for the dashboard UI
- Dashboard Phase 1: initialized shadcn/ui (base-nova, Base UI + lucide), added button + input components
- Dashboard Phase 1: set dark mode as default and updated root metadata to DevStash
- Dashboard Phase 1: built `/dashboard` route with top bar (display-only search + "New item") and placeholder sidebar/main areas; build and lint pass
- Dashboard Phase 1: completed and merged to main
- Dashboard Phase 2: built collapsible desktop sidebar (`Sidebar`) with Library (item types linking to `/items/TYPE`), favorite collections, recent collections, Pro upgrade card, and bottom user avatar area
- Dashboard Phase 2: added `DashboardShell` client wrapper managing sidebar collapse (icon rail) and mobile drawer (overlay + slide-in, closes on overlay click/Escape/navigation)
- Dashboard Phase 2: added TopBar toggles — mobile drawer button and desktop collapse button; build and lint pass
- Dashboard Phase 2: completed and merged to main
- Dashboard Phase 3: built the main content area (`page.tsx`) — header with greeting + display-only Import/Add item, stats cards, collections, pinned items, recent items
- Dashboard Phase 3: added `StatsCards` (total items, collections, favorite items, favorite collections from mock data), `CollectionCard`, and `ItemCard` (type icon, pin/favorite, tags, relative time)
- Dashboard Phase 3: added shared `lib/item-types.ts` helper (refactored `Sidebar` to use it) and `lib/format.ts` (relative time + greeting); build and lint pass
- Dashboard Phase 3: completed and merged to main
- Database: installed Prisma 7 (pinned to ^7.10.1) with `@prisma/adapter-pg` + `pg` for Neon; added `prisma.config.ts` (Prisma 7 config-based datasource + migrations/seed)
- Database: authored `prisma/schema.prisma` — app models (User, Item, ItemType, Collection, Tag, ItemTag) + NextAuth models (Account, Session, VerificationToken) with FK indexes and cascade/restrict/set-null deletes
- Database: generated client to `src/generated/prisma` (gitignored) and added `src/lib/prisma.ts` singleton with the driver adapter
- Database: created and applied initial migration `20261219090458_init` to the Neon dev branch; verified all tables and migrate status
- Database: added `prisma/seed.ts` (seeds the 7 system item types idempotently from mock-data) and ran it; added `scripts/test-db.ts` connectivity check
- Database: added `.env.example`, gitignored generated client + `.env` (kept `.env.example`), and added `db:*` / `test:db` npm scripts; build and lint pass
