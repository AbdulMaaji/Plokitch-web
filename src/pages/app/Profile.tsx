import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, roleLabel } from "@/lib/api";
import { signOut } from "@/lib/auth";
import { AppLayout } from "@/components/app/AppLayout";
import { Spinner, EmptyState } from "@/components/app/AppUI";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Plus, Trash2, MapPin, Bell, User, Shield, Package, Heart, LogOut, Pencil, X } from "lucide-react";

type Tab = "profile" | "addresses" | "notifications" | "orders" | "favorites";

export default function Profile() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data: user, isLoading } = useQuery({
    queryKey: ["me"],
    queryFn: () => api.me(),
  });

  const [tab, setTab] = useState<Tab>("profile");
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("tab") as Tab | null;
    if (q) setTab(q);
  }, [location.search]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  useEffect(() => {
    if (user) setForm({ name: user.name || "", phone: user.phone || "", email: user.email || "" });
  }, [user]);

  const [addresses, setAddresses] = useState<Array<{ street: string; city: string; state: string; instructions?: string }>>([]);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddressIndex, setEditingAddressIndex] = useState<number | null>(null);
  const [addressDraft, setAddressDraft] = useState<{ street: string; city: string; state: string; instructions?: string }>({
    street: "",
    city: "",
    state: "",
    instructions: "",
  });

  useEffect(() => {
    if (user?.address) {
      setAddresses(Array.isArray(user.address) ? user.address : [user.address]);
    }
  }, [user]);

  const openAddressModal = (index?: number) => {
    if (typeof index === "number") {
      const current = addresses[index];
      setAddressDraft({ ...current });
      setEditingAddressIndex(index);
    } else {
      setAddressDraft({ street: "", city: "", state: "", instructions: "" });
      setEditingAddressIndex(null);
    }
    setAddressModalOpen(true);
  };

  const submitAddress = () => {
    const cleaned = {
      street: addressDraft.street.trim(),
      city: addressDraft.city.trim(),
      state: addressDraft.state.trim(),
      instructions: addressDraft.instructions?.trim() || "",
    };

    if (!cleaned.street || !cleaned.city || !cleaned.state) {
      toast.error("Please complete the street, city, and state.");
      return;
    }

    const next =
      editingAddressIndex === null
        ? [...addresses, cleaned]
        : addresses.map((address, index) => (index === editingAddressIndex ? cleaned : address));

    setAddresses(next);
    setAddressModalOpen(false);
    setEditingAddressIndex(null);
    setAddressDraft({ street: "", city: "", state: "", instructions: "" });
    save.mutate({ address: next.length === 1 ? next[0] : next });
  };

  const save = useMutation({
    mutationFn: (patch: Record<string, unknown>) => api.updateMe(patch),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["me"] });
      toast.success("Profile updated");
    },
    onError: (e: Error) => toast.error(e.message || "Could not update profile"),
  });

  const toggle = (key: string, current?: boolean) =>
    save.mutate({ [key]: !current });

  if (isLoading) {
    return (
      <AppLayout>
        <Spinner />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <h1 className="pk-section-title mb-6">My Account</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="pk-card space-y-1">
            {([
              { id: "profile", label: "Profile", icon: User },
              { id: "addresses", label: "Addresses", icon: MapPin },
              { id: "orders", label: "My Orders", icon: Package },
              { id: "favorites", label: "Favorites", icon: Heart },
              { id: "notifications", label: "Notifications", icon: Bell },
            ] as { id: Tab; label: string; icon: React.ElementType }[]).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  tab === t.id ? "bg-pk-dark text-pk-cream" : "text-pk-dark hover:bg-pk-amber/20"
                )}
              >
                <t.icon size={18} />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {tab === "profile" && (
            <div className="pk-card">
              <h2 className="pk-panel-title mb-4">Account details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="pk-label">Full name</label>
                  <input className="pk-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="pk-label">Phone</label>
                  <input className="pk-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="pk-label">Email</label>
                  <input className="pk-input bg-pk-amber/20" value={form.email} disabled />
                </div>
              </div>
              <button
                type="button"
                className="pk-btn pk-btn-primary mt-5"
                onClick={() => save.mutate({ name: form.name, phone: form.phone })}
                disabled={save.isPending}
              >
                {save.isPending ? "Saving…" : "Save changes"}
              </button>

              <div className="mt-5 border-t border-pk-divider pt-4">
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    toast.success("Signed out.");
                    navigate("/");
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={16} />
                  Log out
                </button>
              </div>
            </div>
          )}

          {tab === "addresses" && (
            <div className="pk-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="pk-panel-title">Saved addresses</h2>
                <button type="button" onClick={() => openAddressModal()} className="pk-btn pk-btn-primary px-3 py-2 text-sm">
                  <Plus size={16} /> Add
                </button>
              </div>
              {addresses.length === 0 ? (
                <EmptyState title="No saved addresses" description="Add an address to speed up checkout." />
              ) : (
                <div className="space-y-3">
                  {addresses.map((a, i) => (
                    <div key={i} className="flex items-start justify-between rounded-xl border border-pk-divider p-4">
                      <div className="flex items-start gap-3">
                        <MapPin size={18} className="mt-0.5 text-pk-orange" />
                        <div>
                          <p className="font-medium text-pk-dark">{a.street}</p>
                          <p className="text-sm text-pk-dark/60">{a.city}, {a.state}</p>
                          {a.instructions && <p className="mt-1 text-xs text-pk-dark/60">{a.instructions}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openAddressModal(i)} className="text-pk-dark/70 hover:text-pk-dark" aria-label="Edit address">
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => {
                            const next = addresses.filter((_, idx) => idx !== i);
                            setAddresses(next);
                            save.mutate({ address: next.length === 1 ? next[0] : next });
                          }}
                          className="text-red-500 hover:text-red-700"
                          aria-label="Delete address"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "orders" && (
            <div className="pk-card">
              <h2 className="pk-panel-title mb-4">Recent orders</h2>
              <OrdersList />
            </div>
          )}

          {tab === "favorites" && (
            <div className="pk-card">
              <h2 className="pk-panel-title mb-4">Favorite kitchens</h2>
              <FavoritesList />
            </div>
          )}

          {tab === "notifications" && (
            <div className="pk-card">
              <h2 className="pk-panel-title mb-4">Notification preferences</h2>
              <div className="space-y-4">
                <ToggleRow label="Push notifications" checked={user?.pushNotificationsEnabled} onChange={() => toggle("pushNotificationsEnabled", user?.pushNotificationsEnabled)} />
                <ToggleRow label="Marketing emails" checked={user?.marketingEmailsEnabled} onChange={() => toggle("marketingEmailsEnabled", user?.marketingEmailsEnabled)} />
                <ToggleRow label="Login alerts" checked={user?.loginNotificationsEnabled} onChange={() => toggle("loginNotificationsEnabled", user?.loginNotificationsEnabled)} />
              </div>
            </div>
          )}
        </div>
      </div>

      {addressModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-pk-dark/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-pk-divider bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold text-pk-dark">{editingAddressIndex === null ? "Add address" : "Update address"}</h3>
              <button type="button" onClick={() => setAddressModalOpen(false)} className="rounded-full p-1 text-pk-dark/60 hover:bg-pk-amber/20 hover:text-pk-dark">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="pk-label">Street address</label>
                <input
                  className="pk-input"
                  value={addressDraft.street}
                  onChange={(e) => setAddressDraft((current) => ({ ...current, street: e.target.value }))}
                  placeholder="12 Market Road"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="pk-label">City</label>
                  <input
                    className="pk-input"
                    value={addressDraft.city}
                    onChange={(e) => setAddressDraft((current) => ({ ...current, city: e.target.value }))}
                    placeholder="Abuja"
                  />
                </div>

                <div>
                  <label className="pk-label">State</label>
                  <input
                    className="pk-input"
                    value={addressDraft.state}
                    onChange={(e) => setAddressDraft((current) => ({ ...current, state: e.target.value }))}
                    placeholder="FCT"
                  />
                </div>
              </div>

              <div>
                <label className="pk-label">Delivery note (optional)</label>
                <textarea
                  className="pk-input min-h-[90px] resize-none"
                  value={addressDraft.instructions || ""}
                  onChange={(e) => setAddressDraft((current) => ({ ...current, instructions: e.target.value }))}
                  placeholder="Building name, landmark, or note for the rider"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setAddressModalOpen(false)} className="pk-btn-outline px-4 py-2 text-sm">
                Cancel
              </button>
              <button type="button" onClick={submitAddress} className="pk-btn pk-btn-primary px-4 py-2 text-sm">
                {editingAddressIndex === null ? "Save address" : "Update address"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked?: boolean; onChange: () => void }) {
  return (
    <button className="flex w-full items-center justify-between py-2" onClick={onChange} type="button">
      <span className="pk-muted text-sm">{label}</span>
      <span className={cn("relative h-6 w-11 rounded-full transition", checked ? "bg-pk-orange" : "bg-pk-amber")}>
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition", checked ? "left-[22px]" : "left-0.5")} />
      </span>
    </button>
  );
}

function OrdersList() {
  const { data, isLoading } = useQuery({
    queryKey: ["my-orders"],
    queryFn: () => api.listOrders({ limit: 20 }),
  });
  if (isLoading) return <Spinner label="Loading orders…" />;
  if (!data || data.length === 0) return <EmptyState title="No orders yet" description="Your orders will appear here." />;
  return (
    <div className="space-y-3">
      {data.map((o) => (
        <Link
          key={o.id}
          to={`/orders/${o.id}`}
          className="pk-list-row pk-list-row-interactive no-underline flex-col items-start gap-2 sm:flex-row sm:items-center"
        >
          <div className="min-w-0 flex-1">
            <p className="pk-panel-title text-base sm:text-lg break-words">{o.vendor?.businessName || o.vendorName || "Kitchen"}</p>
            <p className="pk-muted text-xs sm:text-sm break-words">
              ₦{Number(o.totalAmount).toLocaleString()} · {new Date(o.createdAt || "").toLocaleDateString()}
            </p>
          </div>
          <span className="pk-muted text-lg leading-none">→</span>
        </Link>
      ))}
    </div>
  );
}

function FavoritesList() {
  const { data, isLoading } = useQuery({
    queryKey: ["favorites"],
    queryFn: () => api.favorites(),
  });
  if (isLoading) return <Spinner label="Loading favorites…" />;
  if (!data || data.length === 0) return <EmptyState title="No favorites yet" description="Save kitchens you love." />;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {data.map((v) => (
        <div key={v.id} className="pk-card min-w-0">
          <p className="pk-panel-title break-words">{v.businessName}</p>
          <p className="pk-muted text-sm break-words">{v.cuisineType || "Local kitchen"}</p>
        </div>
      ))}
    </div>
  );
}
