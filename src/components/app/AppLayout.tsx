import { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { signOut, useSession } from "@/lib/auth";
import { useCart } from "@/context/CartContext";
import { AppLogo } from "./AppLogo";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useAppBody } from "@/hooks/useAppBody";
import { ROUTES, normalizeUserRole } from "@/lib/routes";
import { useNotifications } from "@/hooks/useNotifications";
import { Bell, X, Check, CheckCheck, Compass, ShoppingBag, Heart, PackageCheck } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const NAV = [
  { to: "/discover", label: "Explore", icon: Compass },
  { to: "/orders", label: "Orders", icon: PackageCheck },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
];

export function AppLayout({ children }: { children: ReactNode }) {
  useAppBody();
  const { data: session } = useSession();
  const navigate = useNavigate();
  const { count, clear } = useCart();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role;

  useEffect(() => {
    if (!notifOpen) return;
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [notifOpen]);

  const normalizedRole = normalizeUserRole(role);
  const workspaceHref =
    normalizedRole === "chef" ? "/chef" : normalizedRole === "rider" ? "/rider" : normalizedRole === "company_rider" ? "/fleet" : null;

  return (
    <div className="pk-app">
      <header className="pk-app-nav">
        <div className="pk-app-nav-inner">
          <AppLogo to="/discover" />

          <ul className="pk-app-nav-pill">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  className={({ isActive }) => cn("pk-app-nav-link", isActive && "pk-app-nav-link-active")}
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-pk-cream/30 text-pk-cream transition hover:bg-white/10"
              aria-label="Cart"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6h15l-1.5 8.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.5L5.4 4.5a1 1 0 0 0-1-.8H3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pk-orange px-1 text-[10px] font-bold text-pk-dark">
                  {count}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                {workspaceHref && (
                  <Link to={workspaceHref} className="pk-btn pk-btn-primary hidden px-4 py-2 text-sm sm:inline-flex">
                    My {normalizedRole === "chef" ? "Kitchen" : normalizedRole === "rider" ? "Rider" : "Fleet"}
                  </Link>
                )}
                <div className="relative" ref={notifRef}>
                  <button
                    onClick={() => setNotifOpen((o) => !o)}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-pk-cream/30 text-pk-cream transition hover:bg-white/10"
                    aria-label="Notifications"
                  >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pk-orange px-1 text-[10px] font-bold text-pk-dark">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {notifOpen && (
                    <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-pk-divider bg-white shadow-xl z-50 overflow-hidden">
                      <div className="flex items-center justify-between border-b border-pk-divider px-4 py-3">
                        <span className="font-heading text-sm uppercase text-pk-dark">Notifications</span>
                        {unreadCount > 0 && (
                          <button onClick={markAllAsRead} className="text-xs font-semibold text-pk-orange hover:brightness-110">
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="px-4 py-8 text-center text-sm text-pk-dark/50">
                            No notifications yet.
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <button
                              key={n.id}
                              onClick={() => {
                                markAsRead(n.id);
                                if (n.orderId) navigate(`/orders/${n.orderId}`);
                              }}
                              className={`flex w-full flex-col gap-1 px-4 py-3 text-left transition hover:bg-pk-amber/10 ${
                                !n.isRead ? "border-l-2 border-pk-orange bg-pk-amber/5" : "border-l-2 border-transparent"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-sm font-semibold ${!n.isRead ? "text-pk-dark" : "text-pk-dark/70"}`}>
                                  {n.title}
                                </span>
                                <span className="text-[10px] text-pk-dark/40 whitespace-nowrap">
                                  {new Date(n.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                                </span>
                              </div>
                              {n.message && <p className="text-xs text-pk-dark/60 line-clamp-2">{n.message}</p>}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 rounded-full border border-pk-cream/20 bg-white/5 px-2 py-1.5">
                  <Link
                    to="/profile"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-pk-orange text-sm font-bold text-pk-dark"
                    title={user.name || user.email}
                  >
                    {(user.name || user.email || "U").slice(0, 1).toUpperCase()}
                  </Link>
                  <div className="hidden items-center gap-2 sm:flex">
                    <div className="text-left leading-tight">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-pk-cream/50">Account</p>
                      <p className="text-sm font-semibold text-pk-cream">{user.name || "My account"}</p>
                    </div>
                    <Link to="/profile" className="text-xs text-pk-orange hover:text-pk-cream">Open</Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to={ROUTES.login} className="pk-btn-outline hidden border-pk-cream px-4 py-2 text-sm text-pk-cream hover:bg-white/10 sm:inline-flex">
                  Sign in
                </Link>
                <Link to={ROUTES.register} className="pk-btn-primary px-4 py-2 text-sm">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>

      </header>

      <main className="pk-app-max mobile-safe-bottom pt-8 md:pb-10 md:pt-10">{children}</main>

      <nav className="fixed inset-x-0 bottom-4 z-50 px-3 md:hidden">
        <div className="mx-auto flex max-w-[360px] items-center justify-between gap-1 rounded-full border border-pk-divider/80 bg-[#150702]/90 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-[50px] flex-1 flex-col items-center justify-center gap-1 rounded-full px-1 py-1 text-[9px] font-medium transition-all",
                    isActive
                      ? "bg-pk-orange text-pk-dark"
                      : "text-pk-cream/75 hover:bg-white/5 hover:text-pk-cream"
                  )
                }
              >
                <Icon size={16} />
                <span>{n.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export { NAV as APP_NAV };
