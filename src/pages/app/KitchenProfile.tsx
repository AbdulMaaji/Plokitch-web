import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { api, type MenuItem, type VendorReview, type Vendor } from "@/lib/api";
import { slugify } from "@/lib/utils";
import DishDetailOverlay from "@/components/customer/DishDetailOverlay";
import { useCart } from "@/context/CartContext";
import { AppLayout } from "@/components/app/AppLayout";
import { Spinner, EmptyState, PriceTag } from "@/components/app/AppUI";
import { toast } from "sonner";
import { UtensilsCrossed, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_LABEL: Record<string, string> = {
  mains: "Mains",
  sides: "Sides",
  starters: "Starters",
  desserts: "Desserts",
  drinks: "Drinks",
  specials: "Specials",
};

export default function KitchenProfile() {
  const { vendorSlug, productSlug } = useParams<{ vendorSlug: string; productSlug?: string }>();
  const { add } = useCart();
  const [activeCat, setActiveCat] = useState("all");
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<VendorReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const v = await api.getVendor(vendorSlug!);
        if (!mounted) return;
        setVendor(v);
        const items = Array.isArray(v.menuItems) && v.menuItems.length > 0 ? v.menuItems : [];
        setMenu(items);
        // fetch reviews for vendor
        setReviewsLoading(true);
        try {
          const rev = await api.getVendorReviews(v.id);
          if (mounted) setReviews(Array.isArray(rev) ? rev : []);
        } catch (e) {
          if (mounted) setReviews([]);
        } finally {
          if (mounted) setReviewsLoading(false);
        }
        // auto-open if productSlug provided
        if (productSlug && items.length > 0) {
          const found = items.find((m) => slugify(m.name) === productSlug || m.id === productSlug);
          if (found) setSelected(found);
        }
      } catch (err: any) {
        setError(err?.message || "Could not load kitchen");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [vendorSlug, productSlug]);

  const reviewList: VendorReview[] = reviews || [];

  if (loading) {
    return (
      <AppLayout>
        <Spinner label="Loading kitchen…" />
      </AppLayout>
    );
  }

  if (error || !vendor) {
    return (
      <AppLayout>
        <EmptyState
          title="Kitchen not found"
          description={error || "This kitchen may have gone offline or the link is incorrect."}
          action={
            <Link to="/discover" className="pk-btn pk-btn-primary">
              Back to Explore
            </Link>
          }
        />
      </AppLayout>
    );
  }

  const categories = ["all", ...Array.from(new Set(menu.map((m) => m.category)))];
  const shown = activeCat === "all" ? menu : menu.filter((m) => m.category === activeCat);

  const handleAdd = (item: MenuItem) => {
    add(item, vendor.businessName);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <>
      <AppLayout>
      <Link to="/discover" className="pk-back-link">
        ← Back to Explore
      </Link>

      <div className="pk-hero-banner">
        {vendor.bannerUrl || vendor.imageUrl ? (
          <img
            src={vendor.bannerUrl || vendor.imageUrl || ""}
            alt={vendor.businessName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-pk-brown/35">
            <UtensilsCrossed size={56} strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-pk-dark/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-pk-cream">
            <div className="min-w-0">
              <h1 className="pk-hero-banner-title truncate">{vendor.businessName}</h1>
              <p className="mt-1 pk-muted text-sm truncate">
                {vendor.cuisineType} · {vendor.location?.city || "Local"} · {vendor.deliveryTime}
              </p>
            </div>
            {Number(vendor.rating) > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-pk-cream px-3 py-1 text-sm font-semibold text-pk-dark">
                <Star size={14} className="fill-pk-orange text-pk-orange" />
                {Number(vendor.rating).toFixed(1)}
              </span>
            )}
        </div>
      </div>

      {vendor.description && <p className="pk-muted mt-6 max-w-3xl text-base">{vendor.description}</p>}

      {menu.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActiveCat(c)}
              className={cn(
                "pk-chip pk-chip-filter transition",
                activeCat === c && "pk-chip-filter-active"
              )}
            >
              {c === "all" ? "All" : CATEGORY_LABEL[c] || c}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 space-y-3">
        {shown.map((item) => (
          <div key={item.id} className="pk-list-row">
            {(() => {
              const img = item.imageUrl || (Array.isArray(item.imageUrls) && item.imageUrls[0]) || undefined;
              return img ? (
                <img src={img} alt={item.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-pk-amber/40 text-pk-brown/50">
                  <UtensilsCrossed size={28} strokeWidth={1.5} />
                </div>
              );
            })()}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="pk-panel-title text-lg">{item.name}</h3>
                <PriceTag value={item.price} />
              </div>
              {item.description && (
                <p className="pk-muted mt-0.5 line-clamp-2 text-sm">{item.description}</p>
              )}
              {item.prepTime && <p className="pk-muted mt-1 text-xs">~{item.prepTime}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="pk-btn pk-btn-outline text-sm"
              >
                View
              </button>
              <button
                type="button"
                onClick={() => handleAdd(item)}
                disabled={!item.isAvailable}
                className="pk-btn pk-btn-primary shrink-0 px-4 py-2 text-sm"
              >
                {item.isAvailable ? "Add" : "Sold out"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {menu.length === 0 && (
        <div className="mt-8">
          <EmptyState
            title="Menu coming soon"
            description="This kitchen hasn't published its menu yet. Check back soon."
          />
        </div>
      )}

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="pk-section-title text-2xl">Customer reviews</h2>
          {Number(vendor.rating || 0) > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-pk-amber/20 px-3 py-1 text-sm font-semibold text-pk-dark">
              <Star size={14} className="fill-pk-orange text-pk-orange" />
              {Number(vendor.rating).toFixed(1)}
            </span>
          )}
        </div>

        {reviewsLoading ? (
          <div className="pk-card p-6 text-sm text-pk-dark/60">Loading reviews…</div>
        ) : reviewList.length === 0 ? (
          <div className="pk-card p-6 text-sm text-pk-dark/60">No reviews have been submitted for this kitchen yet.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviewList.map((review, index) => {
              const customer = review.customerName || review.author || review.name || `Customer ${index + 1}`;
              const body = review.comment || review.review || review.text || "Great experience with this kitchen.";
              const rating = Number(review.rating ?? 0);

              return (
                <div key={review.id || `${customer}-${index}`} className="pk-card">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-heading text-base uppercase text-pk-dark">{customer}</p>
                      <p className="text-xs text-pk-dark/60">Verified customer</p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-pk-cream px-2 py-1 text-xs font-semibold text-pk-dark">
                      <Star size={12} className="fill-pk-orange text-pk-orange" />
                      {Number.isFinite(rating) && rating > 0 ? rating.toFixed(1) : "5.0"}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-pk-dark/75">“{body}”</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
      </AppLayout>
      {selected && <DishDetailOverlay dish={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
