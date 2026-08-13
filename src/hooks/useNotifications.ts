import { useState, useEffect, useCallback } from "react";
import { useSession } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  orderId?: string | null;
  data?: Record<string, unknown> | null;
  createdAt: string;
}

// Backend rows use `body`/`readAt`; the UI uses `message`/`isRead`.
function mapRow(row: any): Notification {
  return {
    id: row.id,
    userId: row.userId ?? row.user_id,
    title: row.title,
    message: row.body ?? row.message ?? "",
    type: row.type,
    isRead: !!(row.readAt ?? row.read_at),
    orderId: row.orderId ?? row.order_id ?? null,
    data: row.data ?? null,
    createdAt: row.createdAt ?? row.created_at,
  };
}

export const useNotifications = () => {
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const userId = session?.user?.id;
  const token = session?.session?.token;

  const fetchNotifications = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/api/notifications?limit=50`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setNotifications((json.data as any[]).map(mapRow));
          if (typeof json.unreadCount === "number") setUnreadCount(json.unreadCount);
        }
      }
    } catch (error) {
      if (error instanceof TypeError && error.message === "Failed to fetch") return;
      console.error("Error fetching notifications:", error);
    }
  }, [token]);

  const markAsRead = async (id: string) => {
    if (!token) return;
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    setUnreadCount((prev) => Math.max(0, prev - 1));
    try {
      await fetch(`${API_URL}/api/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    if (!token) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    try {
      await fetch(`${API_URL}/api/notifications/read-all`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  // Initial load
  useEffect(() => {
    if (!token) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    setLoading(true);
    fetchNotifications().finally(() => setLoading(false));
  }, [token, fetchNotifications]);

  // Realtime: subscribe to this user's channel and react to pushed rows.
  useEffect(() => {
    if (!userId) return;

    const channel = supabase.channel(`user:${userId}`);
    channel
      .on("broadcast", { event: "notification" }, (payload) => {
        const incoming = mapRow(payload.payload);
        setNotifications((prev) => {
          if (prev.some((n) => n.id === incoming.id)) return prev;
          return [incoming, ...prev].slice(0, 50);
        });
        if (!incoming.isRead) setUnreadCount((prev) => prev + 1);
        toast(incoming.title, { description: incoming.message });
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [userId]);

  return {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    refresh: fetchNotifications,
  };
};
