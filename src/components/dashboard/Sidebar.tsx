"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, type LucideIcon, Plus, Settings, Sparkles } from "lucide-react";

import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTypeIcon, typeHref } from "@/lib/item-types";
import type { SidebarData } from "@/lib/db/sidebar";

/** Item types that are Pro-only (matched case-insensitively against the DB name). */
const PRO_TYPE_NAMES = new Set(["file", "image"]);

interface SidebarProps {
  /** Live sidebar data from the database (item counts, collections, user). */
  data: SidebarData;
  /** Icon-only rail when true (desktop collapsed state). */
  collapsed?: boolean;
  /** Called after any navigation link is clicked (used to close the mobile drawer). */
  onNavigate?: () => void;
}

export function Sidebar({ data, collapsed = false, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const { totalItems, itemTypes, collections, user } = data;
  const favoriteCollections = collections.filter((c) => c.isFavorite);

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        {/* Library */}
        <SectionLabel collapsed={collapsed}>Library</SectionLabel>

        <NavRow
          href="/dashboard"
          icon={LayoutGrid}
          label="All items"
          count={totalItems}
          active={pathname === "/dashboard"}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />

        {itemTypes.map((type) => {
          const href = typeHref(type);
          return (
            <NavRow
              key={type.id}
              href={href}
              icon={getTypeIcon(type.icon)}
              iconColor={type.color ?? undefined}
              label={type.name}
              count={type.count}
              active={pathname === href}
              collapsed={collapsed}
              pro={PRO_TYPE_NAMES.has(type.name.toLowerCase())}
              onNavigate={onNavigate}
            />
          );
        })}

        {/* Favorite collections */}
        {favoriteCollections.length > 0 && (
          <>
            <SectionLabel collapsed={collapsed}>Favorites</SectionLabel>
            {favoriteCollections.map((collection) => (
              <NavRow
                key={collection.id}
                href={`/collections/${collection.id}`}
                dotColor={collection.accentColor}
                label={collection.name}
                count={collection.itemCount}
                active={pathname === `/collections/${collection.id}`}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </>
        )}

        {/* Most recent collections */}
        <SectionLabel collapsed={collapsed} action={!collapsed ? <Plus className="size-4" /> : undefined}>
          Collections
        </SectionLabel>
        {collections.map((collection) => (
          <NavRow
            key={collection.id}
            href={`/collections/${collection.id}`}
            dotColor={collection.accentColor}
            label={collection.name}
            count={collection.itemCount}
            active={pathname === `/collections/${collection.id}`}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}

        {/* Pro upgrade card */}
        {!collapsed && user && !user.isPro && (
          <div className="mt-4 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Sparkles className="size-4 text-primary" />
              Pro workspace
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Unlock AI tagging, unlimited items, and custom types.
            </p>
            <Button size="sm" className="mt-3 w-full">
              Upgrade to Pro
            </Button>
          </div>
        )}
      </nav>

      {/* User area */}
      {user && (
      <div className="border-t border-sidebar-border p-2">
        <div
          className={cn(
            "flex items-center gap-2 rounded-md p-1.5",
            collapsed && "justify-center"
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
            {user.initials}
          </span>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.isPro ? "Pro plan" : "Free plan"}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Settings"
                className="shrink-0 text-muted-foreground"
              >
                <Settings />
              </Button>
            </>
          )}
        </div>
      </div>
      )}
    </div>
  );
}

function SectionLabel({
  children,
  collapsed,
  action,
}: {
  children: React.ReactNode;
  collapsed: boolean;
  action?: React.ReactNode;
}) {
  if (collapsed) {
    return <div className="mx-auto my-2 h-px w-6 bg-sidebar-border" />;
  }
  return (
    <div className="flex items-center justify-between px-2 pt-4 pb-1">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {children}
      </span>
      {action && <span className="text-muted-foreground">{action}</span>}
    </div>
  );
}

interface NavRowProps {
  href: string;
  label: string;
  count?: number;
  active?: boolean;
  collapsed?: boolean;
  icon?: LucideIcon;
  iconColor?: string;
  dotColor?: string;
  /** Marks the row as a Pro-only feature (shows a "PRO" badge when expanded). */
  pro?: boolean;
  onNavigate?: () => void;
}

function NavRow({
  href,
  label,
  count,
  active,
  collapsed,
  icon: Icon,
  iconColor,
  dotColor,
  pro,
  onNavigate,
}: NavRowProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition-colors",
        collapsed && "justify-center px-0",
        active
          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
      )}
    >
      {Icon ? (
        <Icon className="size-4 shrink-0" style={iconColor ? { color: iconColor } : undefined} />
      ) : (
        <span
          className="size-2 shrink-0 rounded-full"
          style={dotColor ? { backgroundColor: dotColor } : undefined}
        />
      )}
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{label}</span>
          {pro && (
            <Badge
              variant="outline"
              className="h-4 border-blue-500/30 bg-blue-500/10 px-1.5 text-[10px] font-semibold tracking-wide text-blue-400"
            >
              PRO
            </Badge>
          )}
          {count != null && (
            <span className="text-xs text-muted-foreground">{count}</span>
          )}
        </>
      )}
    </Link>
  );
}
