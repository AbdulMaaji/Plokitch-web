import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ChevronLeft, Truck, Loader2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { useQuery } from "@tanstack/react-query";
import { DELIVERY_ZONES } from "@/components/landing/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { cn } from "@/lib/utils";

const Checkout = () => {
  const navigate = useNavigate();
  const { totalAmount, clearCart, items, isPriority } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string>(DELIVERY_ZONES[0].name);
  const [error, setError] = useState("");
  const { data: session, isPending: isSessionLoading } = useSession();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  // Fetch full user profile from our own API
  const { data: fullUser, isLoading: isUserLoading } = useQuery({
    queryKey: ["full-user"],
    queryFn: async () => {
      if (!session?.session?.token) return null;
      const res = await fetch(`${API_URL}/api/users/me`, {
        headers: { Authorization: `Bearer ${session.session.token}` },
      });
      const json = await res.json();
      return json.data;
    },
    enabled: !!session?.session?.token,
  });

  const user = fullUser || session?.user;
  const loading = isSessionLoading || isUserLoading;

  const deliveryFee = DELIVERY_ZONES.find((z) => z.name === selectedZone)?.fee ?? 0;
  const subtotal = totalAmount;
  const grandTotal = subtotal + deliveryFee;

  const fmt = (value: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    })
      .format(value)
      .replace("NGN", "₦");

  const savedAddress = user?.address
    ? typeof user.address === "string"
      ? JSON.parse(user.address)
      : user.address
    : null;

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      toast.error("Your basket is empty");
      return;
    }

    if (!session?.session?.token) {
      toast.error("Please sign in to place an order");
      navigate("/auth/login");
      return;
    }

    setError("");
    setIsProcessing(true);

    try {
      const vendorId = items[0]?.vendorId;
      if (!vendorId) throw new Error("Vendor information missing in cart.");

      // Step 1 — create the order (delivery fee is recomputed server-side).
      const orderRes = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.session.token}`,
        },
        body: JSON.stringify({
          vendorId,
          items: items.map((item) => ({
            menuItemId: item.id,
            name: item.name,
            price: item.numericPrice,
            quantity: item.quantity,
          })),
          deliveryZone: selectedZone,
          deliveryAddress:
            savedAddress || {
              street: "Address not set",
              city: "Please update profile",
              state: "Gombe",
              instructions: "No instructions",
            },
          notes: "Artisanal preparation requested.",
          isPriority,
        }),
      });

      const orderJson = await orderRes.json();
      if (!orderRes.ok || !orderJson.success) {
        setError(orderJson.error || "Failed to create order. Please try again.");
        setIsProcessing(false);
        return;
      }

      const createdOrder = orderJson.data;

      // Step 2 — initialize Paystack for this order.
      const payRes = await fetch(`${API_URL}/api/payments/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.session.token}`,
        },
        body: JSON.stringify({ orderId: createdOrder.id }),
      });

      const payJson = await payRes.json();
      if (!payRes.ok || !payJson.authorizationUrl) {
        setError(payJson.error || "Payment init failed. Please try again.");
        setIsProcessing(false);
        return;
      }

      // Step 3 — hand off to Paystack's secure checkout.
      clearCart();
      window.location.href = payJson.authorizationUrl;
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/60 backdrop-blur-[3px] overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-6xl bg-dark-surface/95 border border-gold/15 rounded-[2.5rem] p-4 sm:p-8 md:p-12 shadow-[0_0_60px_rgba(0,0,0,0.85)] text-white relative max-h-[90vh] overflow-y-auto scrollbar-thin space-y-8"
      >
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full border border-white/10 hover:border-gold/50 text-white shrink-0"
          >
            <ChevronLeft size={24} />
          </Button>
          <PageHeader title="Checkout" subtitle="Review your order" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Address */}
            <section className="space-y-4">
              <h2 className="text-xs font-black text-gold uppercase tracking-[0.2em] flex items-center gap-2">
                <MapPin size={16} />
                1. Delivery Location
              </h2>
              <Card className="bg-dark-deep/40 border-gold/10 p-6 relative overflow-hidden group rounded-2xl">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <Badge className="bg-gold/10 text-gold border-gold/20 mb-2 font-bold uppercase tracking-widest text-[8px]">
                      {savedAddress ? "Saved Address" : "No Address Found"}
                    </Badge>
                    <h3 className="text-base font-bold text-white">
                      {savedAddress
                        ? `${savedAddress.street}, ${savedAddress.city}`
                        : "Your delivery address is not set."}
                    </h3>
                    <p className="text-muted-foreground text-xs">
                      {savedAddress
                        ? `${savedAddress.state}, Nigeria`
                        : "Please update your profile to continue."}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/discover/profile")}
                    className="text-gold border-gold/20 text-[10px] font-black uppercase tracking-widest px-4 h-9 rounded-xl"
                  >
                    {savedAddress ? "CHANGE" : "SET ADDRESS"}
                  </Button>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Truck size={80} className="text-gold" />
                </div>
              </Card>
            </section>

            {/* Delivery Zone */}
            <section className="space-y-4">
              <h2 className="text-xs font-black text-gold uppercase tracking-[0.2em] flex items-center gap-2">
                <Truck size={16} />
                2. Delivery Zone
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERY_ZONES.map((zone) => {
                  const active = selectedZone === zone.name;
                  return (
                    <button
                      key={zone.name}
                      type="button"
                      onClick={() => setSelectedZone(zone.name)}
                      className={cn(
                        "card-surface text-left p-4 rounded-xl border transition-all duration-200 active:scale-95",
                        active
                          ? "border-teal text-teal ring-1 ring-teal"
                          : "border-border hover:border-teal/40 text-white"
                      )}
                    >
                      <span className="block text-sm font-semibold">{zone.name}</span>
                      <span
                        className={cn(
                          "block text-xs mt-0.5 font-bold",
                          active ? "text-teal" : "text-muted-foreground"
                        )}
                      >
                        ₦{zone.fee.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-muted-foreground">
                Fixed delivery pricing by zone — no surprises at checkout.
              </p>
            </section>

            {/* Payment */}
            <section className="space-y-4">
              <h2 className="text-xs font-black text-gold uppercase tracking-[0.2em] flex items-center gap-2">
                <Lock size={16} />
                3. Secure Payment
              </h2>
              <Card className="bg-dark-deep/40 border-gold/10 p-6 rounded-2xl flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal flex items-center justify-center shrink-0">
                  <Lock size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Pay securely with Paystack</h4>
                  <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                    You'll be redirected to Paystack to complete payment by card, bank transfer, or
                    USSD. Your card details never touch our servers.
                  </p>
                </div>
              </Card>
            </section>
          </div>

          <div className="lg:col-span-1">
            <Card className="bg-dark-deep/40 border-gold/15 overflow-hidden rounded-[2rem]">
              <CardHeader className="p-6 border-b border-white/5 bg-gold/5">
                <CardTitle className="text-sm font-black text-white uppercase tracking-widest">
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-gold font-black">x{item.quantity}</span>
                        <span className="text-white font-medium truncate max-w-[120px]">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-gold font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>

                <SectionDivider color="gold" />

                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
                      Subtotal
                    </span>
                    <span className="text-gold font-bold">{fmt(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-teal font-bold uppercase tracking-widest text-[10px]">
                      Delivery ({selectedZone})
                    </span>
                    <span className="text-teal font-bold">{fmt(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                    <span>Estimated Arrival</span>
                    <span className="text-gold">{isPriority ? "15 - 25 MINS" : "30 - 45 MINS"}</span>
                  </div>
                </div>

                <SectionDivider color="gold" />

                <div className="flex justify-between items-end">
                  <span className="text-muted-foreground font-black text-[9px] uppercase tracking-widest">
                    Grand total
                  </span>
                  <span className="text-3xl font-black text-gold font-heading leading-none">
                    {fmt(grandTotal)}
                  </span>
                </div>

                {error && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">
                    <p className="text-[12px] font-semibold text-red-300">{error}</p>
                  </div>
                )}

                <Button
                  variant="teal"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing || items.length === 0 || !savedAddress || loading}
                  className="w-full h-13 font-black rounded-xl shadow-xl shadow-teal/20 text-xs tracking-widest uppercase gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      PREPARING PAYMENT...
                    </>
                  ) : loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      LOADING...
                    </>
                  ) : !savedAddress ? (
                    "SET ADDRESS"
                  ) : (
                    "PLACE ORDER & PAY"
                  )}
                </Button>

                <p className="text-[8px] text-muted-foreground text-center flex items-center justify-center gap-1.5">
                  <Lock size={12} className="text-teal" />
                  Secured by Paystack · Your card details never touch our servers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;
