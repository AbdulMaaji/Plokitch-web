import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api, timeAgo } from "@/lib/api";
import { AppLayout } from "@/components/app/AppLayout";
import { EmptyState, Spinner, StatusBadge } from "@/components/app/AppUI";
import { cn } from "@/lib/utils";

const STEPS = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "picking",
  "delivering",
  "completed",
];

const STEP_LABEL: Record<string, string> = {
  pending: "Order placed",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready",
  picking: "Pickup",
  delivering: "Out for delivery",
  completed: "Delivered",
};

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: order, isLoading, isError } = useQuery({
    queryKey: ["order", id],
    queryFn: () => api.getOrder(id!),
    enabled: !!id,
    refetchInterval: 15000,
  });

  if (isLoading) {
    return (
      <AppLayout>
        <Spinner label="Loading order…" />
      </AppLayout>
    );
  }

  if (isError || !order) {
    return (
      <AppLayout>
        <EmptyState
          title="Order not found"
          description="This order couldn't be loaded."
          action={<Link to="/orders" className="pk-btn pk-btn-primary">My Orders</Link>}
        />
      </AppLayout>
    );
  }

  const cancelled = order.status === "cancelled";
  const currentIdx = cancelled ? -1 : STEPS.indexOf(order.status);

  return (
    <AppLayout>
      <Link to="/orders" className="pk-back-link">
        ← My Orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="pk-section-title">Order #{order.id.slice(0, 8)}</h1>
          <p className="pk-muted mt-1 text-sm">
            {order.vendor?.businessName || order.vendorName} · {timeAgo(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {cancelled ? (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-semibold text-red-700">This order was cancelled.</p>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex items-center">
            {STEPS.map((s, i) => {
              const done = i <= currentIdx;
              return (
                <div key={s} className="flex flex-1 flex-col items-center">
                  <div className={cn("pk-step-dot", done ? "pk-step-dot-done" : "pk-step-dot-idle")}>
                    {i + 1}
                  </div>
                  <span className={cn("mt-2 hidden text-center text-[11px] font-medium sm:block", done ? "pk-body" : "pk-muted")}>
                    {STEP_LABEL[s]}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="pk-accent-bar mx-6 -mt-7">
            <div
              className="pk-accent-bar-fill"
              style={{ width: `${(currentIdx / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="pk-card">
          <h2 className="pk-panel-title mb-3">Items</h2>
          <div className="space-y-2">
            {order.items.map((it, i) => (
              <div key={i} className="flex justify-between text-sm pk-body">
                <span>{it.quantity} × {it.name}</span>
                <span className="font-semibold">{fmt(it.price * it.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1 border-t border-pk-divider pt-3 text-sm">
            <div className="pk-summary-line">
              <span>Delivery fee</span>
              <span>{fmt(order.deliveryFee)}</span>
            </div>
            <div className="pk-summary-total text-base">
              <span>Total</span>
              <span>{fmt(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div className="pk-card">
          <h2 className="pk-panel-title mb-3">Delivery</h2>
          {order.deliveryAddress && (
            <p className="pk-muted text-sm">
              {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state}
            </p>
          )}
          {order.notes && <p className="pk-muted mt-2 text-sm">Note: {order.notes}</p>}
          {order.rider && (
            <div className="mt-4 rounded-xl bg-pk-amber/30 p-3 text-sm">
              <span className="font-semibold text-pk-brown">Your rider:</span>{" "}
              <span className="pk-muted">{order.rider.name}</span>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function fmt(v: string | number | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
