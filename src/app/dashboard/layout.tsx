import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getSidebarData } from "@/lib/db/sidebar";

// Reads live data from the database, so render per-request rather than
// prerendering at build time (which has no database connection).
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const sidebarData = await getSidebarData();
  return <DashboardShell sidebarData={sidebarData}>{children}</DashboardShell>;
}
