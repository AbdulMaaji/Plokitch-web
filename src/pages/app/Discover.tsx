import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/app/AppLayout";
import { KitchenCard, SectionTitle, Spinner, EmptyState } from "@/components/app/AppUI";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Home-cooked", "Grill", "Traditional", "Pastries", "Vegetarian"] as const;

export default function Discover() {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["vendors", filter],
    queryFn: () => api.listVendors({ limit: 50 }),
  });

  useEffect(() => {
    if (filter === "All") return;
  }, [filter]);

  const vendors = data || [];
  const searched = search.trim()
    ? vendors.filter((v) => {
        const q = search.toLowerCase();
        if ((v.businessName || "").toLowerCase().includes(q)) return true;
        if ((v.cuisineType || "").toLowerCase().includes(q)) return true;
        if ((v.specialty || "").toLowerCase().includes(q)) return true;
        // also search menu item names
        if (Array.isArray(v.menuItems) && v.menuItems.some((m: any) => (m.name || "").toLowerCase().includes(q))) return true;
        return false;
      })
    : vendors;
  const filtered =
    filter === "All"
      ? searched
      : vendors.filter(
          (v) =>
            (v.cuisineType || "").toLowerCase().includes(filter.toLowerCase()) ||
            (v.specialty || "").toLowerCase().includes(filter.toLowerCase())
        );

  return (
    <AppLayout>
      <SectionTitle
        kicker="Discover"
        title="Explore local kitchens"
        action={
          <Link to="/favorites" className="pk-btn pk-btn-outline px-4 py-2 text-sm">
            My favorites
          </Link>
        }
      />

      <p className="pk-muted mb-6 -mt-3 max-w-2xl text-sm">
        Browse verified home kitchens and chefs near you. When you're ready,
        order and track your delivery all in one place.
      </p>

      <div className="mb-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search kitchens, cuisine, or specialty"
          className="pk-input w-full max-w-md"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn("pk-chip pk-chip-filter transition", filter === f && "pk-chip-filter-active")}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading && <Spinner label="Finding kitchens…" />}

      {isError && (
        <EmptyState
          title="Couldn't load kitchens"
          description="We couldn't reach the kitchen directory. Please try again."
          action={
            <button type="button" onClick={() => refetch()} className="pk-btn pk-btn-primary">
              Retry
            </button>
          }
        />
      )}

      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          title="No kitchens found"
          description="Try a different filter, or check back soon as new kitchens join."
          action={
            <Link to="/join" className="pk-btn pk-btn-dark">
              Become a kitchen
            </Link>
          }
        />
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <KitchenCard key={v.id} vendor={v} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}
