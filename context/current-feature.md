# Current Feature

<!-- Feature Name -->

Dashboard UI — Phase 3 (main content area)

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

Phase 3 of 3 for the dashboard UI layout (see @context/features/dashboard-phase-3-spec.md):

- Build out the main content area to the right of the sidebar
- 4 stats cards at the top: total items, collections, favorite items, favorite collections
- Recent collections
- Pinned items
- 10 most recent items

## Notes

<!-- Any extra notes -->

- Reference screenshot: @context/screenshots/dashboard-ui-main.png
- Use @src/lib/mock-data.ts as the data source (import directly until the database is implemented)
- Related phases: @context/features/dashboard-phase-1-spec.md, @context/features/dashboard-phase-2-spec.md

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
