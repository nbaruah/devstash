/**
 * Dashboard overview stats.
 *
 * Server components call this directly (see coding-standards.md). Until auth is
 * wired up, counts are scoped to the seeded demo user.
 */

import { prisma } from "@/lib/prisma";

/** Seeded demo user — stand-in until NextAuth provides the current user. */
const DEMO_USER_EMAIL = "demo@devstash.io";

/** Headline counts shown in the dashboard stats cards. */
export interface DashboardStats {
  totalItems: number;
  collections: number;
  favoriteItems: number;
  favoriteCollections: number;
}

/** Counts the demo user's items and collections (and their favorites). */
export async function getDashboardStats(): Promise<DashboardStats> {
  const [totalItems, favoriteItems, collections, favoriteCollections] = await Promise.all([
    prisma.item.count({ where: { user: { email: DEMO_USER_EMAIL } } }),
    prisma.item.count({ where: { user: { email: DEMO_USER_EMAIL }, isFavorite: true } }),
    prisma.collection.count({ where: { user: { email: DEMO_USER_EMAIL } } }),
    prisma.collection.count({ where: { user: { email: DEMO_USER_EMAIL }, isFavorite: true } }),
  ]);

  return { totalItems, collections, favoriteItems, favoriteCollections };
}
