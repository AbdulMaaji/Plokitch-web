import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  LogOut,
  Bell,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications } from "@/hooks/useNotifications";

interface FleetLayoutProps {
  children: ReactNode;
  /** Optional company name to brand the console header. */
  companyName?: string;
}

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/fleet" },
  { icon: Users, label: "Riders", href: "/fleet/riders" },
  { icon: Package, label: "Deliveries", href: "/fleet/deliveries" },
  { icon: Settings, label: "Company", href: "/fleet/settings" },
];

/**
 * Layout shell for the fleet operator console. Intentionally framed as a
 * management portal (company identity, fleet-wide nav) rather than the
 * individual rider app.
 */
const FleetLayout = ({ children, companyName }: FleetLayoutProps) => {
  const { data: session } = authClient.useSession();
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [isSignOutOpen, setIsSignOutOpen] = useState(false);

  const displayName = companyName || (session?.user as any)?.name || "Fleet Operator";

  const handleSignOutConfirm = async () => {
    try {
      await authClient.signOut();
      toast.success("Signed out successfully");
      navigate("/");
    } catch {
      toast.error("Failed to sign out");
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-dark-deep font-body text-foreground flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-surface border-r border-gold/10 hidden md:flex flex-col z-50 sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3 border-b border-gold/10">
          <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center shrink-0">
            <Building2 size={20} className="text-background" />
          </div>
          <div className="min-w-0">
            <p className="font-heading font-bold text-base text-gold leading-none truncate">{displayName}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
              Fleet Console
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const active =
              item.href === "/fleet"
                ? location.pathname === "/fleet"
                : location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? "bg-gold text-background shadow-lg shadow-gold/20"
                    : "text-muted-foreground hover:bg-gold/5 hover:text-gold"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gold/10">
          <Button
            variant="ghost"
            onClick={() => setIsSignOutOpen(true)}
            className="w-full flex items-center justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut size={20} />
            <span className="text-sm">Sign Out</span>
          </Button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden pb-20 md:pb-0">
        <header className="h-16 md:h-20 bg-dark-surface/50 backdrop-blur-md border-b border-gold/10 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center shrink-0">
              <Building2 size={16} className="text-background" />
            </div>
            <span className="font-heading font-black text-gold tracking-tight truncate max-w-[140px]">
              {displayName}
            </span>
          </div>
          <div className="hidden md:block">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Logged in as</p>
            <p className="text-sm font-black text-white capitalize leading-none">
              {(session?.user as any)?.name || "Fleet Operator"}
            </p>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative text-muted-foreground hover:text-gold transition-colors p-2 focus:outline-none">
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-background text-[9px] font-black rounded-full flex items-center justify-center border border-dark-surface animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-dark-surface border-gold/10 text-white w-80 max-h-[400px] overflow-y-auto p-0 flex flex-col shadow-xl"
              >
                <div className="p-3 border-b border-gold/10 flex justify-between items-center bg-dark-deep/40">
                  <span className="font-heading font-bold text-sm text-gold">Notifications</span>
                  {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="text-[11px] font-bold text-gold hover:underline">
                      Mark all read
                    </button>
                  )}
                </div>
                {notifications.length === 0 ? (
                  <div className="py-8 px-4 text-center text-xs text-muted-foreground flex flex-col items-center gap-2">
                    <Bell size={24} className="opacity-40" />
                    <span>No notifications yet</span>
                  </div>
                ) : (
                  <div className="divide-y divide-gold/5 max-h-[300px] overflow-y-auto">
                    {notifications.map((notif) => (
                      <DropdownMenuItem
                        key={notif.id}
                        onClick={() => markAsRead(notif.id)}
                        className={`p-3 text-xs flex flex-col gap-1 items-start cursor-pointer transition-colors outline-none focus:bg-gold/5 ${
                          !notif.isRead ? "bg-gold/5 border-l-2 border-gold" : ""
                        }`}
                      >
                        <div className="flex justify-between w-full font-bold gap-2">
                          <span className={!notif.isRead ? "text-gold" : "text-white"}>{notif.title}</span>
                          <span className="text-[10px] text-muted-foreground font-normal whitespace-nowrap">
                            {new Date(notif.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed text-left w-full break-words">
                          {notif.message}
                        </p>
                      </DropdownMenuItem>
                    ))}
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 md:h-10 md:w-10 border border-gold/20 cursor-pointer hover:opacity-80 transition-opacity">
                  <AvatarFallback className="bg-gold/10 text-gold text-xs font-bold">
                    {displayName.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-dark-surface border-gold/10 text-white w-56">
                <DropdownMenuLabel>Fleet Account</DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={() => navigate("/fleet/settings")}
                  className="hover:bg-gold/10 cursor-pointer flex gap-2"
                >
                  <Settings size={16} className="text-gold" /> Company
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gold/10" />
                <DropdownMenuItem
                  onClick={() => setIsSignOutOpen(true)}
                  className="hover:bg-destructive/10 text-destructive cursor-pointer flex gap-2"
                >
                  <LogOut size={16} /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="p-4 md:p-8"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Bottom nav — mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-surface/90 backdrop-blur-xl border-t border-gold/10 flex items-center justify-between px-2 py-1 z-50 md:hidden">
        {navItems.map((item) => {
          const active =
            item.href === "/fleet"
              ? location.pathname === "/fleet"
              : location.pathname.startsWith(item.href);
          return (
            <Link
              key={item.label}
              to={item.href}
              className={`flex flex-col items-center gap-1 flex-1 py-2 px-1 rounded-xl transition-all ${
                active ? "text-gold" : "text-muted-foreground"
              }`}
            >
              <item.icon size={20} className={active ? "scale-110" : ""} />
              <span className="text-[10px] font-medium tracking-tight truncate w-full text-center">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <AlertDialog open={isSignOutOpen} onOpenChange={setIsSignOutOpen}>
        <AlertDialogContent className="bg-dark-surface border-gold/20 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-heading font-black text-gold">Ready to leave?</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to sign out of your fleet console?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 hover:bg-white/5 text-white">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSignOutConfirm}
              className="bg-red-500 text-white hover:bg-red-600 font-bold uppercase tracking-widest"
            >
              Sign Out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default FleetLayout;
