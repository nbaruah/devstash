import { ChevronRight, Command, Pin, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CollectionCard } from "@/components/dashboard/CollectionCard";
import { ItemCard } from "@/components/dashboard/ItemCard";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { getRecentCollections } from "@/lib/db/collections";
import { getPinnedItems, getRecentItems } from "@/lib/db/items";
import { getDashboardStats } from "@/lib/db/stats";
import { greeting } from "@/lib/format";
import { currentUser } from "@/lib/mock-data";

// Reads live data from the database, so render per-request rather than
// prerendering at build time (which has no database connection).
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const firstName = currentUser.name.split(" ")[0];
  const [collections, stats, pinnedItems, recentItems] = await Promise.all([
    getRecentCollections(),
    getDashboardStats(),
    getPinnedItems(),
    getRecentItems(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Workspace</span>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground">All items</span>
          </nav>
          <h1 className="mt-2 text-2xl font-semibold">
            {greeting()}, {firstName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your developer knowledge, all in one place.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline">
            <Command />
            Import
          </Button>
          <Button>
            <Plus />
            Add item
          </Button>
        </div>
      </header>

      {/* Stats */}
      <StatsCards stats={stats} />

      {/* Recent collections */}
      <section>
        <SectionHeader title="Your collections" subtitle="Jump back into a focused workspace.">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            View all
            <ChevronRight />
          </Button>
        </SectionHeader>
        {collections.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No collections yet.
          </p>
        )}
      </section>

      {/* Pinned items */}
      {pinnedItems.length > 0 && (
        <section>
          <SectionHeader title="Pinned" subtitle="Your most important items, kept close.">
            <Pin className="size-4 -rotate-45 text-muted-foreground" />
          </SectionHeader>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pinnedItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Recent items */}
      <section>
        <SectionHeader title="Recently updated" subtitle="Keep your most useful knowledge close." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-2">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
