import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, ClipboardList, Utensils, Wallet, Settings } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { useMyVendor } from "@/hooks/useMyVendor";
import { Spinner } from "@/components/app/AppUI";
import { toast } from "sonner";

const NAV = [
  { to: "/chef", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/chef/orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { to: "/chef/menu", label: "Menu", icon: <Utensils size={18} /> },
  { to: "/chef/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/chef/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function ChefSettings() {
  const { vendor, isLoading, hasVendor } = useMyVendor();
  const qc = useQueryClient();

  const [form, setForm] = useState<Record<string, unknown>>({});

  useEffect(() => {
    if (vendor) {
      setForm({
        businessName: vendor.businessName || "",
        description: vendor.description || "",
        cuisineType: vendor.cuisineType || "",
        specialty: vendor.specialty || "",
        deliveryTime: vendor.deliveryTime || "30-45 min",
        minOrder: vendor.minOrder || "0",
        imageUrl: vendor.imageUrl || "",
        autoDispatch: vendor.autoDispatch || false,
        isActive: vendor.isActive || false,
      });
    }
  }, [vendor]);

  const save = useMutation({
    mutationFn: (patch: Record<string, unknown>) => api.updateVendor(vendor!.id, patch),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-vendor"] });
      toast.success("Kitchen updated");
    },
    onError: (e: Error) => toast.error(e.message || "Could not update kitchen"),
  });

  if (isLoading) {
    return (
      <DashboardLayout title="Settings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
        <Spinner />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Settings" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Kitchen Settings</h1>

      {!hasVendor ? (
        <div className="max-w-lg">
          <p className="mb-4 pk-muted text-sm">Create your kitchen profile to start selling.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save.mutate({
                ...form,
                isActive: true,
              });
            }}
            className="space-y-4 pk-card"
          >
            <SettingInput label="Kitchen name *" value={form.businessName} onChange={(v) => setForm({ ...form, businessName: v })} required />
            <SettingInput label="Cuisine type" value={form.cuisineType} onChange={(v) => setForm({ ...form, cuisineType: v })} placeholder="e.g. Home-cooked, Grill" />
            <SettingInput label="Delivery time" value={form.deliveryTime} onChange={(v) => setForm({ ...form, deliveryTime: v })} />
            <button type="submit" disabled={save.isPending} className="pk-btn pk-btn-primary">
              {save.isPending ? "Saving…" : "Create kitchen"}
            </button>
          </form>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save.mutate({
                businessName: form.businessName,
                description: form.description,
                cuisineType: form.cuisineType,
                specialty: form.specialty,
                deliveryTime: form.deliveryTime,
                minOrder: String(form.minOrder),
                imageUrl: form.imageUrl,
              });
            }}
            className="pk-card"
          >
            <h2 className="mb-4 pk-panel-title">Profile</h2>
            <div className="space-y-4">
              <SettingInput label="Kitchen name" value={form.businessName} onChange={(v) => setForm({ ...form, businessName: v })} required />
              <SettingInput label="Cuisine type" value={form.cuisineType} onChange={(v) => setForm({ ...form, cuisineType: v })} />
              <SettingInput label="Specialty" value={form.specialty} onChange={(v) => setForm({ ...form, specialty: v })} />
              <SettingInput label="Delivery time" value={form.deliveryTime} onChange={(v) => setForm({ ...form, deliveryTime: v })} />
              <SettingInput label="Minimum order (₦)" value={String(form.minOrder)} onChange={(v) => setForm({ ...form, minOrder: v })} type="number" />
              <SettingInput label="Image URL" value={form.imageUrl} onChange={(v) => setForm({ ...form, imageUrl: v })} placeholder="https://…" />
              <div>
                <label className="pk-label">Description</label>
                <textarea rows={3} className="pk-input resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <button type="submit" disabled={save.isPending} className="pk-btn pk-btn-primary">
                {save.isPending ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="pk-card">
              <h2 className="mb-4 pk-panel-title">Availability</h2>
              <label className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#150702]/80">Kitchen is live & ordering</span>
                <button
                  type="button"
                  onClick={() => {
                    save.mutate({ isActive: !form.isActive });
                    setForm({ ...form, isActive: !form.isActive });
                  }}
                  className={`relative h-6 w-11 rounded-full transition ${form.isActive ? "bg-orange-500" : "bg-amber-300"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${form.isActive ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </label>
              <label className="mt-4 flex items-center justify-between">
                <span className="text-sm font-medium text-[#150702]/80">Auto-dispatch to riders</span>
                <button
                  type="button"
                  onClick={() => {
                    save.mutate({ autoDispatch: !form.autoDispatch });
                    setForm({ ...form, autoDispatch: !form.autoDispatch });
                  }}
                  className={`relative h-6 w-11 rounded-full transition ${form.autoDispatch ? "bg-orange-500" : "bg-amber-300"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${form.autoDispatch ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </label>
            </div>

            <div className="pk-card">
              <h2 className="mb-2 pk-panel-title">Your link</h2>
              <p className="pk-muted text-sm">
                Customers can find you at{" "}
                <span className="font-medium text-orange-600">/kitchen/{vendor?.slug}</span>
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const url = window.location.origin + `/kitchen/${vendor?.slug}`;
                    const shareText = `Meet my kitchen on Plokitch: ${vendor?.businessName || vendor?.slug}`;
                    try {
                      if (navigator.share) {
                        await navigator.share({ title: vendor?.businessName || "My kitchen", text: shareText, url });
                        toast.success("Shared");
                        return;
                      }
                      if (navigator.clipboard) {
                        await navigator.clipboard.writeText(`${shareText} ${url}`);
                        toast.success("Link copied to clipboard");
                        return;
                      }
                      const ta = document.createElement("textarea");
                      ta.value = `${shareText} ${url}`;
                      ta.style.position = "fixed";
                      ta.style.opacity = "0";
                      document.body.appendChild(ta);
                      ta.select();
                      document.execCommand("copy");
                      document.body.removeChild(ta);
                      toast.success("Link copied to clipboard");
                    } catch (e) {
                      toast.error("Could not share link");
                    }
                  }}
                  className="pk-btn pk-btn-outline px-3 py-2 text-sm"
                >
                  Share link
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const url = window.location.origin + `/kitchen/${vendor?.slug}`;
                    try {
                      await navigator.clipboard.writeText(url);
                      toast.success("Link copied to clipboard");
                    } catch (e) {
                      const ta = document.createElement("textarea");
                      ta.value = url;
                      ta.style.position = "fixed";
                      ta.style.opacity = "0";
                      document.body.appendChild(ta);
                      ta.select();
                      document.execCommand("copy");
                      document.body.removeChild(ta);
                      toast.success("Link copied to clipboard");
                    }
                  }}
                  className="pk-btn px-3 py-2 text-sm"
                >
                  Copy link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

function SettingInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value?: string | null;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="pk-label">{label}</label>
      <input className="pk-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} type={type} required={required} />
    </div>
  );
}
