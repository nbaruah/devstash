import { FolderHeart, FolderOpen, type LucideIcon, Star, Package } from "lucide-react";

import { collections, items } from "@/lib/mock-data";

interface Stat {
  label: string;
  value: number;
  icon: LucideIcon;
}

const stats: Stat[] = [
  { label: "Total items", value: items.length, icon: Package },
  { label: "Collections", value: collections.length, icon: FolderOpen },
  { label: "Favorite items", value: items.filter((i) => i.isFavorite).length, icon: Star },
  {
    label: "Favorite collections",
    value: collections.filter((c) => c.isFavorite).length,
    icon: FolderHeart,
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div key={label} className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{label}</span>
            <Icon className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums">{value}</p>
        </div>
      ))}
    </div>
  );
}
