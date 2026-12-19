import { createElement } from "react";
import { Pin, Star } from "lucide-react";

import { getTypeIcon, itemTypeById } from "@/lib/item-types";
import { relativeTime } from "@/lib/format";
import type { MockItem } from "@/lib/mock-data";

export function ItemCard({ item }: { item: MockItem }) {
  const type = itemTypeById.get(item.typeId);

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent/40">
      <div className="flex items-start justify-between">
        <span
          className="flex size-9 items-center justify-center rounded-lg bg-muted"
          style={type ? { color: type.color } : undefined}
        >
          {createElement(getTypeIcon(type?.icon ?? "File"), { className: "size-4" })}
        </span>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {item.isPinned && <Pin className="size-4 -rotate-45 fill-current" aria-label="Pinned" />}
          {item.isFavorite && (
            <Star className="size-4 fill-amber-400 text-amber-400" aria-label="Favorite" />
          )}
        </div>
      </div>

      <h3 className="mt-3 line-clamp-1 font-medium">{item.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">
          {relativeTime(item.updatedAt)}
        </span>
      </div>
    </div>
  );
}
