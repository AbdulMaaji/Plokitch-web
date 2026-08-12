import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { formatNaira, type Vendor } from "@/lib/api";
import { cn } from "@/lib/utils";
import { UtensilsCrossed } from "lucide-react";

export function Spinner({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-20", className)}>
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-pk-orange border-t-transparent" />
      {label && <p className="text-sm text-pk-dark/50">{label}</p>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="pk-card flex flex-col items-center justify-center px-6 py-16 text-center">
      {icon && <div className="mb-4 text-pk-orange">{icon}</div>}
      <h3 className="pk-section-title text-2xl">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-pk-dark/55">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function SectionTitle({ kicker, title, action }: { kicker?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {kicker && <p className="pk-sr-label">{kicker}</p>}
        <h1 className="pk-section-title mt-1">{title}</h1>
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700 border-amber-200",
    confirmed: "bg-blue-50 text-blue-700 border-blue-200",
    preparing: "bg-orange-50 text-orange-700 border-orange-200",
    ready: "bg-purple-50 text-purple-700 border-purple-200",
    picking: "bg-teal-50 text-teal-700 border-teal-200",
    delivering: "bg-indigo-50 text-indigo-700 border-indigo-200",
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span className={cn("pk-chip capitalize", map[status] || "bg-gray-100 text-gray-600 border-gray-200")}>
      {status}
    </span>
  );
}

export function KitchenCard({ vendor }: { vendor: Vendor }) {
  const img = vendor.imageUrl || null;
  return (
    <Link
      to={`/kitchen/${vendor.slug || vendor.id}`}
      className="pk-card group overflow-hidden p-0 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-44 w-full overflow-hidden bg-pk-amber/40">
        {img ? (
          <img src={img} alt={vendor.businessName} className="h-full w-full object-cover transition group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-pk-brown/40">
            <UtensilsCrossed size={40} strokeWidth={1.5} />
          </div>
        )}
        {vendor.isVerified && (
          <span className="absolute left-3 top-3 pk-chip border-emerald-200 bg-white/90 text-emerald-700">
            Verified
          </span>
        )}
        {vendor.isActive === false && vendor.isVerified === undefined && (
          <span className="absolute left-3 top-3 pk-chip border-pk-divider bg-white/90 text-pk-brown">New</span>
        )}
      </div>
      <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading text-xl uppercase text-pk-dark">{vendor.businessName}</h3>
            {Number(vendor.rating) > 0 && (
              <span className="flex items-center gap-1 text-sm font-semibold text-pk-brown">
                <span className="text-pk-orange">★</span> {Number(vendor.rating).toFixed(1)}
                {vendor.totalReviews ? <span className="text-pk-dark/40">({vendor.totalReviews})</span> : null}
              </span>
            )}
          </div>
            <p className="mt-1 line-clamp-1 text-sm text-pk-dark/55">{vendor.description || vendor.cuisineType || "Local kitchen"}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-pk-dark/50">
          <span>{vendor.cuisineType || "Home-cooked"}</span>
          {vendor.deliveryTime && <span>{vendor.deliveryTime}</span>}
        </div>
      </div>
    </Link>
  );
}

export function PriceTag({ value, className }: { value: string | number; className?: string }) {
  return <span className={cn("font-semibold text-pk-dark", className)}>{formatNaira(value)}</span>;
}
