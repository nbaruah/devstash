"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import type { SidebarData } from "@/lib/db/sidebar";

export function DashboardShell({
  sidebarData,
  children,
}: {
  sidebarData: SidebarData;
  children: React.ReactNode;
}) {
  // Desktop: collapse the sidebar to an icon rail. Mobile: open the drawer.
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile drawer on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="flex h-screen flex-col">
      <TopBar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        onOpenMobile={() => setMobileOpen(true)}
      />

      <div className="flex min-h-0 flex-1">
        {/* Desktop sidebar (collapsible) */}
        <aside
          className={cn(
            "hidden shrink-0 border-r border-sidebar-border transition-[width] duration-200 ease-in-out md:block",
            collapsed ? "w-16" : "w-64"
          )}
        >
          <Sidebar data={sidebarData} collapsed={collapsed} />
        </aside>

        {/* Mobile drawer */}
        <div
          className={cn(
            "fixed inset-0 z-50 md:hidden",
            mobileOpen ? "pointer-events-auto" : "pointer-events-none"
          )}
          aria-hidden={!mobileOpen}
        >
          {/* Overlay */}
          <div
            className={cn(
              "absolute inset-0 bg-black/50 transition-opacity duration-200",
              mobileOpen ? "opacity-100" : "opacity-0"
            )}
            onClick={() => setMobileOpen(false)}
          />
          {/* Panel */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sidebar navigation"
            className={cn(
              "absolute left-0 top-0 h-full w-72 border-r border-sidebar-border shadow-xl transition-transform duration-200 ease-in-out",
              mobileOpen ? "translate-x-0" : "-translate-x-full"
            )}
          >
            <Sidebar data={sidebarData} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>

        {/* Main area */}
        <main className="min-w-0 flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
