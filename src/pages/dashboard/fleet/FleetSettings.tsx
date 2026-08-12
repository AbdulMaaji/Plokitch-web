import { useQuery } from "@tanstack/react-query";
import { LayoutDashboard, Package, Users, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { WalletPanel } from "@/components/app/WalletPanel";

const NAV = [
  { to: "/fleet", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/fleet/deliveries", label: "Deliveries", icon: <Package size={18} /> },
  { to: "/fleet/riders", label: "Riders", icon: <Users size={18} /> },
  { to: "/fleet/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function FleetSettings() {
  const { data: company } = useQuery({ queryKey: ["fleet-company"], queryFn: () => api.getMyCompany() });

  return (
    <DashboardLayout title="Settings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Fleet Settings</h1>

      <div className="mb-6 pk-card">
        <h2 className="mb-4 pk-panel-title">Company</h2>
        {company ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Company name", company.companyName],
              ["Contact", company.contactName],
              ["Email", company.contactEmail],
              ["Phone", company.contactPhone],
              ["RC number", company.rcNumber || "—"],
              ["Fleet size", String(company.fleetSize ?? 0)],
            ].map(([k, v]) => (
              <div key={String(k)}>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#642714]">{k}</p>
                <p className="mt-1 text-[#150702]">{v || "—"}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="pk-muted text-sm">Company details unavailable.</p>
        )}
      </div>

      <div className="pk-card">
        <h2 className="mb-4 pk-panel-title">Fleet wallet</h2>
        <WalletPanel />
      </div>
    </DashboardLayout>
  );
}
