import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Package, MapPin, Store, UserCheck, ChevronDown, Bike } from "lucide-react";
import { toast } from "sonner";
import FleetLayout from "@/components/layouts/FleetLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { fleetApi, type FleetActiveOrder, type FleetAvailableOrder } from "@/lib/fleet";

const STATUS_STYLES: Record<string, string> = {
  ready: "bg-blue-500/15 text-blue-400",
  picking: "bg-amber-500/15 text-amber-400",
  delivering: "bg-teal/15 text-teal",
  preparing: "bg-purple-500/15 text-purple-400",
  confirmed: "bg-gold/15 text-gold",
};

function addressLine(o: FleetActiveOrder | FleetAvailableOrder): string {
  const a = o.deliveryAddress;
  if (!a) return "No delivery address";
  return [a.street, a.city, a.state].filter(Boolean).join(", ");
}

const FleetDeliveries = () => {
  const { data: session } = authClient.useSession();
  const token = session?.session?.token;
  const queryClient = useQueryClient();

  const { data: me } = useQuery({
    queryKey: ["fleet-me"],
    queryFn: () => fleetApi.getMe(token!),
    enabled: !!token,
  });

  const { data: ridersData } = useQuery({
    queryKey: ["fleet-riders"],
    queryFn: () => fleetApi.getRiders(token!),
    enabled: !!token,
    refetchInterval: 15000,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["fleet-orders"],
    queryFn: () => fleetApi.getOrders(token!),
    enabled: !!token,
    refetchInterval: 10000,
  });

  const assign = useMutation({
    mutationFn: ({ orderId, riderId }: { orderId: string; riderId: string }) =>
      fleetApi.assignOrder(token!, orderId, riderId),
    onSuccess: () => {
      toast.success("Delivery offered to rider", {
        description: "The rider has 5 minutes to accept before it returns to the pool.",
      });
      queryClient.invalidateQueries({ queryKey: ["fleet-orders"] });
    },
    onError: (err: any) => toast.error(err?.message || "Failed to assign delivery"),
  });

  const onlineRiders = (ridersData?.riders ?? []).filter((r) => r.isOnline);
  const active = data?.active ?? [];
  const available = data?.available ?? [];

  return (
    <FleetLayout companyName={me?.companyName}>
      <div className="space-y-8">
        <PageHeader
          title="Deliveries"
          subtitle="Assign ready orders to your riders and track active deliveries."
        />

        {/* Available pool */}
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <Package size={18} className="text-gold" /> Ready to assign
            <span className="text-xs font-bold text-muted-foreground">({available.length})</span>
          </h2>

          {isLoading ? (
            <div className="py-10 text-center text-sm text-muted-foreground animate-pulse">Loading…</div>
          ) : available.length === 0 ? (
            <div className="bg-dark-surface border border-gold/10 rounded-2xl py-10 px-6 text-center text-sm text-muted-foreground">
              No orders are ready for dispatch right now.
            </div>
          ) : (
            <div className="space-y-3">
              {available.map((o) => (
                <div
                  key={o.id}
                  className="bg-dark-surface border border-gold/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">#{o.id.slice(0, 8)}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-500/15 text-blue-400">
                        Ready
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white mt-1 flex items-center gap-1.5">
                      <Store size={13} className="text-gold/60" /> {o.vendorName ?? "Vendor"}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <MapPin size={13} className="text-gold/60" /> {addressLine(o)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-white">₦{Number(o.totalAmount).toLocaleString()}</p>
                    <p className="text-[11px] text-muted-foreground">
                      Fee ₦{Number(o.deliveryFee ?? 0).toLocaleString()}
                    </p>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        disabled={assign.isPending}
                        className="bg-gold text-background hover:bg-gold/90 gap-2 shrink-0"
                      >
                        <UserCheck size={15} /> Assign <ChevronDown size={14} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-dark-surface border-gold/10 text-white w-56">
                      <DropdownMenuLabel className="text-xs text-muted-foreground">
                        Online riders
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator className="bg-gold/10" />
                      {onlineRiders.length === 0 ? (
                        <div className="px-2 py-3 text-xs text-muted-foreground text-center">
                          No riders online
                        </div>
                      ) : (
                        onlineRiders.map((r) => (
                          <DropdownMenuItem
                            key={r.id}
                            onClick={() => assign.mutate({ orderId: o.id, riderId: r.userId })}
                            className="hover:bg-gold/10 cursor-pointer flex items-center gap-2"
                          >
                            <Bike size={14} className="text-gold" />
                            <span className="truncate">{r.name ?? "Rider"}</span>
                          </DropdownMenuItem>
                        ))
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Active deliveries */}
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <Bike size={18} className="text-gold" /> Active deliveries
            <span className="text-xs font-bold text-muted-foreground">({active.length})</span>
          </h2>

          {active.length === 0 ? (
            <div className="bg-dark-surface border border-gold/10 rounded-2xl py-10 px-6 text-center text-sm text-muted-foreground">
              Your riders have no active deliveries.
            </div>
          ) : (
            <div className="space-y-3">
              {active.map((o) => (
                <div
                  key={o.id}
                  className="bg-dark-surface border border-gold/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">#{o.id.slice(0, 8)}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          STATUS_STYLES[o.status] ?? "bg-muted/15 text-muted-foreground"
                        }`}
                      >
                        {o.status}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white mt-1 flex items-center gap-1.5">
                      <Store size={13} className="text-gold/60" /> {o.vendorName ?? "Vendor"}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <MapPin size={13} className="text-gold/60" /> {addressLine(o)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Rider</p>
                    <p className="text-sm font-bold text-gold flex items-center gap-1.5 justify-end">
                      <Bike size={13} /> {o.riderName ?? "Unassigned"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </FleetLayout>
  );
};

export default FleetDeliveries;
