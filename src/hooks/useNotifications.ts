import { useState, useEffect, useCallback, useRef } from "react";
import { useSession } from "@/lib/auth-client";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  entityType?: string;
  entityId?: string;
  createdAt: string;
}

export const useNotifications = () => {
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchNotifications = useCallback(async () => {
    if (!session?.session?.token) return;

    try {
      const headers = {
        Authorization: `Bearer ${session.session.token}`,
      };

      // Fetch notifications list
      const listRes = await fetch(`${API_URL}/api/notifications?limit=50`, { headers });
      if (listRes.ok) {
        const listData = await listRes.json();
        if (listData.success) {
          setNotifications(listData.data);
        }
      }

      // Fetch unread count
      const countRes = await fetch(`${API_URL}/api/notifications/unread-count`, { headers });
      if (countRes.ok) {
        const countData = await countRes.json();
        if (countData.success) {
          setUnreadCount(countData.data.count);
        }
      }
    } catch (error) {
      // Quietly ignore typical local fetch errors in dev
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        return;
      }
      console.error("Error fetching notifications:", error);
    }
  }, [session?.session?.token]);

  const markAsRead = async (id: string) => {
    if (!session?.session?.token) return;

    try {
      const res = await fetch(`${API_URL}/api/notifications/${id}/read`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${session.session.token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          // Update local state instantly
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
          );
          setUnreadCount((prev) => Math.max(0, prev - 1));
        }
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    if (!session?.session?.token) return;

    try {
      const res = await fetch(`${API_URL}/api/notifications/read-all`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.session.token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          // Update local state instantly
          setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
          setUnreadCount(0);
        }
      }
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  useEffect(() => {
    if (!session?.session?.token) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    setLoading(true);
    fetchNotifications().finally(() => setLoading(false));

    // Poll every 30 seconds
    pollIntervalRef.current = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [session?.session?.token, fetchNotifications]);

  return {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    refresh: fetchNotifications,
  };
};
