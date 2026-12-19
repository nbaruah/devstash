# Current Feature

<!-- Feature Name -->

Seed Data — demo user, system types, collections & items

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

Expand `prisma/seed.ts` to populate the database with sample data for development and demos (see @context/features/seed-spec.md). Existing seeded data may be overwritten.

- Demo user: `demo@devstash.io`, name "Demo User", password `12345678` hashed with bcryptjs (12 rounds), `isPro: false`, `emailVerified` = now
- 7 system item types (`isSystem: true`) per the spec table: snippet (Code, #3b82f6), prompt (Sparkles, #8b5cf6), command (Terminal, #f97316), note (StickyNote, #fde047), file (File, #6b7280), image (Image, #ec4899), link (Link, #10b981)
- Collections with items (all owned by the demo user):
  - React Patterns — 3 TypeScript snippets
  - AI Workflows — 3 prompts
  - DevOps — 1 snippet, 1 command, 2 links (real URLs)
  - Terminal Commands — 4 commands
  - Design Resources — 4 links (real URLs)
- Keep the seed idempotent (safe to re-run)

## Notes

<!-- Any extra notes -->

- Spec: @context/features/seed-spec.md
- Needs `bcryptjs` (+ types) for password hashing
- Note: the spec's item types differ from the currently seeded ones (lowercase names, different icons/colors), so this overwrites them
- Run with `npm run db:seed`; verify with `npm run test:db`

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
- Database: completed and merged to main
- Seed Data: installed `bcryptjs`; rewrote `prisma/seed.ts` to seed a demo user (demo@devstash.io, bcrypt 12 rounds, emailVerified), 7 system item types (spec names/icons/colors), and 5 collections with 18 items + 20 tags; idempotent (wipes app tables first)
- Seed Data: ran the seed and verified the data; enhanced `scripts/test-db.ts` to fetch and display the full demo dataset via Prisma relations; build and lint pass
