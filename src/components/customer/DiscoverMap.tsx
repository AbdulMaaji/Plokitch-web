import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import { Button } from "@/components/ui/button";
import { Minimize2 } from "lucide-react";
import { useDiscover } from "@/context/DiscoverContext";

interface DiscoverMapProps {
  restaurants: any[];
  isFullScreen: boolean;
  onExitFullScreen: () => void;
  userLocation?: { lat: number; lng: number } | null;
}

declare global {
  interface Window {
    handleNavigateRestaurant: (id: string) => void;
  }
}

const DiscoverMap = ({ restaurants, isFullScreen, onExitFullScreen, userLocation }: DiscoverMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const navigate = useNavigate();
  const hasFittedRef = useRef(false);

  // Access the unified spatial context
  const { setMapBounds, setMapCenter, setMapZoom, mapCenter, mapZoom, breakpoint } = useDiscover();

  // Expose navigation to window context for popup button triggers
  useEffect(() => {
    window.handleNavigateRestaurant = (id: string) => {
      // Lock navigation under the unified Discover tree
      navigate(`/discover/chef/${id}`);
    };

    return () => {
      delete (window as any).handleNavigateRestaurant;
    };
  }, [navigate]);

  // Initialize Map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Load center and zoom parameters directly from persisted session memory
    const map = L.map(mapRef.current, {
      center: mapCenter,
      zoom: mapZoom,
      zoomControl: false,
      attributionControl: false,
    });

    mapInstanceRef.current = map;

    // Elegant CartoDB Dark tile layer
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 20,
    }).addTo(map);

    // Zoom control at the bottom right
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Set initial bounds
    setTimeout(() => {
      if (mapInstanceRef.current) {
        setMapBounds(mapInstanceRef.current.getBounds());
      }
    }, 500);

    // Sync bounds, center and zoom dynamically to Context when panning or zooming stops
    map.on("moveend", () => {
      if (mapInstanceRef.current) {
        setMapBounds(mapInstanceRef.current.getBounds());
        const center = mapInstanceRef.current.getCenter();
        setMapCenter([center.lat, center.lng]);
        setMapZoom(mapInstanceRef.current.getZoom());
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.off("moveend");
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Sync Map Viewport on Full Screen and Breakpoint Toggles
  useEffect(() => {
    if (mapInstanceRef.current) {
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
          setMapBounds(mapInstanceRef.current.getBounds());
        }
      }, 300);
    }
  }, [isFullScreen, breakpoint]);

  // Update Live User GPS Marker
  useEffect(() => {
    if (!mapInstanceRef.current || !userLocation) return;

    // Clear old marker
    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    // Radar blue circle representational user marker
    const userIcon = L.divIcon({
      html: `
        <div style="
          width: 20px;
          height: 20px;
          background: #3B82F6;
          border-radius: 50%;
          border: 3px solid #fff;
          box-shadow: 0 0 0 8px rgba(59, 130, 246, 0.25), 0 2px 10px rgba(0, 0, 0, 0.5);
          position: relative;
        ">
          <div style="
            position: absolute;
            inset: -8px;
            border-radius: 50%;
            border: 2px solid #3b82f6;
            animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
            opacity: 0.7;
          "></div>
        </div>
        <style>
          @keyframes ping {
            75%, 100% { transform: scale(1.8); opacity: 0; }
          }
        </style>
      `,
      className: "user-location-icon",
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    const marker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon, zIndexOffset: 1000 })
      .bindPopup('<div class="text-center font-sans"><p class="font-black text-xs text-foreground uppercase tracking-widest">Your Location</p></div>')
      .addTo(mapInstanceRef.current);

    userMarkerRef.current = marker;
    mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 14, { animate: true });
  }, [userLocation]);

  // Update Kitchen Pin Markers — incremental reconciliation to preserve open popups
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Build a set of current chef IDs for fast lookup
    const currentChefIds = new Set(restaurants.map((c: any) => c.id));

    // Remove only markers whose chef is no longer in the list
    const surviving: L.Marker[] = [];
    markersRef.current.forEach((m) => {
      if (!currentChefIds.has((m as any)._chefId)) {
        m.remove();
      } else {
        surviving.push(m);
      }
    });
    markersRef.current = surviving;

    if (restaurants.length === 0) return;

    // Custom Marker Creator helper
    const createCustomIcon = (chef: any, isTopRated: boolean) => {
      const pinColor = isTopRated ? "#E5C38C" : "#A3A3A3";
      const iconUrl = chef.imageUrl || chef.user?.image || "";
      const initials = chef.businessName ? chef.businessName.substring(0, 2).toUpperCase() : "AT";

      const htmlContent = `
        <div style="
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 50px;
          height: 60px;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4));
        " class="map-marker-pin hover:scale-110 active:scale-95 duration-200">
          <!-- Pin Head (Circular frame) -->
          <div style="
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 3px solid ${pinColor};
            background: #0E171E;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 2;
          ">
            ${iconUrl ? `
              <img src="${iconUrl}" style="width: 100%; height: 100%; object-fit: cover;" />
            ` : `
              <div style="color: #E5C38C; font-weight: 900; font-size: 13px; font-family: 'DM Sans', sans-serif;">${initials}</div>
            `}
            
            <!-- Small top rated indicator badge -->
            ${isTopRated ? `
              <div style="
                position: absolute;
                bottom: 0;
                right: 0;
                background: #E5C38C;
                width: 14px;
                height: 14px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 1.5px solid #0E171E;
                z-index: 3;
              ">
                <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="black" stroke="black">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
            ` : ""}
          </div>
          
          <!-- Pin Tail (Triangle pointing down) -->
          <div style="
            width: 0;
            height: 0;
            border-left: 7px solid transparent;
            border-right: 7px solid transparent;
            border-top: 10px solid ${pinColor};
            margin-top: -3px;
            z-index: 1;
          "></div>
        </div>
      `;

      return L.divIcon({
        html: htmlContent,
        className: "custom-div-icon",
        iconSize: [50, 60],
        iconAnchor: [25, 57],
      });
    };

    // Inject active kitchen markers onto the Leaflet map instance
    // Track which chef IDs already have a marker on the map
    const existingIds = new Set(markersRef.current.map((m) => (m as any)._chefId));

    restaurants.forEach((chef) => {
      // Skip if this chef already has a marker (preserves its open popup)
      if (existingIds.has(chef.id)) return;

      const lat = chef.location?.lat;
      const lng = chef.location?.lng;
      if (!lat || !lng) return;
      
      const rating = Number(chef.rating || "4.8");
      const isTopRated = rating >= 4.8 || chef.tag === "Premium";
      
      let distanceStr = "";
      if (userLocation) {
        const userLatLng = L.latLng(userLocation.lat, userLocation.lng);
        const kitchenLatLng = L.latLng(lat, lng);
        const meters = userLatLng.distanceTo(kitchenLatLng);
        if (meters < 1000) {
          distanceStr = `${Math.round(meters)}m`;
        } else {
          distanceStr = `${(meters / 1000).toFixed(1)} km`;
        }
      }

      const descriptionExcerpt = chef.description 
        ? (chef.description.length > 80 ? chef.description.substring(0, 77) + "..." : chef.description)
        : "Experience authentic homemade culinary creations.";

      const minOrderVal = Number(chef.minOrder || 0);
      const minOrderStr = minOrderVal > 0 ? `₦${minOrderVal.toLocaleString()}` : "Free delivery";

      const popupHtml = `
        <div style="
          padding: 12px;
          text-align: left;
          width: 220px;
          font-family: 'DM Sans', sans-serif;
          background: #0E171E;
          color: #fff;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        " class="dark-popup">
          <h3 style="
            font-weight: 900;
            font-size: 15px;
            margin: 0;
            color: #fff;
            line-height: 1.2;
            letter-spacing: -0.01em;
          ">${chef.businessName}</h3>
          
          <div style="display: flex; align-items: center; gap: 6px; font-size: 11px;">
            <span style="color: #E5C38C; font-weight: 700;">★ ${rating.toFixed(1)}</span>
            <span style="color: #a1a1aa;">(${chef.totalReviews || 0} reviews)</span>
          </div>

          <div style="
            font-size: 11px;
            color: #d4af37;
            font-weight: 700;
            margin: 2px 0;
          ">
            🍳 ${chef.specialty || chef.cuisineType || "Artisan Kitchen"}
          </div>

          <p style="
            font-size: 11px;
            color: #a1a1aa;
            margin: 0;
            line-height: 1.4;
            font-style: italic;
          ">"${descriptionExcerpt}"</p>

          <div style="
            display: flex;
            flex-direction: column;
            gap: 2px;
            margin: 4px 0;
            padding-top: 6px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            font-size: 10px;
            color: #a1a1aa;
          ">
            <span>📍 ${distanceStr ? `${distanceStr} away` : "Location disabled"}</span>
            <span>🚚 Delivery: ${chef.deliveryTime || "30-45 min"}</span>
            <span>💳 Min. Order: ${minOrderStr}</span>
          </div>

          <button 
            onclick="window.handleNavigateRestaurant('${chef.slug || chef.id}')"
            style="
              width: 100%;
              height: 34px;
              border: none;
              background: #E5C38C;
              color: #0E171E;
              font-size: 11px;
              font-weight: 900;
              letter-spacing: 0.05em;
              text-transform: uppercase;
              border-radius: 8px;
              cursor: pointer;
              transition: all 0.2s;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-top: 4px;
            "
            onmouseover="this.style.background='#d4af37'"
            onmouseout="this.style.background='#E5C38C'"
          >
            View Atelier
          </button>
        </div>
      `;

      const marker = L.marker([lat, lng], {
        icon: createCustomIcon(chef, isTopRated),
      })
        .bindPopup(popupHtml);

      // Tag marker for incremental reconciliation
      (marker as any)._chefId = chef.id;

      marker.addTo(mapInstanceRef.current!);
      markersRef.current.push(marker);
    });

    // Auto-fit map viewport boundaries to encompass all kitchens (and user location if present) on initial load
    if (!hasFittedRef.current) {
      const points = restaurants
        .map((chef) => {
          const lat = chef.location?.lat;
          const lng = chef.location?.lng;
          if (lat && lng) return L.latLng(lat, lng);
          return null;
        })
        .filter(Boolean) as L.LatLng[];

      if (points.length > 0) {
        if (userLocation) {
          points.push(L.latLng(userLocation.lat, userLocation.lng));
        }
        const bounds = L.latLngBounds(points);
        mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
        hasFittedRef.current = true;
      }
    }

  }, [restaurants, userLocation]);

  return (
    <div className="relative w-full h-full">
      <div
        ref={mapRef}
        className="w-full h-full"
        style={{ minHeight: "100vh", zIndex: 0 }}
      />

      {/* Styled Popup Overrides in CSS */}
      <style>{`
        .leaflet-popup-content-wrapper {
          background: #0E171E !important;
          border: 1px solid rgba(229, 195, 140, 0.2);
          border-radius: 16px !important;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
        }
        .leaflet-popup-tip {
          background: #0E171E !important;
          border: 1px solid rgba(229, 195, 140, 0.2);
        }
        .leaflet-popup-content {
          margin: 4px !important;
        }
        .leaflet-popup-close-button {
          color: #E5C38C !important;
          padding: 8px !important;
        }
      `}</style>

      {/* Exit Full Screen Floating Button */}
      {isFullScreen && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[1000]">
          <Button
            onClick={onExitFullScreen}
            className="rounded-full shadow-lg bg-dark-surface/90 border border-gold/20 text-gold hover:bg-gold hover:text-background text-xs px-6 py-2.5 h-auto uppercase tracking-widest font-black"
          >
            <Minimize2 className="w-3.5 h-3.5 mr-2" />
            Exit Full Screen
          </Button>
        </div>
      )}
    </div>
  );
};

export default DiscoverMap;
