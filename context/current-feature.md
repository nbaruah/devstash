# Current Feature

<!-- Feature Name -->

Dashboard UI — Phase 1 (layout scaffold)

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

Phase 1 of 3 for the dashboard UI layout (see @context/features/dashboard-phase-1-spec.md):

- Initialize ShadCN UI and install needed components
- Add the dashboard route at `/dashboard`
- Build the main dashboard layout and any global styles
- Dark mode by default
- Top bar with search and a "New item" button (display only, non-functional)
- Placeholder sidebar and main area — just an `h2` reading "Sidebar" and "Main" for now

## Notes

<!-- Any extra notes -->

- Reference screenshot: @context/screenshots/dashboard-ui-main.png
- Use @src/lib/mock-data.ts as the data source
- Later phases: @context/features/dashboard-phase-2-spec.md, @context/features/dashboard-phase-3-spec.md

## History

<!-- Keep this updated. Earliest to latest -->

- Initial setup of Next.js 16.3.6 with Tailwind CSS v4
- Project setup and boilerplate cleanup
- Added `src/lib/mock-data.ts` mock data source for the dashboard UI
- Dashboard Phase 1: initialized shadcn/ui (base-nova, Base UI + lucide), added button + input components
- Dashboard Phase 1: set dark mode as default and updated root metadata to DevStash
- Dashboard Phase 1: built `/dashboard` route with top bar (display-only search + "New item") and placeholder sidebar/main areas; build and lint pass
