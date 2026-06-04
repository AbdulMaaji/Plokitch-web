import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { DiscoverProvider, useDiscover } from "@/context/DiscoverContext";
import DiscoverMap from "./DiscoverMap";
import DiscoverBottomSheet from "./DiscoverBottomSheet";
import { Loader2, Navigation2 } from "lucide-react";

// Spatial shell container linking all elements together
const SpatialShellContainer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: session, isPending: sessionLoading } = authClient.useSession();
  
  // Destructure persistent shared context
  const { 
    visibleChefs, 
    visibleDishes, 
    filters, 
    setFilters, 
    userLocation,
    locationLoading,
    handleGetCurrentLocation,
    handleSelectManualLocation,
    isListFullScreen,
    isMapFullScreen,
    setIsMapFullScreen,
    loading
  } = useDiscover();

  const isRoot = location.pathname === "/customer/discover" || location.pathname === "/customer/discover/";

  // Redirect chef or rider to their appropriate workspaces, but let customers in
  useEffect(() => {
    if (!sessionLoading && session) {
      const role = (session.user as any)?.role;
      if (role === "chef") {
        navigate("/chef", { replace: true });
      } else if (role === "rider") {
        navigate("/rider", { replace: true });
      }
    }
  }, [session, sessionLoading, navigate]);

  if (sessionLoading || loading) {
    return (
      <div className="h-screen w-full bg-dark-deep flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-gold animate-spin" />
        <p className="text-xs font-black uppercase tracking-[0.2em] text-gold/60">
          Gathering private ateliers...
        </p>
      </div>
    );
  }

  const isCheckout = location.pathname.includes("/checkout");

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-dark-deep font-body">
      {/* Background Spatial Layer - Map is mounted at all times! */}
      <div className="absolute inset-0 w-full h-full z-0">
        <DiscoverMap
          restaurants={visibleChefs}
          isFullScreen={isMapFullScreen}
          onExitFullScreen={() => setIsMapFullScreen(false)}
          userLocation={userLocation}
        />
      </div>

      {/* Dim/Blur overlay to prevent visual clashes during drawer navigation */}
      <div 
        className={`absolute inset-0 z-10 transition-all duration-500 pointer-events-none ${
          isRoot 
            ? "bg-transparent backdrop-blur-0" 
            : isCheckout
              ? "bg-dark-deep/85 backdrop-blur-md" // More focused mode shift during payment
              : "bg-dark-deep/50 backdrop-blur-sm" // Subtle translucent layout preservation
        }`}
      />

      {/* Persistent Bottom Sheet - Rendered on Root exploration flow */}
      <div 
        className={`absolute inset-0 z-20 pointer-events-none transition-all duration-500 ${
          isRoot && !isMapFullScreen 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-full select-none pointer-events-none"
        }`}
      >
        <DiscoverBottomSheet
          items={visibleDishes}
          filters={filters}
          onFilterChange={setFilters}
          isFullScreen={isListFullScreen}
        />
      </div>

      {/* Child Overlays Mount Layer */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <AnimatePresence mode="wait">
          {isRoot ? (
            <motion.div
              key="discover-root"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full pointer-events-none"
            >
              <Outlet />
            </motion.div>
          ) : (
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full pointer-events-auto"
            >
              <Outlet />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium Geolocation and Manual Input Prompt Overlay */}
      <AnimatePresence>
        {!userLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[2000] flex items-center justify-center p-6 bg-dark-deep/90 backdrop-blur-md pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-md p-8 rounded-3xl border border-gold/15 bg-[#0A0F14] text-white shadow-2xl flex flex-col gap-6"
            >
              <div className="text-center flex flex-col gap-2">
                <h2 className="text-xl font-heading font-black text-gold tracking-widest uppercase">
                  Discover Ateliers
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Enable location services or select your neighborhood in Gombe to view the closest home kitchens.
                </p>
              </div>

              {/* Action: Share GPS */}
              <button
                onClick={handleGetCurrentLocation}
                disabled={locationLoading}
                className="w-full py-4 rounded-xl bg-gold text-background font-black text-xs uppercase tracking-widest hover:bg-gold-light transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-gold/10"
              >
                {locationLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-background" />
                    Requesting Access...
                  </>
                ) : (
                  <>
                    <Navigation2 className="w-4 h-4" />
                    Share GPS Location
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 my-2">
                <div className="h-px bg-white/10 flex-1" />
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">or select manually</span>
                <div className="h-px bg-white/10 flex-1" />
              </div>

              {/* Neighborhood list */}
              <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto pr-1">
                {[
                  { name: "Gombe GRA", lat: 10.3012, lng: 11.1543 },
                  { name: "Tumfure", lat: 10.2680, lng: 11.1250 },
                  { name: "Bolari", lat: 10.2920, lng: 11.1650 },
                  { name: "Jekadafari", lat: 10.2950, lng: 11.1710 },
                  { name: "Federal Lowcost", lat: 10.2790, lng: 11.1480 },
                  { name: "Pantami", lat: 10.2760, lng: 11.1780 },
                  { name: "Herwagana", lat: 10.2880, lng: 11.1730 },
                  { name: "New GRA", lat: 10.3120, lng: 11.1340 },
                ].map((n) => (
                  <button
                    key={n.name}
                    onClick={() => handleSelectManualLocation(n.name, n.lat, n.lng)}
                    className="w-full py-3 px-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-gold/25 hover:text-gold text-xs font-semibold text-left transition-all duration-200"
                  >
                    📍 {n.name}
                  </button>
                ))}
              </div>

              <div className="h-px bg-white/5 my-1" />

              <button
                onClick={() => handleSelectManualLocation("Gombe, Nigeria", 10.2897, 11.1673)}
                className="text-[10px] font-black text-muted-foreground hover:text-gold uppercase tracking-widest text-center transition-colors"
              >
                Just Explore All Kitchens
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function CustomerDiscoveryShell() {
  const navigate = useNavigate();
  const { data: session, isPending: sessionLoading } = authClient.useSession();

  // Unified Route Guard Check
  useEffect(() => {
    if (!sessionLoading && !session) {
      toast.error("Please sign in to access Discover");
      navigate("/auth/login", { replace: true });
    }
  }, [session, sessionLoading, navigate]);

  if (sessionLoading) {
    return (
      <div className="h-screen w-full bg-dark-deep flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-gold animate-spin" />
        <p className="text-xs font-black uppercase tracking-[0.2em] text-gold/60">
          Verifying credentials...
        </p>
      </div>
    );
  }

  if (!session) return null;

  return (
    <DiscoverProvider>
      <SpatialShellContainer />
    </DiscoverProvider>
  );
}
