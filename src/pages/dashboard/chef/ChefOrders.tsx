import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, ClipboardList, Utensils, Wallet, Settings, Check, RefreshCcw } from "lucide-react";
import { api, type Order } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { StatusBadge } from "@/components/app/AppUI";
import { toast } from "sonner";

const NAV = [
  { to: "/chef", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/chef/orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { to: "/chef/menu", label: "Menu", icon: <Utensils size={18} /> },
  { to: "/chef/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/chef/settings", label: "Settings", icon: <Settings size={18} /> },
];

// Chef-controlled transitions (forward only)
const NEXT: Record<string, Order["status"][]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["preparing", "cancelled"],
  preparing: ["ready", "cancelled"],
  ready: [],
};

export default function ChefOrders() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["chef-orders"],
    queryFn: () => api.listOrders({ limit: 100 }),
  });

  const update = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Order["status"] }) => api.updateOrderStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chef-orders"] });
      toast.success("Order updated");
    },
    onError: (e: Error) => toast.error(e.message || "Could not update order"),
  });

  const orders = (data || []).slice().sort((a, b) => (a.isPriority === b.isPriority ? 0 : a.isPriority ? -1 : 1));

  return (
    <DashboardLayout title="Orders" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Kitchen Orders</h1>

      {isLoading && <p className="animate-pulse pk-muted">Loading orders…</p>}

      {!isLoading && orders.length === 0 && (
        <p className="pk-card p-8 text-center pk-muted text-sm">
          No orders yet. When customers order from your kitchen they'll appear here.
        </p>
      )}

      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="pk-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="pk-panel-title">#{o.id.slice(0, 8)}</h3>
                  {o.isPriority && (
                    <span className="pk-chip border-orange-300 bg-orange-50 text-orange-700">Priority</span>
                  )}
                  <StatusBadge status={o.status} />
                </div>
                <p className="mt-1 pk-muted text-sm">{o.customer?.name || "Customer"}</p>
              </div>
              <span className="font-heading text-xl font-bold text-[#150702]">{fmt(o.totalAmount)}</span>
            </div>

            <div className="mt-4 rounded-xl bg-amber-50 p-3">
              {o.items.map((it, i) => (
                <div key={i} className="flex justify-between py-0.5 text-sm text-[#150702]/75">
                  <span>{it.quantity} × {it.name}</span>
                  <span className="font-medium">{fmt(it.price * it.quantity)}</span>
                </div>
              ))}
            </div>

            {o.deliveryAddress && (
              <p className="mt-3 pk-muted text-sm">
                Deliver to: {o.deliveryAddress.street}, {o.deliveryAddress.city}
              </p>
            )}
            {o.notes && <p className="mt-1 text-sm italic text-[#150702]/50">"{o.notes}"</p>}

            {(NEXT[o.status] || []).length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {NEXT[o.status].map((s) => (
                  <button
                    key={s}
                    onClick={() => update.mutate({ id: o.id, status: s })}
                    disabled={update.isPending}
                    className={`pk-btn px-4 py-2 text-sm ${
                      s === "cancelled"
                        ? "border border-red-300 bg-white text-red-600 hover:bg-red-50"
                        : "pk-btn-primary"
                    }`}
                  >
                    {s === "cancelled" ? (
                      <><RefreshCcw size={15} /> Mark cancelled</>
                    ) : (
                      <><Check size={15} /> Mark {s}</>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

function fmt(v: string | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
