import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { MenuItem } from "@/lib/api";

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  vendorId: string | null;
  vendorName: string | null;
  count: number;
  subtotal: number;
  add: (item: MenuItem, kitchenName?: string) => void;
  remove: (itemId: string) => void;
  setQuantity: (itemId: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [vendorName, setVendorName] = useState<string | null>(null);

  const vendorId = lines.length ? lines[0].item.vendorId : null;

  const add = (item: MenuItem, kitchenName?: string) => {
    if (kitchenName) setVendorName(kitchenName);
    setLines((prev) => {
      // Only allow items from one vendor at a time
      if (prev.length && prev[0].item.vendorId !== item.vendorId) {
        if (kitchenName) setVendorName(kitchenName);
        return [{ item, quantity: 1 }];
      }
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) => (l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const remove = (itemId: string) => {
    setLines((prev) => prev.filter((l) => l.item.id !== itemId));
  };

  const setQuantity = (itemId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.item.id !== itemId)
        : prev.map((l) => (l.item.id === itemId ? { ...l, quantity: qty } : l))
    );
  };

  const clear = () => {
    setLines([]);
    setVendorName(null);
  };

  const count = useMemo(() => lines.reduce((n, l) => n + l.quantity, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + Number(l.item.price) * l.quantity, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{ lines, vendorId, vendorName, count, subtotal, add, remove, setQuantity, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
