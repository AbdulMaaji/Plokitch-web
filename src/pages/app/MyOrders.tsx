import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api, timeAgo } from "@/lib/api";
import { AppLayout } from "@/components/app/AppLayout";
import { EmptyState, Spinner, StatusBadge } from "@/components/app/AppUI";

export default function MyOrders() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["my-orders"],
    queryFn: () => api.listOrders({ limit: 50 }),
  });

  return (
    <AppLayout>
      <h1 className="pk-section-title mb-6">My Orders</h1>

      {isLoading && <Spinner label="Loading orders…" />}

      {!isLoading && isError && (
        <EmptyState
          title="Couldn't load orders"
          action={
            <button type="button" onClick={() => refetch()} className="pk-btn pk-btn-primary">
              Retry
            </button>
          }
        />
      )}

      {!isLoading && !isError && (!data || data.length === 0) && (
        <EmptyState
          title="No orders yet"
          description="When you place an order, it'll show up here so you can track it."
          action={<Link to="/discover" className="pk-btn pk-btn-primary">Explore kitchens</Link>}
        />
      )}

      {!isLoading && !isError && data && data.length > 0 && (
        <div className="space-y-3">
          {data.map((order) => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="pk-list-row pk-list-row-interactive no-underline"
            >
              <div className="min-w-0 flex-1">
                <p className="pk-panel-title text-lg">{order.vendor?.businessName || order.vendorName || "Kitchen"}</p>
                <p className="pk-muted text-sm">
                  {fmt(order.totalAmount)} · {timeAgo(order.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={order.status} />
                <span className="pk-muted">→</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppLayout>
  );
}

function fmt(v: string | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
