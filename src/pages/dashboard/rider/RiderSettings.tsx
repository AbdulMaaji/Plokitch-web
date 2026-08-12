import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MapPin, Wallet, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { Spinner } from "@/components/app/AppUI";
import { toast } from "sonner";

const NAV = [
  { to: "/rider", label: "Deliveries", icon: <MapPin size={18} /> },
  { to: "/rider/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/rider/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function RiderSettings() {
  const qc = useQueryClient();
  const { data: profile, isLoading } = useQuery({ queryKey: ["rider-profile"], queryFn: () => api.getMyRiderProfile() });
  const [form, setForm] = useState({ vehicleType: "Bicycle", plateNumber: "" });

  useEffect(() => {
    if (profile) setForm({ vehicleType: profile.vehicleType || "Bicycle", plateNumber: profile.plateNumber || "" });
  }, [profile]);

  const save = useMutation({
    mutationFn: () => api.updateRider({ vehicleType: form.vehicleType, plateNumber: form.plateNumber }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rider-profile"] });
      toast.success("Rider profile updated");
    },
    onError: (e: Error) => toast.error(e.message || "Could not update profile"),
  });

  if (isLoading) {
    return (
      <DashboardLayout title="Settings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
        <Spinner />
      </DashboardLayout>
    );
  }

  const isOnline = profile?.isOnline;

  return (
    <DashboardLayout title="Settings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Rider Settings</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="pk-card">
          <h2 className="mb-4 pk-panel-title">Rider profile</h2>
          <div className="space-y-4">
            <div>
              <label className="pk-label">Vehicle type</label>
              <select className="pk-input" value={form.vehicleType} onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}>
                {["Bicycle", "Scooter", "Motorcycle", "Car"].map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="pk-label">Plate number</label>
              <input className="pk-input" value={form.plateNumber} onChange={(e) => setForm({ ...form, plateNumber: e.target.value })} placeholder="e.g. ABC-123" />
            </div>
            <button onClick={() => save.mutate()} disabled={save.isPending} className="pk-btn pk-btn-primary">
              {save.isPending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>

        <div className="pk-card">
          <h2 className="mb-4 pk-panel-title">Account status</h2>
          <div className="space-y-3 text-sm">
            <Row label="Status" value={profile?.isOnline ? "Online" : "Offline"} />
            <Row label="Verification" value={profile?.isVerified ? "Verified" : "Pending"} />
            <Row label="Total deliveries" value={String(profile?.totalDeliveries ?? 0)} />
            <Row label="Rating" value={Number(profile?.rating || 0) > 0 ? Number(profile.rating).toFixed(1) : "—"} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-amber-100 pb-2 last:border-0">
      <span className="text-[#150702]/60">{label}</span>
      <span className="font-semibold capitalize text-[#150702]">{value}</span>
    </div>
  );
}
