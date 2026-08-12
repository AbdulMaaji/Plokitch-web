import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { AppLayout } from "@/components/app/AppLayout";
import { EmptyState, PriceTag } from "@/components/app/AppUI";

const ZONES = [
  { name: "Central Areas", fee: 700 },
  { name: "Inner Suburbs", fee: 800 },
  { name: "Outer Areas", fee: 1000 },
  { name: "Extended Zones", fee: 1200 },
  { name: "North-Eastern University", fee: 2000 },
];

export default function Cart() {
  const { lines, count, subtotal, setQuantity, remove, clear, vendorName } = useCart();
  const navigate = useNavigate();
  const [zone, setZone] = useState(ZONES[0].name);

  const fee = ZONES.find((z) => z.name === zone)?.fee ?? 0;
  const total = subtotal + fee;

  if (count === 0) {
    return (
      <AppLayout>
        <EmptyState
          title="Your cart is empty"
          description="Explore local kitchens and add something delicious."
          action={
            <Link to="/discover" className="pk-btn pk-btn-primary">
              Explore kitchens
            </Link>
          }
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <h1 className="pk-section-title mb-6">Your Cart</h1>
      {vendorName && <p className="pk-muted -mt-4 mb-6 text-sm">Ordering from {vendorName}</p>}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {lines.map(({ item, quantity }) => (
            <div key={item.id} className="pk-list-row">
              <div className="min-w-0 flex-1">
                <h3 className="pk-panel-title text-lg">{item.name}</h3>
                <p className="pk-muted text-sm">{format(item.price)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setQuantity(item.id, quantity - 1)} className="pk-qty-btn">
                  −
                </button>
                <span className="w-8 text-center font-semibold pk-body">{quantity}</span>
                <button type="button" onClick={() => setQuantity(item.id, quantity + 1)} className="pk-qty-btn">
                  +
                </button>
              </div>
              <PriceTag value={Number(item.price) * quantity} className="w-16 text-right" />
              <button
                type="button"
                onClick={() => remove(item.id)}
                className="text-sm text-red-600 hover:underline"
                aria-label={`Remove ${item.name}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="pk-card h-fit lg:sticky lg:top-24">
          <h2 className="pk-panel-title">Order summary</h2>

          <div className="mt-4">
            <label className="pk-label">Delivery zone</label>
            <select value={zone} onChange={(e) => setZone(e.target.value)} className="pk-input">
              {ZONES.map((z) => (
                <option key={z.name} value={z.name}>
                  {z.name} — {format(z.fee)}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 space-y-2 border-t border-pk-divider pt-4">
            <div className="pk-summary-line">
              <span>Subtotal ({count} items)</span>
              <span>{format(subtotal)}</span>
            </div>
            <div className="pk-summary-line">
              <span>Delivery fee</span>
              <span>{format(fee)}</span>
            </div>
            <div className="pk-summary-total">
              <span>Total</span>
              <span>{format(total)}</span>
            </div>
          </div>

          <button type="button" onClick={() => navigate("/checkout", { state: { zone } })} className="pk-btn pk-btn-primary mt-5 w-full">
            Proceed to checkout
          </button>
          <button type="button" onClick={clear} className="mt-3 w-full text-center text-sm text-red-600 hover:underline">
            Clear cart
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

function format(v: number | string) {
  return `₦${Number(v).toLocaleString()}`;
}
