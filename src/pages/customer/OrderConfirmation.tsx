import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSession } from "@/lib/auth-client";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  Truck,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

type PayState = "loading" | "paid" | "pending" | "unpaid" | "error";

const fmt = (value: number | string) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  })
    .format(Number(value) || 0)
    .replace("NGN", "₦");

const OrderConfirmation = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { data: session, isPending: isSessionLoading } = useSession();

  const [order, setOrder] = useState<any>(null);
  const [state, setState] = useState<PayState>("loading");
  const [errorMsg, setErrorMsg] = useState("");
  const [retrying, setRetrying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const token = session?.session?.token;

  useEffect(() => {
    if (isSessionLoading) return;

    let active = true;

    const poll = async () => {
      try {
        const res = await fetch(`${API_URL}/api/orders/${orderId}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const json = await res.json();
        if (!active) return;

        if (!res.ok || !json.success) {
          setState("error");
          setErrorMsg(json.error || "We couldn't load this order.");
          return;
        }

        setOrder(json.data);
        const ps = json.data.paymentStatus as string;
        const next: PayState = ps === "paid" ? "paid" : ps === "pending" ? "pending" : "unpaid";
        setState(next);

        // Keep polling until the payment is confirmed.
        if (next !== "paid") {
          timerRef.current = setTimeout(poll, 3000);
        }
      } catch {
        if (!active) return;
        setState("error");
        setErrorMsg("Network error while checking payment.");
        timerRef.current = setTimeout(poll, 3000);
      }
    };

    if (orderId) poll();

    return () => {
      active = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [orderId, token, isSessionLoading]);

  const handleRetry = async () => {
    if (!token) {
      navigate("/auth/login");
      return;
    }
    setRetrying(true);
    try {
      const res = await fetch(`${API_URL}/api/payments/initialize`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderId }),
      });
      const json = await res.json();
      if (res.ok && json.authorizationUrl) {
        window.location.href = json.authorizationUrl;
        return;
      }
      setErrorMsg(json.error || "Could not restart payment.");
    } catch {
      setErrorMsg("Could not restart payment.");
    } finally {
      setRetrying(false);
    }
  };

  const banner = () => {
    switch (state) {
      case "paid":
        return {
          icon: <CheckCircle2 size={28} className="text-emerald-400" />,
          classes: "border-emerald-500/30 bg-emerald-500/10",
          title: "Payment confirmed!",
          text: "Your order is being prepared.",
        };
      case "pending":
        return {
          icon: <Loader2 size={28} className="text-amber-400 animate-spin" />,
          classes: "border-amber-500/30 bg-amber-500/10",
          title: "Payment processing…",
          text: "This page will update shortly.",
        };
      case "unpaid":
        return {
          icon: <XCircle size={28} className="text-red-400" />,
          classes: "border-red-500/30 bg-red-500/10",
          title: "Payment was not completed.",
          text: "Please try again to confirm your order.",
        };
      case "error":
        return {
          icon: <XCircle size={28} className="text-red-400" />,
          classes: "border-red-500/30 bg-red-500/10",
          title: "Something went wrong.",
          text: errorMsg,
        };
      default:
        return {
          icon: <Loader2 size={28} className="text-gold animate-spin" />,
          classes: "border-gold/20 bg-gold/5",
          title: "Checking payment status…",
          text: "Hang tight for a moment.",
        };
    }
  };

  const b = banner();

  return (
    <div className="min-h-screen bg-background text-white flex items-start justify-center p-4 md:p-10">
      <div className="w-full max-w-2xl space-y-6">
        <button
          onClick={() => navigate("/customer/discover")}
          className="flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-gold transition-colors"
        >
          <ArrowLeft size={16} /> Back to Discover
        </button>

        {/* Status banner */}
        <div className={`rounded-3xl border p-6 flex items-center gap-4 ${b.classes}`}>
          <div className="shrink-0">{b.icon}</div>
          <div>
            <h1 className="text-xl font-heading font-black text-white">{b.title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{b.text}</p>
          </div>
        </div>

        {/* Retry on failure */}
        {state === "unpaid" && (
          <button
            onClick={handleRetry}
            disabled={retrying}
            className="w-full h-12 bg-gold hover:bg-gold-light text-background font-black rounded-xl text-xs tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {retrying ? <Loader2 size={16} className="animate-spin" /> : null}
            {retrying ? "Restarting…" : "Try Payment Again"}
          </button>
        )}

        {/* Order summary */}
        {order && (
          <div className="rounded-3xl border border-gold/15 bg-dark-surface/60 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5 bg-gold/5 flex items-center justify-between">
              <span className="text-sm font-black text-white uppercase tracking-widest">
                Order #{String(order.id).slice(0, 8)}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                {order.status}
              </span>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-3">
                {(order.items || []).map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gold font-black">x{item.quantity}</span>
                      <span className="text-white/90 font-medium">{item.name}</span>
                    </div>
                    <span className="text-white/70 font-bold">{fmt(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                {order.deliveryAddress && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Truck size={14} className="text-gold" />
                    {order.deliveryAddress.street}, {order.deliveryAddress.city}
                  </div>
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">
                    Delivery Fee
                  </span>
                  <span className="text-white/80 font-bold">{fmt(order.deliveryFee || 0)}</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-3 border-t border-white/5">
                <span className="text-muted-foreground font-black text-[9px] uppercase tracking-widest">
                  Total Paid
                </span>
                <span className="text-2xl font-black text-gold font-heading leading-none">
                  {fmt(order.totalAmount)}
                </span>
              </div>
            </div>
          </div>
        )}

        {state === "paid" && (
          <button
            onClick={() => navigate(`/customer/discover/orders/${orderId}`)}
            className="w-full h-12 border border-gold/30 text-gold hover:bg-gold/10 font-black rounded-xl text-xs tracking-widest uppercase transition-colors"
          >
            Track Your Order
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderConfirmation;
