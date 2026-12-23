import Link from "next/link";
import { Folder } from "lucide-react";

import type { DashboardCollection } from "@/lib/db/collections";
import { getTypeIcon } from "@/lib/item-types";

export function CollectionCard({ collection }: { collection: DashboardCollection }) {
  const { id, name, itemCount, accentColor, types } = collection;

  return (
    <Link
      href={`/collections/${id}`}
      className="group flex flex-col rounded-xl border bg-card p-4 transition-colors hover:bg-accent/40"
      style={{ borderColor: `${accentColor}55` }}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {types.length > 0 ? (
          types.map((type) => {
            const Icon = getTypeIcon(type.icon ?? "");
            const color = type.color ?? accentColor;
            return (
              <span
                key={type.typeId}
                title={`${type.count} ${type.name}${type.count === 1 ? "" : "s"}`}
                className="flex size-7 items-center justify-center rounded-md"
                style={{ backgroundColor: `${color}1a`, color }}
              >
                <Icon className="size-3.5" />
              </span>
            );
          })
        ) : (
          <span
            className="flex size-7 items-center justify-center rounded-md"
            style={{ backgroundColor: `${accentColor}1a`, color: accentColor }}
          >
            <Folder className="size-3.5" />
          </span>
        )}
      </div>
      <span className="mt-3 truncate font-medium">{name}</span>
      <span className="mt-0.5 text-xs text-muted-foreground">
        {itemCount} {itemCount === 1 ? "item" : "items"}
      </span>
    </Link>
  );
}
