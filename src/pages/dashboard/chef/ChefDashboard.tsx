import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingBag, 
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Locate,
  Loader2,
  Send,
  UserCheck,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { useChefData } from "@/hooks/useChefData";
import { useGeolocation } from "@/hooks/useGeolocation";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const AVAILABLE_CATEGORIES = [
  "Gourmet",
  "Local",
  "Fast Food",
  "Bakery",
  "Desserts",
  "Healthy",
  "Traditional",
  "Continental"
];

const ChefDashboard = () => {
  const { myVendor, activeOrders, loading, refreshData, session } = useChefData();
  
  // Geolocation & Onboarding State
  const { getLocation } = useGeolocation({ autoStart: false });
  const [address, setAddress] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [submittingLocation, setSubmittingLocation] = useState(false);

  const handleToggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      if (selectedCategories.length >= 3) {
        toast.warning("You can select a maximum of 3 cuisine categories.");
        return;
      }
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleDetectLocation = async () => {
    toast.info("Accessing browser GPS...");
    const pos = await getLocation();
    if (pos) {
      setCoords({ lat: pos.lat, lng: pos.lng });
      toast.success("GPS Coordinates Captured!");
    } else {
      toast.error("Failed to capture GPS. Please grant location permissions.");
    }
  };

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coords || !address) {
      toast.error("Please provide both address and map coordinates.");
      return;
    }
    if (selectedCategories.length === 0) {
      toast.error("Please select at least 1 cuisine category.");
      return;
    }
    setSubmittingLocation(true);
    try {
      const res = await fetch(`${API_URL}/api/vendors/${myVendor.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.session?.token}`
        },
        body: JSON.stringify({
          ...myVendor,
          cuisineType: selectedCategories.join(", "),
          location: {
            address,
            city: myVendor.location?.city || "Gombe",
            state: myVendor.location?.state || "Gombe",
            lat: coords.lat,
            lng: coords.lng
          },
          isActive: true
        })
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Onboarding Completed!", {
          description: "Your kitchen location and cuisines are active!"
        });
        refreshData();
      } else {
        toast.error(data.error || "Failed to save location details");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmittingLocation(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, currentStatus: string) => {
    let nextStatus: string;
    
    switch (currentStatus) {
      case 'pending':
        nextStatus = 'confirmed';
        break;
      case 'confirmed':
        nextStatus = 'preparing';
        break;
      case 'preparing':
        nextStatus = 'ready';
        break;
      default:
        return; // Other statuses are handled by riders/system
    }

    try {
      const res = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.session?.token}`
        },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Order ${nextStatus.toUpperCase()}`, {
          description: `Order successfully transitioned to ${nextStatus}.`
        });
        refreshData();
      }
    } catch (error) {
      toast.error("Status Update Failed");
    }
  };

  // ── Dispatch controls ──────────────────────────────────────────
  const [autoDispatch, setAutoDispatch] = useState<boolean>(false);
  const [availableRiders, setAvailableRiders] = useState<any[]>([]);

  useEffect(() => {
    setAutoDispatch(!!myVendor?.autoDispatch);
  }, [myVendor?.autoDispatch]);

  const authHeaders = useCallback(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.session?.token}`,
    }),
    [session?.session?.token]
  );

  const fetchAvailableRiders = useCallback(async () => {
    if (!session?.session?.token) return;
    try {
      const res = await fetch(`${API_URL}/api/riders/available`, { headers: authHeaders() });
      const data = await res.json();
      if (data.success) setAvailableRiders(data.data || []);
    } catch {
      /* non-critical */
    }
  }, [session?.session?.token, authHeaders]);

  useEffect(() => {
    fetchAvailableRiders();
    const interval = setInterval(fetchAvailableRiders, 20000);
    return () => clearInterval(interval);
  }, [fetchAvailableRiders]);

  const handleToggleAutoDispatch = async (next: boolean) => {
    setAutoDispatch(next);
    try {
      const res = await fetch(`${API_URL}/api/vendors/${myVendor.id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ autoDispatch: next }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(next ? "Auto-dispatch on" : "Auto-dispatch off", {
          description: next
            ? "Ready orders broadcast to riders automatically."
            : "You'll dispatch or assign ready orders manually.",
        });
        refreshData();
      } else {
        setAutoDispatch(!next);
        toast.error(data.error || "Failed to update auto-dispatch");
      }
    } catch {
      setAutoDispatch(!next);
      toast.error("Network error");
    }
  };

  const handleDispatch = async (orderId: string) => {
    try {
      const res = await fetch(`${API_URL}/api/orders/${orderId}/dispatch`, {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Order broadcast to riders", {
          description: `${data.data?.broadcastTo ?? 0} online rider(s) notified.`,
        });
        refreshData();
      } else {
        toast.error(data.error || "Failed to dispatch");
      }
    } catch {
      toast.error("Network error");
    }
  };

  const handleAssign = async (orderId: string, riderId: string, riderName: string) => {
    try {
      const res = await fetch(`${API_URL}/api/orders/${orderId}/assign`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ riderId }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Offered to ${riderName}`, {
          description: "They have 5 minutes to accept before it opens to all riders.",
        });
        refreshData();
      } else {
        toast.error(data.error || "Failed to assign");
      }
    } catch {
      toast.error("Network error");
    }
  };

  const revenue = activeOrders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + parseFloat(o.totalAmount), 0);

  const todaysOrders = activeOrders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString()
  ).length;
  const pendingCount = activeOrders.filter((o) => o.status === 'pending').length;
  const deliveryOrders = activeOrders.filter((o) =>
    ['ready', 'picked_up', 'out_for_delivery', 'in_transit'].includes(o.status)
  );

  if (loading) {
    return (
      <DashboardLayout role="chef">
        <div className="h-[60vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!myVendor) {
    return (
      <DashboardLayout role="chef">
        <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-20 h-20 bg-gold/5 rounded-full flex items-center justify-center border border-gold/10">
            <ShoppingBag size={40} className="text-gold/20" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-widest">No Kitchen Active</h2>
          <p className="text-muted-foreground max-w-sm">You haven't set up your kitchen identity yet. Go to settings to start your artisan journey.</p>
          <Button className="bg-gold text-background font-black px-10 rounded-xl h-12">OPEN SETTINGS</Button>
        </div>
      </DashboardLayout>
    );
  }

  // Forced location onboarding modal on first login
  if (myVendor && (!myVendor.location?.lat || !myVendor.location?.lng)) {
    return (
      <DashboardLayout role="chef">
        <div className="min-h-[70vh] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-dark-surface border border-gold/20 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                <Locate className="w-8 h-8 stroke-[1.5]" />
              </div>
              
              <div>
                <h2 className="text-3xl font-heading font-black text-white lowercase">
                  kitchen <span className="italic text-gold italic-custom">onboarding</span>
                </h2>
                <p className="text-xs uppercase tracking-widest font-black text-gold/60 mt-1">
                  Set Your Pinned Location Coordinates
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mt-3">
                  To publish your gourmet dishes on Gombe's discovery map, we need to map your kitchen's geographic location. This enables active customer discovery.
                </p>
              </div>

              <form onSubmit={handleOnboardingSubmit} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gold/60">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 12 Hassan Gombe Way, Gombe"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full h-12 rounded-xl bg-dark-deep border border-gold/10 focus:border-gold px-4 text-white text-sm outline-none transition-all placeholder:text-white/20"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="flex-1 h-12 rounded-xl border border-gold/20 hover:border-gold text-gold text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 bg-gold/5"
                  >
                    <Locate className="w-4 h-4" />
                    Detect Location GPS
                  </button>
                </div>

                 <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gold/60">Cuisine Specialities (Select 1 to 3)</label>
                  <div className="grid grid-cols-3 gap-2">
                    {AVAILABLE_CATEGORIES.map(cat => {
                      const isSelected = selectedCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleToggleCategory(cat)}
                          className={`h-10 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                            isSelected 
                              ? 'bg-gold border-gold text-background shadow-lg shadow-gold/20' 
                              : 'bg-dark-deep border-gold/10 text-gold/80 hover:border-gold/30'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {coords && (
                  <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-[9px] font-black text-gold uppercase tracking-wider">Latitude</p>
                      <p className="text-xs font-bold text-white font-mono mt-0.5">{coords.lat.toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-gold uppercase tracking-wider">Longitude</p>
                      <p className="text-xs font-bold text-white font-mono mt-0.5">{coords.lng.toFixed(6)}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submittingLocation || !coords || !address || selectedCategories.length === 0}
                  className="w-full h-12 bg-gold hover:bg-gold-light text-background font-black tracking-widest uppercase rounded-xl mt-4 active:scale-95 transition-all flex items-center justify-center disabled:opacity-50 disabled:scale-100"
                >
                  {submittingLocation ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Complete Onboarding"
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="chef">
      <div className="space-y-6 md:space-y-10">
        <PageHeader
          title="Your Kitchen"
          subtitle={`${myVendor.businessName} · live in ${myVendor.location?.city}`}
          action={
            <div className="flex items-center gap-3 rounded-2xl border border-gold/10 bg-dark-surface px-4 py-2">
              <Zap size={16} className={autoDispatch ? "text-teal" : "text-muted-foreground"} />
              <div className="leading-tight">
                <p className="text-xs font-black text-white uppercase tracking-widest">Auto-dispatch</p>
                <p className="text-[10px] text-muted-foreground">Broadcast ready orders automatically</p>
              </div>
              <Switch checked={autoDispatch} onCheckedChange={handleToggleAutoDispatch} />
            </div>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard index={0} label="Today's Orders" value={todaysOrders} accent="teal" icon={<ShoppingBag />} />
          <StatCard index={1} label="Revenue (completed)" value={`₦${revenue.toLocaleString()}`} accent="gold" icon={<TrendingUp />} />
          <StatCard index={2} label="Pending" value={pendingCount} accent="gold" icon={<AlertCircle />} />
        </div>

        <Tabs defaultValue="active" className="w-full">
          <div className="overflow-x-auto pb-1">
            <TabsList className="bg-dark-surface border border-gold/10 p-1 rounded-xl mb-6 w-max min-w-full">
              <TabsTrigger value="active" className="rounded-lg data-[state=active]:bg-gold data-[state=active]:text-background transition-all font-bold px-6">Active ({activeOrders.length})</TabsTrigger>
              <TabsTrigger value="completed" className="rounded-lg data-[state=active]:bg-gold data-[state=active]:text-background transition-all font-bold px-6">Completed</TabsTrigger>
              <TabsTrigger value="scheduled" className="rounded-lg data-[state=active]:bg-gold data-[state=active]:text-background transition-all font-bold px-6">Scheduled</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="active" className="mt-0">
            <div className="grid grid-cols-1 gap-4">
              {activeOrders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').map((order, idx) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                >
                <Card className="card-surface bg-dark-surface hover:border-teal/40 transition-all duration-200 group overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className={`w-1.5 self-stretch ${
                      order.status === 'preparing' ? 'bg-gold' : order.status === 'ready' ? 'bg-white/10' : 'bg-teal'
                    }`} />
                    
                    <CardContent className="flex-1 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gold/5 flex items-center justify-center border border-gold/10 text-gold shrink-0">
                          <ShoppingBag size={22} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-black text-gold uppercase tracking-widest">ORD-{order.id.slice(0, 4)}</span>
                            {order.isPriority && (
                              <Badge className="bg-white text-background border-none text-[8px] font-black px-2 py-0 animate-pulse">PRIORITY</Badge>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-white">
                            {order.items.map((i: any) => `${i.name} x${i.quantity}`).join(", ")}
                          </h3>
                          <p className="text-xs text-muted-foreground font-medium">Customer: {order.customer?.name}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                        <div className="flex flex-col items-center md:items-end flex-1 md:flex-none">
                          <Badge variant="outline" className={`
                            px-4 py-1 text-[10px] font-black uppercase tracking-widest mb-2
                            ${order.status === 'preparing' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' : ''}
                            ${order.status === 'ready' ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' : ''}
                            ${order.status === 'pending' ? 'border-blue-500/30 text-blue-500 bg-blue-500/5' : ''}
                          `}>
                            {order.status}
                          </Badge>
                        </div>
                        
                        <div className="flex gap-2 w-full md:w-auto">
                          {order.status === 'pending' && (
                            <Button
                              variant="teal"
                              onClick={() => handleUpdateStatus(order.id, order.status)}
                              className="flex-1 md:flex-none font-black h-10 px-6 uppercase tracking-widest text-xs"
                            >
                              Confirm
                            </Button>
                          )}
                          {order.status === 'confirmed' && (
                            <Button
                              onClick={() => handleUpdateStatus(order.id, order.status)}
                              className="flex-1 md:flex-none bg-gold hover:bg-gold-light text-background font-black h-10 px-6 uppercase tracking-widest text-xs"
                            >
                              Mark Preparing
                            </Button>
                          )}
                          {order.status === 'preparing' && (
                            <Button
                              variant="outline"
                              onClick={() => handleUpdateStatus(order.id, order.status)}
                              className="flex-1 md:flex-none border-white/15 text-muted-foreground hover:bg-white/5 font-black h-10 px-6 uppercase tracking-widest text-xs"
                            >
                              Mark Ready
                            </Button>
                          )}
                          {order.status === 'ready' && (
                            <>
                              <Button
                                variant="teal"
                                onClick={() => handleDispatch(order.id)}
                                className="flex-1 md:flex-none font-black h-10 px-4 uppercase tracking-widest text-xs flex gap-2"
                              >
                                <Send size={14} />
                                Dispatch
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="outline"
                                    className="flex-1 md:flex-none border-gold/20 text-gold hover:bg-gold/5 font-black h-10 px-4 uppercase tracking-widest text-xs flex gap-2"
                                  >
                                    <UserCheck size={14} />
                                    Assign
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-dark-surface border-gold/10 text-white w-64">
                                  <DropdownMenuLabel className="text-gold text-xs uppercase tracking-widest">
                                    Online riders
                                  </DropdownMenuLabel>
                                  <DropdownMenuSeparator className="bg-gold/10" />
                                  {availableRiders.length === 0 ? (
                                    <div className="px-3 py-4 text-xs text-muted-foreground text-center">
                                      No riders online right now
                                    </div>
                                  ) : (
                                    availableRiders.map((rider) => (
                                      <DropdownMenuItem
                                        key={rider.id}
                                        onClick={() =>
                                          handleAssign(order.id, rider.userId, rider.user?.name || "Rider")
                                        }
                                        className="hover:bg-gold/10 cursor-pointer flex items-center justify-between gap-2"
                                      >
                                        <span className="truncate">{rider.user?.name || "Rider"}</span>
                                        <span className="text-[10px] text-teal uppercase font-black">{rider.vehicleType}</span>
                                      </DropdownMenuItem>
                                    ))
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
                </motion.div>
              ))}
              {activeOrders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length === 0 && (
                <div className="py-20 text-center border border-dashed border-gold/10 rounded-3xl">
                  <p className="text-muted-foreground font-body">No pending kitchen tasks. Take a breath.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Analytics & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
          <Card className="bg-dark-surface border-gold/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-gold/10 transition-all" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-heading font-black text-white flex items-center justify-between">
                Performance Score
                <CheckCircle2 size={18} className="text-emerald-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* TODO: wire performance score to real data (e.g. GET /api/vendors/me/analytics) */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-white">--</span>
                <div className="flex-1 space-y-2">
                  <div className="h-1.5 bg-dark-deep rounded-full overflow-hidden">
                    <div className="h-full bg-gold w-0" />
                  </div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black">Elite Kitchen Status</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 bg-dark-surface border-gold/10 relative overflow-hidden group min-h-[300px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-heading font-black text-white flex items-center justify-between">
                Out for Delivery
                <Badge className="bg-teal/10 text-teal border border-teal/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                  {deliveryOrders.length} active
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {deliveryOrders.length === 0 ? (
                <div className="py-14 text-center">
                  <p className="text-sm text-muted-foreground font-body">
                    No deliveries in progress. Confirmed orders appear here once they're handed to a rider.
                  </p>
                </div>
              ) : (
                deliveryOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-dark-deep border border-gold/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-teal/5 border border-teal/15 flex items-center justify-center text-teal shrink-0">
                        <Clock size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-gold uppercase tracking-widest">ORD-{order.id.slice(0, 4)}</p>
                        <p className="text-sm font-bold text-white truncate">
                          {order.rider?.name ? `Rider: ${order.rider.name}` : "Awaiting rider pickup"}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-teal/30 text-teal bg-teal/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest shrink-0"
                    >
                      {order.status}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ChefDashboard;
