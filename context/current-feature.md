# Current Feature

<!-- Feature Name -->

## Status

<!-- Not Started|In Progress|Completed -->

Not Started

## Goals

<!-- Goals & requirements -->

## Notes

<!-- Any extra notes -->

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
- Add Pro Badge to Sidebar: documented the feature (spec @context/features/add-pro-badge-sidebar.md) and set status to In Progress
- Add Pro Badge to Sidebar: added the shadcn/ui `Badge` component (`src/components/ui/badge.tsx`, base-nova variant) and rendered a clean, subtle blue "PRO" badge (outline variant, `bg-blue-500/10`/`border-blue-500/30`/`text-blue-400`) next to the Files and Images item types in the `Sidebar` Library list via a new `pro` prop on `NavRow` (hidden in the collapsed rail); build and lint pass
- Add Pro Badge to Sidebar: completed and merged to main
- Sidebar Live Data: documented the feature (from code-scanner review finding) and set status to In Progress
- Sidebar Live Data: added `src/lib/db/sidebar.ts` (`getSidebarData` — total item count, item types with per-type counts via `groupBy`, collections via `getRecentCollections`, and the current user; scoped to the demo user)
- Sidebar Live Data: made `dashboard/layout.tsx` an async server component (`force-dynamic`) that fetches sidebar data and passes it through `DashboardShell` into both `Sidebar` instances; reworked `Sidebar` to take a `data` prop and dropped all `mock-data` imports (PRO badge match made case-insensitive for the lowercase DB type names; collection dot color from derived `accentColor`)
- Sidebar Live Data: loosened `lib/item-types.ts` (`getTypeIcon` accepts nullable, `typeHref` accepts `{ name }`); verified against the Neon DB (sidebar now matches the main area — 18 items, real demo user), build and lint pass
- Sidebar Live Data: completed and merged to main
