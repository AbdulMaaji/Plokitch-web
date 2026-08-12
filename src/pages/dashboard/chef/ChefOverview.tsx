import { Link } from "react-router-dom";
import { LayoutDashboard, ClipboardList, Utensils, Wallet, Settings } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DashboardLayout, StatCard } from "@/components/app/DashboardLayout";
import { useMyVendor } from "@/hooks/useMyVendor";
import { StatusBadge } from "@/components/app/AppUI";
import { timeAgo } from "@/lib/api";

const NAV = [
  { to: "/chef", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/chef/orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { to: "/chef/menu", label: "Menu", icon: <Utensils size={18} /> },
  { to: "/chef/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/chef/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function ChefOverview() {
  const { vendor, isLoading: vendorLoading, hasVendor } = useMyVendor();
  const { data: orders, isLoading } = useQuery({
    queryKey: ["chef-orders"],
    queryFn: () => api.listOrders({ limit: 20 }),
    enabled: hasVendor,
  });

  const activeCount = (orders || []).filter((o) =>
    ["pending", "confirmed", "preparing", "ready"].includes(o.status)
  ).length;

  return (
    <DashboardLayout title={vendor?.businessName || "My Kitchen"} nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      {vendorLoading && <p className="animate-pulse pk-muted">Loading your kitchen…</p>}

      {!vendorLoading && !hasVendor && (
        <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white/80 p-8 text-center">
          <h2 className="text-xl font-bold text-[#150702]">Set up your kitchen</h2>
          <p className="mt-2 pk-muted text-sm">
            Create your kitchen profile so customers can find and order from you.
          </p>
          <Link to="/chef/settings" className="pk-btn pk-btn-primary mt-6">
            Create kitchen profile
          </Link>
        </div>
      )}

      {hasVendor && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="pk-section-title">{vendor?.businessName}</h1>
              <p className="mt-1 pk-muted text-sm">
                {vendor?.cuisineType || "Local kitchen"} · {vendor?.slug}
              </p>
            </div>
            <StatusBadge status={vendor?.isActive ? "active" : "preparing"} />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Menu items" value={vendor?.menuItems?.length ?? 0} />
            <StatCard label="Total orders" value={vendor?.totalOrders ?? 0} />
            <StatCard label="Active orders" value={activeCount} />
            <StatCard label="Delivery time" value={vendor?.deliveryTime || "—"} />
          </div>

          <div className="mt-8">
            <h2 className="mb-4 pk-panel-title">Recent orders</h2>
            {isLoading ? (
              <p className="animate-pulse pk-muted">Loading orders…</p>
            ) : !orders?.length ? (
              <p className="pk-card p-6 pk-muted text-sm">
                No orders yet. They'll appear here when customers place orders.
              </p>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 6).map((o) => (
                  <Link
                    key={o.id}
                    to="/chef/orders"
                    className="flex flex-wrap items-center justify-between gap-3 pk-list-row"
                  >
                    <div>
                      <p className="pk-panel-title text-base">
                        #{o.id.slice(0, 8)} · {o.items.reduce((n, i) => n + i.quantity, 0)} items
                      </p>
                      <p className="pk-muted text-sm">
                        {o.customer?.name || "Customer"} · {timeAgo(o.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="pk-panel-title text-base">{fmt(o.totalAmount)}</span>
                      <StatusBadge status={o.status} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

function fmt(v: string | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
