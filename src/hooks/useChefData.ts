import { useState, useEffect, useCallback } from "react";
import { useSession } from "@/lib/auth";
import { api } from "@/lib/api";

export const useChefData = () => {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);
  const [myVendor, setMyVendor] = useState<any>(null);
  const [activeOrders, setActiveOrders] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);

  const fetchChefData = useCallback(async () => {
    if (!session?.user) {
      setMyVendor(null);
      setMenuItems([]);
      setActiveOrders([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      let vendor = null;
      try {
        vendor = await api.getMyVendor();
      } catch (error: any) {
        if (error?.status !== 404) throw error;
      }

      setMyVendor(vendor);
      if (vendor?.id) {
        const items = await api.getMenu(vendor.id);
        setMenuItems(items || []);
      } else {
        setMenuItems([]);
      }

      const orders = await api.listOrders({ limit: 50 });
      setActiveOrders(orders || []);
    } catch (error) {
      console.error("Chef data sync error:", error);
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    fetchChefData();
  }, [fetchChefData]);

  return {
    loading,
    myVendor,
    activeOrders,
    menuItems,
    refreshData: fetchChefData,
    session,
  };
};
