import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/app/AppLayout";
import { EmptyState, KitchenCard, Spinner } from "@/components/app/AppUI";
import { toast } from "sonner";

export default function Favorites() {
  const qc = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["favorites"],
    queryFn: () => api.favorites(),
  });

  const remove = useMutation({
    mutationFn: (vendorId: string) => api.toggleFavorite(vendorId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Removed from favorites");
    },
  });

  return (
    <AppLayout>
      <h1 className="pk-section-title mb-6">My Favorites</h1>

      {isLoading && <Spinner label="Loading favorites…" />}
      {!isLoading && isError && (
        <EmptyState title="Couldn't load favorites" action={<button onClick={() => refetch()} className="pk-btn pk-btn-primary">Retry</button>} />
      )}
      {!isLoading && !isError && (!data || data.length === 0) && (
        <EmptyState
          title="No favorites yet"
          description="Save kitchens you love so they're easy to find later."
          action={<Link to="/discover" className="pk-btn pk-btn-primary">Explore kitchens</Link>}
        />
      )}
      {!isLoading && !isError && data && data.length > 0 && (
        <div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((v) => (
              <div key={v.id} className="relative">
                <KitchenCard vendor={v} />
                <button
                  onClick={() => remove.mutate(v.id)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-500 shadow hover:bg-red-500 hover:text-white"
                  aria-label="Remove favorite"
                >
                  ♥
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
