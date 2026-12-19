import Link from "next/link";
import { Folder } from "lucide-react";

import type { MockCollection } from "@/lib/mock-data";

export function CollectionCard({ collection }: { collection: MockCollection }) {
  const { id, name, itemCount, color } = collection;

  return (
    <Link
      href={`/collections/${id}`}
      className="group flex flex-col rounded-xl border bg-card p-4 transition-colors hover:bg-accent/40"
      style={{ borderColor: `${color}55` }}
    >
      <span
        className="flex size-9 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${color}1a`, color }}
      >
        <Folder className="size-4" />
      </span>
      <span className="mt-3 truncate font-medium">{name}</span>
      <span className="mt-0.5 text-xs text-muted-foreground">{itemCount} items</span>
    </Link>
  );
}
