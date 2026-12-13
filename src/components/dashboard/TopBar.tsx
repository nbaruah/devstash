import { Menu, PanelLeft, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TopBarProps {
  /** Desktop sidebar collapsed state (controls the toggle's label). */
  collapsed?: boolean;
  /** Toggle the desktop sidebar between full and icon-rail. */
  onToggleCollapse?: () => void;
  /** Open the mobile sidebar drawer. */
  onOpenMobile?: () => void;
}

/**
 * Dashboard top bar. The search field and the "New item" button remain
 * display-only; the sidebar toggles are wired up in phase 2.
 */
export function TopBar({ collapsed, onToggleCollapse, onOpenMobile }: TopBarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border px-4">
      {/* Mobile drawer toggle */}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open sidebar"
        className="md:hidden"
        onClick={onOpenMobile}
      >
        <Menu />
      </Button>

      {/* Brand */}
      <div className="flex items-center gap-2 font-semibold">
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
          D
        </span>
        <span className="hidden sm:inline">DevStash</span>
      </div>

      {/* Desktop collapse toggle */}
      <Button
        variant="ghost"
        size="icon"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-pressed={collapsed}
        className="hidden md:inline-flex"
        onClick={onToggleCollapse}
      >
        <PanelLeft />
      </Button>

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
