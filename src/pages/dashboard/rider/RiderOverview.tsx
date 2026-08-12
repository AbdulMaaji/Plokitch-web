import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, MapPin, Wallet, Settings, Bike, Check } from "lucide-react";
import { api, ApiError, type Order } from "@/lib/api";
import { DashboardLayout, StatCard } from "@/components/app/DashboardLayout";
import { StatusBadge } from "@/components/app/AppUI";
import { toast } from "sonner";

const NAV = [
  { to: "/rider", label: "Deliveries", icon: <MapPin size={18} /> },
  { to: "/rider/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/rider/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function RiderOverview() {
  const qc = useQueryClient();
  const [vehicleType, setVehicleType] = useState("Bicycle");
  const [showSetup, setShowSetup] = useState(false);

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ["rider-profile"],
    queryFn: () => api.getMyRiderProfile(),
    retry: false,
  });

  const { data: available } = useQuery({
    queryKey: ["rider-available"],
    queryFn: () => api.availableOrders(),
    enabled: !!profile,
    refetchInterval: 30000,
  });

  const { data: myOrders } = useQuery({
    queryKey: ["rider-orders"],
    queryFn: () => api.listOrders({ limit: 50 }),
    enabled: !!profile,
    refetchInterval: 20000,
  });

  const createProfile = useMutation({
    mutationFn: () => api.createRiderProfile({ vehicleType: vehicleType || "Bicycle" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rider-profile"] });
      setShowSetup(false);
      toast.success("Rider profile created");
    },
    onError: (e: Error) => toast.error(e.message || "Could not create profile"),
  });

  const toggleOnline = useMutation({
    mutationFn: (isAvailable: boolean) => api.updateRider({ isAvailable }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rider-profile"] });
      toast.success("Availability updated");
    },
    onError: (e: Error) => toast.error(e.message || "Could not update availability"),
  });

  const accept = useMutation({
    mutationFn: (orderId: string) => api.updateOrderStatus(orderId, "picking"),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rider-available"] });
      qc.invalidateQueries({ queryKey: ["rider-orders"] });
      toast.success("Delivery accepted!");
    },
    onError: (e: Error) => toast.error(e.message || "Could not accept delivery"),
  });

  const advance = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Order["status"] }) => api.updateOrderStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rider-orders"] });
      qc.invalidateQueries({ queryKey: ["rider-available"] });
    },
    onError: (e: Error) => toast.error(e.message || "Could not update delivery"),
  });

  if (isLoading) {
    return (
      <DashboardLayout title="Deliveries" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
        <p className="animate-pulse pk-muted">Loading…</p>
      </DashboardLayout>
    );
  }

  // No rider profile yet → setup
  if (!profile) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <DashboardLayout title="Deliveries" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#150702] text-[#fff6d9]">
            <Bike size={30} />
          </div>
          <h2 className="mt-4 text-xl font-bold text-[#150702]">
            {notFound ? "Set up your rider profile" : "Unable to load rider profile"}
          </h2>
          <p className="mt-2 pk-muted text-sm">
            {notFound
              ? "Create your profile to start accepting and completing deliveries."
              : (error as Error | null)?.message || "Please try again."}
          </p>
          {notFound && (
            <div className="mt-6 pk-card text-left">
              <label className="pk-label">Vehicle type</label>
              <select className="pk-input" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                {["Bicycle", "Scooter", "Motorcycle", "Car"].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
              <button onClick={() => createProfile.mutate()} disabled={createProfile.isPending} className="pk-btn pk-btn-primary mt-4 w-full">
                {createProfile.isPending ? "Creating…" : "Create profile"}
              </button>
            </div>
          )}
        </div>
      </DashboardLayout>
    );
  }

  const active = (myOrders || []).filter((o) => ["picking", "delivering"].includes(o.status));

  return (
    <DashboardLayout title="Deliveries" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="pk-section-title">Rider Center</h1>
          <p className="mt-1 pk-muted text-sm">
            {profile.vehicleType || "Rider"} · {profile.isOnline ? "Online" : "Offline"}
          </p>
        </div>
        <button
          onClick={() => toggleOnline.mutate(!profile.isAvailable)}
          disabled={toggleOnline.isPending}
          className={`pk-btn px-5 py-2.5 ${profile.isAvailable ? "pk-btn-outline border-red-300 text-red-600 hover:bg-red-50" : "pk-btn-primary"}`}
        >
          {profile.isAvailable ? "Go offline" : "Go online"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Status" value={profile.isAvailable ? "Online" : "Offline"} />
        <StatCard label="Available orders" value={available?.length ?? 0} />
        <StatCard label="Active delivery" value={active.length} />
        <StatCard label="Deliveries" value={profile.totalDeliveries ?? 0} />
      </div>

      {active.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 pk-panel-title">Your active delivery</h2>
          <div className="space-y-3">
            {active.map((o) => (
              <div key={o.id} className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="pk-panel-title text-base">#{o.id.slice(0, 8)} · {o.vendor?.businessName || o.vendorName}</h3>
                    <p className="mt-1 pk-muted text-sm">
                      {o.deliveryAddress?.street}, {o.deliveryAddress?.city}
                    </p>
                  </div>
                  <StatusBadge status={o.status} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => advance.mutate({ id: o.id, status: "delivering" })} className="pk-btn pk-btn-primary px-4 py-2 text-sm" disabled={o.status !== "picking"}>
                    <Check size={15} /> Start delivering
                  </button>
                  <button onClick={() => advance.mutate({ id: o.id, status: "completed" })} className="pk-btn pk-btn-dark px-4 py-2 text-sm" disabled={o.status !== "delivering"}>
                    Mark delivered
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="mb-4 pk-panel-title">Available deliveries</h2>
        {!available?.length ? (
          <p className="pk-card p-8 text-center pk-muted text-sm">
            No deliveries available right now. New ones appear here as soon as kitchens mark orders ready.
          </p>
        ) : (
          <div className="space-y-3">
            {available.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 pk-list-row">
                <div>
                  <h3 className="pk-panel-title text-base">#{o.id.slice(0, 8)} · {o.vendor?.businessName || o.vendorName}</h3>
                  <p className="pk-muted text-sm">
                    {o.items.reduce((n, i) => n + i.quantity, 0)} items · {quote(o.deliveryAddress)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="pk-panel-title text-base">{fmt(o.totalAmount)}</span>
                  <button onClick={() => accept.mutate(o.id)} disabled={accept.isPending} className="pk-btn pk-btn-primary px-4 py-2 text-sm">
                    Accept
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function fmt(v: string | undefined) {
  return `₦${Number(v ?? 0).toLocaleString()}`;
}
function quote(addr?: { street?: string; city?: string } | null) {
  if (!addr) return "See details";
  return `${addr.street || ""}, ${addr.city || ""}`.trim();
}
