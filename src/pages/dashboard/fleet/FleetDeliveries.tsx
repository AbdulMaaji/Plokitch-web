import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Package, Users, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { StatusBadge } from "@/components/app/AppUI";
import { toast } from "sonner";

const NAV = [
  { to: "/fleet", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/fleet/deliveries", label: "Deliveries", icon: <Package size={18} /> },
  { to: "/fleet/riders", label: "Riders", icon: <Users size={18} /> },
  { to: "/fleet/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function FleetDeliveries() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["fleet-orders"], queryFn: () => api.getFleetOrders() });
  const { data: riders } = useQuery({ queryKey: ["fleet-riders"], queryFn: () => api.getFleetRiders() });
  const [assign, setAssign] = useState<{ orderId: string; riderId: string } | null>(null);

  const doAssign = useMutation({
    mutationFn: ({ orderId, riderId }: { orderId: string; riderId: string }) => api.assignFleetOrder(orderId, riderId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fleet-orders"] });
      qc.invalidateQueries({ queryKey: ["fleet-stats"] });
      setAssign(null);
      toast.success("Order assigned");
    },
    onError: (e: Error) => toast.error(e.message || "Could not assign order"),
  });

  const onlineRiders = (riders?.riders || []).filter((r) => r.isOnline);

  return (
    <DashboardLayout title="Deliveries" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Fleet Deliveries</h1>

      {isLoading && <p className="animate-pulse pk-muted">Loading…</p>}

      <section className="mb-8">
        <h2 className="mb-4 pk-panel-title">Ready for assignment</h2>
        {!data?.available?.length ? (
          <p className="pk-card p-6 pk-muted text-sm">
            No ready orders to assign right now.
          </p>
        ) : (
          <div className="space-y-3">
            {data.available.map((o) => (
              <div key={o.id} className="pk-list-row">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="pk-panel-title text-base">#{o.id.slice(0, 8)} · {o.vendorName}</h3>
                    <p className="pk-muted text-sm">{quote(o.deliveryAddress)}</p>
                  </div>
                  <span className="pk-panel-title text-base">{fmt(o.totalAmount)}</span>
                </div>
                <div className="mt-3">
                  {assign?.orderId === o.id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        className="pk-input sm:w-64"
                        value={assign.riderId}
                        onChange={(e) => setAssign({ orderId: o.id, riderId: e.target.value })}
                      >
                        <option value="">Select online rider…</option>
                        {onlineRiders.map((r) => (
                          <option key={r.userId} value={r.userId}>{r.name || r.email}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => doAssign.mutate(assign)}
                        disabled={!assign.riderId || doAssign.isPending}
                        className="pk-btn pk-btn-primary px-4 py-2 text-sm"
                      >
                        Assign
                      </button>
                      <button onClick={() => setAssign(null)} className="pk-muted text-sm hover:underline">Cancel</button>
                    </div>
                  ) : (
                    <button onClick={() => setAssign({ orderId: o.id, riderId: "" })} className="pk-btn pk-btn-outline px-4 py-2 text-sm">
                      Assign to rider
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 pk-panel-title">Active deliveries</h2>
        {!data?.active?.length ? (
          <p className="pk-card p-6 pk-muted text-sm">
            No active deliveries.
          </p>
        ) : (
          <div className="space-y-3">
            {data.active.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 pk-list-row">
                <div>
                  <h3 className="pk-panel-title text-base">#{o.id.slice(0, 8)} · {o.vendorName}</h3>
                  <p className="pk-muted text-sm">Rider: {o.riderName || "—"}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="pk-panel-title text-base">{fmt(o.totalAmount)}</span>
                  <StatusBadge status={o.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}

function fmt(v: string | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
function quote(addr?: { street?: string; city?: string } | null) {
  if (!addr) return "See details";
  return `${addr.street || ""}, ${addr.city || ""}`.trim() || "See details";
}
