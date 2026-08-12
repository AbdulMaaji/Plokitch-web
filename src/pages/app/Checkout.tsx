import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, ApiError } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { AppLayout } from "@/components/app/AppLayout";
import { toast } from "sonner";
import { MapPin, Plus } from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lines, count, subtotal, vendorId, clear } = useCart();
  const qc = useQueryClient();
  const zone = (location.state as { zone?: string } | undefined)?.zone || "Central Areas";

  const { data: user } = useQuery({
    queryKey: ["me"],
    queryFn: () => api.me(),
    enabled: !!vendorId,
  });

  const savedAddresses = (Array.isArray(user?.address) ? user.address : user?.address ? [user.address] : []) as Array<{ street: string; city: string; state: string; instructions?: string }>;
  const [selectedAddressIdx, setSelectedAddressIdx] = useState<number>(-1);
  const [showNewForm, setShowNewForm] = useState(savedAddresses.length === 0);
  const [address, setAddress] = useState({ street: "", city: "", state: "", instructions: "" });
  const [loading, setLoading] = useState(false);

  const applyAddress = (idx: number) => {
    setSelectedAddressIdx(idx);
    setShowNewForm(false);
    setAddress(savedAddresses[idx]);
  };

  const saveAddressMutation = useMutation({
    mutationFn: (addr: Record<string, unknown>) => api.updateMe({ address: addr }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["me"] });
      toast.success("Address saved");
    },
  });

  const feeMap: Record<string, number> = {
    "Central Areas": 700,
    "Inner Suburbs": 800,
    "Outer Areas": 1000,
    "Extended Zones": 1200,
    "North-Eastern University": 2000,
  };
  const fee = feeMap[zone] ?? 1000;
  const total = subtotal + fee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (count === 0 || !vendorId) {
      toast.error("Your cart is empty.");
      return;
    }
    setLoading(true);
    try {
      const deliveryAddress = {
        street: address.street,
        city: address.city,
        state: address.state,
        instructions: address.instructions || undefined,
      };
      const order = await api.placeOrder({
        vendorId,
        items: lines.map((l) => ({
          menuItemId: l.item.id,
          name: l.item.name,
          price: Number(l.item.price),
          quantity: l.quantity,
        })),
        deliveryAddress,
        deliveryZone: zone,
      });
      if (selectedAddressIdx === -1 && address.street) {
        saveAddressMutation.mutate([...savedAddresses, deliveryAddress]);
      }
      clear();
      toast.success("Order placed!");
      navigate(`/orders/${order.id}`, { replace: true });
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not place your order.");
    } finally {
      setLoading(false);
    }
  };

  if (count === 0 && !loading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h1 className="pk-section-title text-2xl">Nothing to check out</h1>
          <Link to="/discover" className="pk-btn pk-btn-primary mt-6">Explore kitchens</Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Link to="/cart" className="pk-back-link">
        ← Back to cart
      </Link>
      <h1 className="pk-section-title mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="pk-card">
            <h2 className="pk-panel-title mb-4">Delivery address</h2>

            {savedAddresses.length > 0 && (
              <div className="mb-4 space-y-2">
                  {savedAddresses.map((a, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => applyAddress(i)}
                    className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                      selectedAddressIdx === i && !showNewForm ? "border-pk-orange bg-pk-amber/10" : "border-pk-divider hover:border-pk-orange/50"
                    }`}
                  >
                    <MapPin size={18} className="mt-0.5 text-pk-orange" />
                    <div>
                      <p className="font-medium text-pk-dark">{a.street}</p>
                      <p className="text-sm text-pk-dark/60">{a.city}, {a.state}</p>
                    </div>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => { setShowNewForm(true); setSelectedAddressIdx(-1); }}
                  className="flex items-center gap-2 text-sm font-medium text-pk-orange hover:brightness-110"
                >
                  <Plus size={16} /> Use a new address
                </button>
              </div>
            )}

            {(showNewForm || savedAddresses.length === 0) && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="pk-label">Street address</label>
                  <input required className="pk-input" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} placeholder="12 Example Street" />
                </div>
                <div>
                  <label className="pk-label">City</label>
                  <input required className="pk-input" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} placeholder="Gombe" />
                </div>
                <div>
                  <label className="pk-label">State</label>
                  <input required className="pk-input" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} placeholder="Gombe State" />
                </div>
                <div className="sm:col-span-2">
                  <label className="pk-label">Delivery instructions (optional)</label>
                  <textarea className="pk-input resize-none" rows={2} value={address.instructions} onChange={(e) => setAddress({ ...address, instructions: e.target.value })} placeholder="e.g. Call on arrival" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pk-card h-fit lg:sticky lg:top-24">
          <h2 className="pk-panel-title">Summary</h2>
          <div className="pk-muted mt-2 text-sm">Delivery zone: {zone}</div>
          <div className="mt-4 space-y-2 border-t border-pk-divider pt-4">
            <div className="pk-summary-line">
              <span>Subtotal ({count} items)</span>
              <span>{fmt(subtotal)}</span>
            </div>
            <div className="pk-summary-line">
              <span>Delivery fee</span>
              <span>{fmt(fee)}</span>
            </div>
            <div className="pk-summary-total">
              <span>Total</span>
              <span>{fmt(total)}</span>
            </div>
          </div>
          <button type="submit" disabled={loading || saveAddressMutation.isPending} className="pk-btn pk-btn-primary mt-5 w-full">
            {loading ? "Placing order…" : `Place order · ${fmt(total)}`}
          </button>
          <p className="pk-muted mt-3 text-center text-xs">
            You'll be notified as your order progresses.
          </p>
        </div>
      </form>
    </AppLayout>
  );
}

function fmt(v: number) {
  return `₦${v.toLocaleString()}`;
}
