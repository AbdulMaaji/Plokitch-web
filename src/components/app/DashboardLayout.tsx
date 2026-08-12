import { ReactNode, useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { signOut } from "@/lib/auth";
import { AppLogo } from "./AppLogo";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useNotifications } from "@/hooks/useNotifications";
import { useAppBody } from "@/hooks/useAppBody";

export interface NavEntry {
  to: string;
  label: string;
  icon: ReactNode;
}

export function DashboardLayout({
  title,
  nav,
  children,
  backLink,
}: {
  title: string;
  nav: NavEntry[];
  children: ReactNode;
  backLink?: { to: string; label: string };
}) {
  useAppBody();
  const navigate = useNavigate();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!notifOpen) return;
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [notifOpen]);

  const handleLogout = async () => {
    await signOut();
    toast.success("Signed out");
    navigate("/");
  };

  return (
    <div className="pk-app flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-pk-divider bg-pk-dark p-5 text-pk-cream lg:flex">
        <AppLogo to="/chef" />
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition",
                  isActive
                    ? "bg-pk-orange text-pk-dark font-heading"
                    : "text-pk-cream/70 hover:bg-pk-cream/10 hover:text-white"
                )
              }
            >
              {n.icon}
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-2 border-t border-pk-cream/10 pt-4">
          <Link to="/discover" className="block text-xs text-pk-cream/50 hover:text-white">
            ← Back to Explore
          </Link>
          {backLink && (
            <Link to={backLink.to} className="block text-xs text-pk-cream/50 hover:text-white">
              ← {backLink.label}
            </Link>
          )}
          <button onClick={handleLogout} className="text-xs font-medium text-pk-cream/60 hover:text-white">
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="pk-app-nav lg:hidden">
          <div className="pk-app-nav-inner">
            <h1 className="font-heading text-lg uppercase text-pk-cream">{title}</h1>
            <div className="flex items-center gap-3">
              <div ref={notifRef}>
                <button
                  onClick={() => {
                    // On small screens navigate to profile notifications, otherwise open dropdown
                    if (typeof window !== "undefined" && window.innerWidth < 768) {
                      navigate("/profile?tab=notifications");
                      return;
                    }
                    setNotifOpen((o) => !o);
                  }}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full bg-pk-orange text-pk-dark"
                  title="Notifications"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M13.7 21a2 2 0 0 1-3.4 0" strokeLinecap="round" />
                  </svg>
                  {unreadCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-pk-divider bg-white shadow-xl z-50 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-pk-divider px-4 py-3">
                      <span className="font-heading text-sm uppercase text-pk-dark">Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={() => markAllAsRead()} className="text-xs font-semibold text-pk-orange hover:brightness-110">
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {(!notifications || notifications.length === 0) ? (
                        <div className="px-4 py-8 text-center text-sm text-pk-dark/50">No notifications yet.</div>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => {
                              markAsRead(n.id);
                              if (n.orderId) navigate(`/orders/${n.orderId}`);
                            }}
                            className={`flex w-full flex-col gap-1 px-4 py-3 text-left transition hover:bg-pk-amber/10 ${!n.isRead ? "border-l-2 border-pk-orange bg-pk-amber/5" : "border-l-2 border-transparent"}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className={`text-sm font-semibold ${!n.isRead ? "text-pk-dark" : "text-pk-dark/70"}`}>{n.title}</span>
                              <span className="text-[10px] text-pk-dark/40 whitespace-nowrap">{new Date(n.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                            </div>
                            {n.message && <p className="text-xs text-pk-dark/60 line-clamp-2">{n.message}</p>}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              <button onClick={handleLogout} className="pk-btn-outline border-pk-cream px-3 py-2 text-sm text-pk-cream hover:bg-white/10">
                Sign out
              </button>
            </div>
          </div>
        </header>

        <nav className="hidden md:flex gap-2 overflow-x-auto border-b border-pk-divider bg-pk-cream px-4 py-2 lg:hidden">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/chef"}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-sm capitalize",
                  isActive
                    ? "bg-pk-dark font-heading text-pk-cream"
                    : "pk-muted"
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex-1 px-4 py-6 sm:px-6 mobile-safe-bottom">{children}</main>

        {/* Mobile floating bottom nav (chef dashboard) */}
        <nav className="fixed inset-x-0 bottom-4 z-50 px-3 md:hidden">
          <div className="mx-auto flex max-w-[360px] items-center justify-between gap-1 rounded-full border border-pk-divider/80 bg-[#150702]/90 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/chef"}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-[50px] flex-1 flex-col items-center justify-center gap-1 rounded-full px-1 py-1 text-[9px] font-medium transition-all",
                    isActive ? "bg-pk-orange text-pk-dark" : "text-pk-cream/75 hover:bg-white/5 hover:text-pk-cream"
                  )
                }
              >
                <span className="inline-flex h-4 w-4 items-center justify-center">{n.icon}</span>
                <span>{n.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}

export function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="pk-card">
      <p className="pk-sr-label text-[10px]">{label}</p>
      <p className="mt-2 font-heading text-3xl uppercase text-pk-dark">{value}</p>
      {sub && <p className="mt-1 text-xs text-pk-dark/50">{sub}</p>}
    </div>
  );
}
