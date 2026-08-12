import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Package, Users, Settings, Plus } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { toast } from "sonner";

const NAV = [
  { to: "/fleet", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/fleet/deliveries", label: "Deliveries", icon: <Package size={18} /> },
  { to: "/fleet/riders", label: "Riders", icon: <Users size={18} /> },
  { to: "/fleet/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function FleetRiders() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["fleet-riders"], queryFn: () => api.getFleetRiders() });
  const [invite, setInvite] = useState({ email: "", name: "" });
  const [showInvite, setShowInvite] = useState(false);

  const doInvite = useMutation({
    mutationFn: () => api.inviteFleetRider(invite.email.trim(), invite.name.trim()),
    onSuccess: (res: { inviteLink: string; reused?: boolean }) => {
      qc.invalidateQueries({ queryKey: ["fleet-riders"] });
      setShowInvite(false);
      setInvite({ email: "", name: "" });
      toast.success(res.reused ? "Invite re-sent" : "Invite sent");
    },
    onError: (e: Error) => toast.error(e.message || "Could not send invite"),
  });

  return (
    <DashboardLayout title="Riders" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="pk-section-title">Fleet Riders</h1>
        <button onClick={() => setShowInvite(!showInvite)} className="pk-btn pk-btn-primary px-4 py-2 text-sm">
          <Plus size={16} /> Invite rider
        </button>
      </div>

      {showInvite && (
        <div className="mb-6 pk-card">
          <h2 className="mb-4 pk-panel-title">Invite a new rider</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="pk-label">Name</label>
              <input className="pk-input" value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} placeholder="Rider name" />
            </div>
            <div>
              <label className="pk-label">Email *</label>
              <input className="pk-input" type="email" value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="rider@example.com" />
            </div>
          </div>
          <button onClick={() => doInvite.mutate()} disabled={doInvite.isPending || !invite.email} className="pk-btn pk-btn-dark mt-4">
            {doInvite.isPending ? "Sending…" : "Send invite"}
          </button>
        </div>
      )}

      {isLoading && <p className="animate-pulse pk-muted">Loading riders…</p>}

      {!isLoading && (!data?.riders?.length) && (
        <p className="pk-card p-8 text-center pk-muted text-sm">
          No riders in your fleet yet. Invite your first rider above.
        </p>
      )}

      {!isLoading && data?.riders && data.riders.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.riders.map((r) => (
            <div key={r.userId} className="pk-list-row">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#150702] text-sm font-bold text-[#fff6d9]">
                    {(r.name || "R").slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <p className="pk-panel-title text-base">{r.name || "Rider"}</p>
                    <p className="pk-muted text-sm">{r.email}</p>
                  </div>
                </div>
                <span className={`h-2.5 w-2.5 rounded-full ${r.isOnline ? "bg-emerald-500" : "bg-gray-300"}`} title={r.isOnline ? "Online" : "Offline"} />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-[#150702]/55">
                <span>{r.vehicleType || "—"}</span>
                <span>·</span>
                <span>{r.totalDeliveries ?? 0} deliveries</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
