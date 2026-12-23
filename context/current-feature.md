# Current Feature

<!-- Feature Name -->

Dashboard Items — live pinned & recent item data from the database

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

Replace the dummy item data in the dashboard main area (right side) with real data from the Neon database via Prisma (see @context/features/dashboard-items-spec.md). This covers both the pinned items and recent items sections. Keep the current look and design, but source the data from the database instead of `src/lib/mock-data.ts`.

- Create `src/lib/db/items.ts` with data-fetching functions
- Fetch items directly in the server component
- Derive the item card icon/border from the item type
- Display item type tags and everything else currently shown (reference the screenshot if needed)
- If there are no pinned items, render nothing in that section
- Update the collection stats display

## Notes

<!-- Any extra notes -->

- Spec: @context/features/dashboard-items-spec.md
- Screenshot reference: @context/screenshots/dashboard-ui-main.png
- Server component fetches directly with Prisma (per coding standards); demo user's items are already seeded
- Reuse `lib/item-types.ts` for type icons/colors where possible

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
- Seed Data: completed and merged to main
- Dashboard Collections: documented the feature (spec @context/features/dashboard-collections-spec.md) and set status to In Progress
- Dashboard Collections: added `src/lib/db/collections.ts` (`getRecentCollections` — item count, item types most-used first, and an accent color from the dominant type, scoped to the demo user)
- Dashboard Collections: made `/dashboard` an async server component fetching collections via Prisma (`dynamic = "force-dynamic"`) with an empty state; reworked `CollectionCard` to show the dominant-type border color, small icon chips for all types present, and the real item count
- Dashboard Collections: added `Code` + `StickyNote` to `lib/item-types.ts` icon map (DB type icon names); kept StatsCards/pinned/recent on mock data (items come later); verified against the Neon DB, build and lint pass
- Dashboard Collections: completed and merged to main
- Dashboard Items: documented the feature (spec @context/features/dashboard-items-spec.md) and set status to In Progress
- Dashboard Items: added `src/lib/db/items.ts` (`getPinnedItems`, `getRecentItems` — item + type + flattened tag names, scoped to the demo user) and `src/lib/db/stats.ts` (`getDashboardStats` — item/collection + favorite counts)
- Dashboard Items: `/dashboard` now fetches collections, stats, pinned and recent items via `Promise.all`; reworked `ItemCard` to take the DB-backed `DashboardItem` (embedded type icon/color, type-colored border) and `StatsCards` to take real stats as props; pinned section hidden when empty
- Dashboard Items: dropped the mock `items` import (greeting still on mock `currentUser` until auth); verified against the Neon DB (seeded items/tags/pins render, no mock data leaks), build and lint pass
- Dashboard Items: completed
