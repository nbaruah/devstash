/**
 * Item data-fetching functions for the dashboard.
 *
 * Server components call these directly (see coding-standards.md). Until auth is
 * wired up, queries are scoped to the seeded demo user.
 */

import { Prisma } from "@/generated/prisma/client";

import { prisma } from "@/lib/prisma";

/** Seeded demo user — stand-in until NextAuth provides the current user. */
const DEMO_USER_EMAIL = "demo@devstash.io";

/** The item type an item belongs to, for the card icon/color. */
export interface DashboardItemType {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
}

/** An item shaped for the dashboard card. */
export interface DashboardItem {
  id: string;
  title: string;
  description: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  /** ISO timestamp, for relative-time formatting on the client/server boundary. */
  updatedAt: string;
  type: DashboardItemType;
  tags: string[];
}

/** Columns needed to render an item card, including its type and tag names. */
const itemSelect = {
  id: true,
  title: true,
  description: true,
  isFavorite: true,
  isPinned: true,
  updatedAt: true,
  type: { select: { id: true, name: true, icon: true, color: true } },
  tags: { select: { tag: { select: { name: true } } } },
} satisfies Prisma.ItemSelect;

type ItemRow = Prisma.ItemGetPayload<{ select: typeof itemSelect }>;

/** Maps a raw Prisma row to the card-ready shape (flattens the tag join). */
function toDashboardItem(item: ItemRow): DashboardItem {
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    isFavorite: item.isFavorite,
    isPinned: item.isPinned,
    updatedAt: item.updatedAt.toISOString(),
    type: item.type,
    tags: item.tags.map(({ tag }) => tag.name),
  };
}

/** Fetches the demo user's pinned items, most recently updated first. */
export async function getPinnedItems(): Promise<DashboardItem[]> {
  const items = await prisma.item.findMany({
    where: { user: { email: DEMO_USER_EMAIL }, isPinned: true },
    orderBy: { updatedAt: "desc" },
    select: itemSelect,
  });

  return items.map(toDashboardItem);
}

/** Fetches the demo user's most recently updated items. */
export async function getRecentItems(limit = 10): Promise<DashboardItem[]> {
  const items = await prisma.item.findMany({
    where: { user: { email: DEMO_USER_EMAIL } },
    orderBy: { updatedAt: "desc" },
    take: limit,
    select: itemSelect,
  });

  return items.map(toDashboardItem);
}
