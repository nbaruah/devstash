/**
 * Sidebar data-fetching for the dashboard.
 *
 * The `Sidebar` is a client component (it uses `usePathname`), so it cannot
 * fetch directly. A server component calls `getSidebarData()` and passes the
 * result down as props. Until auth is wired up, queries are scoped to the
 * seeded demo user.
 */

import { prisma } from "@/lib/prisma";
import { getRecentCollections, type DashboardCollection } from "@/lib/db/collections";

/** Seeded demo user — stand-in until NextAuth provides the current user. */
const DEMO_USER_EMAIL = "demo@devstash.io";

/**
 * Preferred display order for the Library item types (by lowercase name).
 * Types not listed here fall to the end, ordered alphabetically.
 */
const TYPE_ORDER = ["snippet", "prompt", "note", "command", "file", "image", "link", "url"];

/** An item type shown in the sidebar Library list, with the user's item count. */
export interface SidebarItemType {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  count: number;
}

/** The current user, shaped for the sidebar's bottom card. */
export interface SidebarUser {
  name: string;
  initials: string;
  isPro: boolean;
}

/** Everything the sidebar needs, sourced from the database. */
export interface SidebarData {
  totalItems: number;
  itemTypes: SidebarItemType[];
  collections: DashboardCollection[];
  user: SidebarUser | null;
}

/** Derives up to two uppercase initials from a display name. */
function initialsOf(name: string | null): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Fetches the data the sidebar renders: the total item count, each item type
 * with the demo user's per-type item count, the user's collections, and the
 * current user for the bottom card. All scoped to the demo user.
 */
export async function getSidebarData(): Promise<SidebarData> {
  const [totalItems, types, grouped, collections, user] = await Promise.all([
    prisma.item.count({ where: { user: { email: DEMO_USER_EMAIL } } }),
    prisma.itemType.findMany({
      where: { OR: [{ isSystem: true }, { user: { email: DEMO_USER_EMAIL } }] },
      select: { id: true, name: true, icon: true, color: true },
    }),
    prisma.item.groupBy({
      by: ["typeId"],
      where: { user: { email: DEMO_USER_EMAIL } },
      _count: { _all: true },
    }),
    getRecentCollections(),
    prisma.user.findUnique({
      where: { email: DEMO_USER_EMAIL },
      select: { name: true, isPro: true },
    }),
  ]);

  const countByType = new Map(grouped.map((g) => [g.typeId, g._count._all]));

  const itemTypes: SidebarItemType[] = types
    .map((type) => ({ ...type, count: countByType.get(type.id) ?? 0 }))
    .sort((a, b) => {
      const ai = TYPE_ORDER.indexOf(a.name.toLowerCase());
      const bi = TYPE_ORDER.indexOf(b.name.toLowerCase());
      // Known types keep the curated order; unknown (custom) types sort after, A–Z.
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return a.name.localeCompare(b.name);
    });

  return {
    totalItems,
    itemTypes,
    collections,
    user: user ? { name: user.name ?? "User", initials: initialsOf(user.name), isPro: user.isPro } : null,
  };
}
