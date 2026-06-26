import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Wifi, Package, CheckCircle2, ArrowRight, Bike } from "lucide-react";
import FleetLayout from "@/components/layouts/FleetLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { authClient } from "@/lib/auth-client";
import { fleetApi } from "@/lib/fleet";

const FleetOverview = () => {
  const { data: session } = authClient.useSession();
  const token = session?.session?.token;

  const { data: me } = useQuery({
    queryKey: ["fleet-me"],
    queryFn: () => fleetApi.getMe(token!),
    enabled: !!token,
  });

  const { data: stats, isLoading } = useQuery({
    queryKey: ["fleet-stats"],
    queryFn: () => fleetApi.getStats(token!),
    enabled: !!token,
    refetchInterval: 15000,
  });

  const { data: riders } = useQuery({
    queryKey: ["fleet-riders"],
    queryFn: () => fleetApi.getRiders(token!),
    enabled: !!token,
    refetchInterval: 15000,
  });

  const onlineRiders = (riders?.riders ?? []).filter((r) => r.isOnline);

  const cards = [
    { icon: Users, label: "Total Riders", value: stats?.totalRiders ?? 0, color: "text-gold" },
    { icon: Wifi, label: "Online Now", value: stats?.onlineRiders ?? 0, color: "text-green-400" },
    { icon: Package, label: "Active Deliveries", value: stats?.activeDeliveries ?? 0, color: "text-blue-400" },
    { icon: CheckCircle2, label: "Completed Today", value: stats?.completedToday ?? 0, color: "text-teal" },
  ];

  return (
    <FleetLayout companyName={me?.companyName}>
      <div className="space-y-8">
        <PageHeader
          title={`Welcome, ${me?.companyName ?? "Fleet"}`}
          subtitle="Manage your riders, dispatch deliveries, and track performance."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-dark-surface border border-gold/10 rounded-2xl p-5"
            >
              <card.icon size={22} className={card.color} />
              <p className="text-3xl font-black text-white mt-4">{isLoading ? "—" : card.value}</p>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
                {card.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-dark-surface border border-gold/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-lg font-bold text-white">Riders online</h2>
              <Link to="/fleet/riders" className="text-xs font-bold text-gold hover:underline flex items-center gap-1">
                Manage riders <ArrowRight size={14} />
              </Link>
            </div>
            {onlineRiders.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                No riders are online right now.
              </div>
            ) : (
              <div className="space-y-2">
                {onlineRiders.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-dark-deep/40 border border-gold/5"
                  >
                    <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center">
                      <Bike size={16} className="text-gold" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-white truncate">{r.name ?? "Rider"}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{r.vehicleType ?? "—"}</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-green-400">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Online
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-dark-surface border border-gold/10 rounded-2xl p-6 flex flex-col">
            <h2 className="font-heading text-lg font-bold text-white mb-4">Quick actions</h2>
            <div className="space-y-3">
              <Link
                to="/fleet/riders"
                className="flex items-center justify-between p-4 rounded-xl bg-dark-deep/40 border border-gold/10 hover:border-gold/30 transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-white">
                  <Users size={18} className="text-gold" /> Invite a rider
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>
              <Link
                to="/fleet/deliveries"
                className="flex items-center justify-between p-4 rounded-xl bg-dark-deep/40 border border-gold/10 hover:border-gold/30 transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-white">
                  <Package size={18} className="text-gold" /> Assign a delivery
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </FleetLayout>
  );
};

export default FleetOverview;
