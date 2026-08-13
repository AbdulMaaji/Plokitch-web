import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, ClipboardList, Utensils, Wallet, Settings, Plus, Trash2, Share2 } from "lucide-react";
import { api } from "@/lib/api";
import { DashboardLayout } from "@/components/app/DashboardLayout";
import { useMyVendor } from "@/hooks/useMyVendor";
import { Spinner } from "@/components/app/AppUI";
import { toast } from "sonner";
import { slugify } from "@/lib/utils";

const NAV = [
  { to: "/chef", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/chef/orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { to: "/chef/menu", label: "Menu", icon: <Utensils size={18} /> },
  { to: "/chef/earnings", label: "Earnings", icon: <Wallet size={18} /> },
  { to: "/chef/settings", label: "Settings", icon: <Settings size={18} /> },
];

const CATEGORIES = ["mains", "sides", "desserts", "drinks", "starters", "specials"];

const empty = {
  name: "",
  description: "",
  price: "",
  category: "mains",
  prepTime: "",
  tag: "",
  imageUrl: "",
};

export default function ChefMenu() {
  const { vendor, hasVendor, isLoading: vLoading } = useMyVendor();
  const qc = useQueryClient();

  const [form, setForm] = useState<Record<string, string>>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: items, isLoading } = useQuery({
    queryKey: ["my-menu", vendor?.id],
    queryFn: () => api.getMenu(vendor!.id),
    enabled: !!vendor?.id,
  });

  const saveItem = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      editingId
        ? api.updateMenuItem(vendor!.id, editingId, payload)
        : api.createMenuItem(vendor!.id, {
            ...payload,
            price: String(payload.price),
            isAvailable: true,
          }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-menu"] });
      qc.invalidateQueries({ queryKey: ["my-vendor"] });
      toast.success(editingId ? "Dish updated" : "Dish added");
      setForm(empty);
      setEditingId(null);
    },
    onError: (e: Error) => toast.error(e.message || "Could not save dish"),
  });

  const toggleAvailable = useMutation({
    mutationFn: ({ id, isAvailable }: { id: string; isAvailable: boolean }) =>
      api.updateMenuItem(vendor!.id, id, { isAvailable }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-menu"] });
      toast.success("Availability updated");
    },
  });

  const deleteItem = useMutation({
    mutationFn: (id: string) => api.deleteMenuItem(vendor!.id, id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-menu"] });
      toast.success("Dish removed");
    },
    onError: (e: Error) => toast.error(e.message || "Could not remove dish"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      toast.error("Name and price are required.");
      return;
    }
    saveItem.mutate({
      name: form.name,
      description: form.description || undefined,
      price: Number(form.price),
      category: form.category,
      prepTime: form.prepTime || undefined,
      tag: form.tag || undefined,
      imageUrl: form.imageUrl || undefined,
    });
  };

  const startEdit = (item: import("@/lib/api").MenuItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description || "",
      price: item.price,
      category: item.category,
      prepTime: item.prepTime || "",
      tag: item.tag || "",
      imageUrl: item.imageUrl || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <DashboardLayout title="Menu" nav={NAV} backLink={{ to: "/discover", label: "Back to Explore" }}>
      <h1 className="pk-section-title mb-6">Menu Management</h1>

      {vLoading && <Spinner />}

      {!vLoading && !hasVendor && (
        <p className="pk-card p-8 pk-muted text-sm">
          Set up your kitchen profile first in Settings to manage your menu.
        </p>
      )}

      {hasVendor && (
        <>
          <form onSubmit={handleSubmit} className="mb-8 pk-card">
            <h2 className="mb-4 flex items-center gap-2 pk-panel-title">
              <Plus size={18} className="text-orange-500" />
              {editingId ? "Edit dish" : "Add a new dish"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="pk-label">Dish name *</label>
                <input className="pk-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="pk-label">Price (₦) *</label>
                <input type="number" min="0" className="pk-input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div>
                <label className="pk-label">Category</label>
                <select className="pk-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="pk-label">Prep time</label>
                <input className="pk-input" value={form.prepTime} onChange={(e) => setForm({ ...form, prepTime: e.target.value })} placeholder="e.g. 15 min" />
              </div>
              <div>
                <label className="pk-label">Tag</label>
                <input className="pk-input" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} placeholder="e.g. Spicy, Special" />
              </div>
              <div>
                <label className="pk-label">Image URL (optional)</label>
                <input className="pk-input" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://…" />
              </div>
              <div className="sm:col-span-2">
                <label className="pk-label">Description</label>
                <textarea rows={2} className="pk-input resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" disabled={saveItem.isPending} className="pk-btn pk-btn-primary">
                {saveItem.isPending ? "Saving…" : editingId ? "Save changes" : "Add dish"}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="pk-btn pk-btn-outline">
                  Cancel
                </button>
              )}
            </div>
          </form>

          {isLoading && <Spinner label="Loading menu…" />}

          {!isLoading && (!items || items.length === 0) && (
            <p className="pk-card p-8 text-center pk-muted text-sm">
              No dishes yet. Add your first dish above.
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {items?.map((item) => (
              <div key={item.id} className={`rounded-2xl border p-4 ${item.isAvailable ? "border-amber-200/70 bg-white/80" : "border-amber-200/40 bg-white/40 opacity-70"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="pk-panel-title text-base">{item.name}</h3>
                    <p className="pk-muted text-sm">{fmt(item.price)}</p>
                    {item.tag && <span className="mt-1 inline-block pk-chip border-amber-200 bg-amber-50 text-[#642714]">{item.tag}</span>}
                  </div>
                  <button onClick={() => startEdit(item)} className="text-sm pk-link">
                    Edit
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => toggleAvailable.mutate({ id: item.id, isAvailable: !item.isAvailable })}
                    className="pk-chip border-amber-200 bg-white text-[#150702]/70 hover:border-orange-300"
                  >
                    {item.isAvailable ? "Available" : "Unavailable"}
                  </button>
                  <button onClick={() => deleteItem.mutate(item.id)} className="text-sm text-red-500 hover:underline">
                    <Trash2 size={15} className="inline" /> Remove
                  </button>
                  <button
                    type="button"
                      onClick={async () => {
                        const url = window.location.origin + `/kitchen/${vendor?.slug || vendor?.id}/${slugify(item.name)}`;
                        const shareText = `Check out ${item.name} from ${vendor?.businessName} on Plokitch.`;
                      try {
                        if (navigator.share) {
                          await navigator.share({ title: item.name, text: shareText, url });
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
                    className="text-sm pk-link flex items-center gap-2"
                  >
                    <Share2 size={14} /> Share
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const url = window.location.origin + `/kitchen/${vendor?.slug || vendor?.id}/${slugify(item.name)}`;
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
                    className="text-sm pk-link"
                  >
                    Copy link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

function fmt(v: string) {
  return `₦${Number(v).toLocaleString()}`;
}
