import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Dashboard top bar. Display-only for phase 1 — the search field and the
 * "New item" button are not wired to any behavior yet.
 */
export function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border px-4">
      {/* Brand */}
      <div className="flex items-center gap-2 font-semibold">
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
          D
        </span>
        <span className="hidden sm:inline">DevStash</span>
      </div>

      {/* Search (display only) */}
      <div className="relative mx-auto w-full max-w-xl">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search your stash..."
          aria-label="Search your stash"
          className="pl-8"
        />
      </div>

      {/* New item (display only) */}
      <Button className="shrink-0">
        <Plus />
        <span className="hidden sm:inline">New item</span>
      </Button>
    </header>
  );
}
