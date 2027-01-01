# Current Feature: Sidebar Live Data

<!-- Feature Name -->

Sidebar Live Data — source the sidebar from the database instead of mock data

## Status

<!-- Not Started|In Progress|Completed -->

In Progress

## Goals

<!-- Goals & requirements -->

The dashboard main area (right side) renders real data from the Neon database, but the `Sidebar` still reads from `src/lib/mock-data.ts`. This causes user-visible inconsistencies (e.g. sidebar per-type/"All items" counts show mock totals while the main area shows the real seeded data; sidebar collections differ from DB collections; the user card shows the mock "Alex Morgan" not the seeded demo user). Replace the sidebar's mock data with live DB data, scoped to the demo user, keeping the current look and design.

- Item types in the Library list show real per-type item counts from the DB
- The "All items" row shows the real total item count
- Favorite collections and the Collections list come from the DB (favorites via `isFavorite`)
- The bottom user card shows the real user (name, initials, Free/Pro plan); the Pro upgrade card visibility follows the real user's plan
- Remove the `mock-data` imports from `Sidebar`
- Sidebar counts/collections stay consistent with what the dashboard main area shows

## Notes

<!-- Any extra notes -->

- Source of the finding: code-scanner review (Medium severity, sidebar/dashboard data mismatch)
- `Sidebar` is a client component (`'use client'`, uses `usePathname`), so it cannot fetch directly — data must be fetched in a server component and passed down as props (likely via the dashboard layout/page through `DashboardShell`)
- Reuse / extend the existing `src/lib/db/*` helpers (`collections.ts`, `stats.ts`) and add new queries as needed (e.g. per-type item counts, favorite collections, current user)
- Per coding standards: server components fetch directly with Prisma; scope all queries to the demo user until auth lands
- Related follow-ups from the same review, NOT in scope here unless asked: centralizing `DEMO_USER_EMAIL`, removing dead `itemTypeById`, the collections over-fetch in `getRecentCollections`
- Item-type links (`/items/TYPE`) and collection links (`/collections/[id]`) route to pages that don't exist yet — out of scope; this feature only changes the data source, not routing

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
