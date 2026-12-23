/**
 * Collection data-fetching functions for the dashboard.
 *
 * Server components call these directly (see coding-standards.md). Until auth is
 * wired up, queries are scoped to the seeded demo user.
 */

import { prisma } from "@/lib/prisma";

/** Seeded demo user — stand-in until NextAuth provides the current user. */
const DEMO_USER_EMAIL = "demo@devstash.io";

/** Neutral accent used when a collection has no items (and no dominant type). */
const FALLBACK_COLOR = "#6b7280";

/** A single item type present in a collection, with how many items use it. */
export interface CollectionTypeSummary {
  typeId: string;
  name: string;
  icon: string | null;
  color: string | null;
  count: number;
}

/** A collection shaped for the dashboard card, with derived display data. */
export interface DashboardCollection {
  id: string;
  name: string;
  description: string | null;
  isFavorite: boolean;
  itemCount: number;
  /** Item types present, most-used first. */
  types: CollectionTypeSummary[];
  /** Border/accent color, derived from the most-used type. */
  accentColor: string;
}

/**
 * Fetches the demo user's most recently updated collections, with each
 * collection's item count, the item types it contains (most-used first), and an
 * accent color derived from the most-used type.
 */
export async function getRecentCollections(limit = 6): Promise<DashboardCollection[]> {
  const collections = await prisma.collection.findMany({
    where: { user: { email: DEMO_USER_EMAIL } },
    orderBy: { updatedAt: "desc" },
    take: limit,
    include: {
      items: {
        select: {
          type: { select: { id: true, name: true, icon: true, color: true } },
        },
      },
    },
  });

  return collections.map((collection) => {
    // Tally the item types in this collection. Insertion order (first-seen)
    // breaks ties so the result is deterministic.
    const byType = new Map<string, CollectionTypeSummary>();
    for (const { type } of collection.items) {
      const existing = byType.get(type.id);
      if (existing) {
        existing.count += 1;
      } else {
        byType.set(type.id, {
          typeId: type.id,
          name: type.name,
          icon: type.icon,
          color: type.color,
          count: 1,
        });
      }
    }

    const types = [...byType.values()].sort((a, b) => b.count - a.count);
    const accentColor = types[0]?.color ?? FALLBACK_COLOR;

    return {
      id: collection.id,
      name: collection.name,
      description: collection.description,
      isFavorite: collection.isFavorite,
      itemCount: collection.items.length,
      types,
      accentColor,
    };
  });
}
