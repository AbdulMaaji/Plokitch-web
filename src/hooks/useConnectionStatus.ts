import { useEffect, useState } from "react";

/**
 * Tracks the device's mobile/data connection in real time using the browser
 * `online`/`offline` events. Riders are only "truly online" when both their
 * availability flag is on AND the device has a live connection — this hook
 * surfaces the connection half of that equation.
 */
export function useConnectionStatus() {
  const [isConnected, setIsConnected] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsConnected(true);
    const handleOffline = () => setIsConnected(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Sync once on mount in case the value changed before listeners attached.
    setIsConnected(navigator.onLine);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return { isConnected };
}
