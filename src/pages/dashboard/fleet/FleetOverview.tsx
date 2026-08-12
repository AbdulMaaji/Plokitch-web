import { useQuery } from "@tanstack/react-query";
import { LayoutDashboard, Package, Users, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout, StatCard } from "@/components/app/DashboardLayout";

const NAV = [
  { to: "/fleet", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/fleet/deliveries", label: "Deliveries", icon: <Package size={18} /> },
  { to: "/fleet/riders", label: "Riders", icon: <Users size={18} /> },
  { to: "/fleet/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function FleetOverview() {
  const { data: stats, isLoading } = useQuery({ queryKey: ["fleet-stats"], queryFn: () => api.getFleetStats() });
  const { data: company } = useQuery({ queryKey: ["fleet-company"], queryFn: () => api.getMyCompany() });

  return (
    <DashboardLayout title="Fleet" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <div className="mb-6">
        <h1 className="pk-section-title">{company?.companyName || "Fleet Dashboard"}</h1>
        <p className="mt-1 pk-muted text-sm">Manage your delivery fleet and assign orders.</p>
      </div>

      {isLoading ? (
        <p className="animate-pulse pk-muted">Loading…</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total riders" value={stats?.totalRiders ?? 0} />
          <StatCard label="Online" value={stats?.onlineRiders ?? 0} />
          <StatCard label="Active deliveries" value={stats?.activeDeliveries ?? 0} />
          <StatCard label="Completed today" value={stats?.completedToday ?? 0} />
        </div>
      )}
    </DashboardLayout>
  );
}
