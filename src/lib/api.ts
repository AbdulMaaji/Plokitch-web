/**
 * Plokitch API client — thin typed wrapper over the Fastify backend.
 * Authenticated endpoints use the Better Auth cookie (same-origin) via the
 * api.plokitch.app base URL. All calls return the backend's
 * `{ success, data, ... }` envelope.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";

function readStoredSessionToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem("plokitch_auth_session");
    if (!raw) return null;

    const session = JSON.parse(raw);
    return session?.session?.token || session?.token || null;
  } catch {
    return null;
  }
}

async function request<T = any>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const headers = new Headers(init.headers || {});
  if (!headers.has("Content-Type") && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const token = readStoredSessionToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers,
    ...init,
  });

  if (!res.ok) {
    let body: any = {};
    try {
      body = await res.json();
    } catch {
      body = {};
    }
    throw new ApiError(
      body?.error || body?.message || `Request failed (${res.status})`,
      res.status,
      body?.code
    );
  }
  return res.json();
}

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "chef" | "vendor" | "rider" | "admin" | "company_rider" | "home_chef";
  phone?: string | null;
  image?: string | null;
  address?: any;
  isActive?: boolean;
  vendorId?: string;
  vendor_id?: string;
  pushNotificationsEnabled?: boolean;
  marketingEmailsEnabled?: boolean;
  loginNotificationsEnabled?: boolean;
  createdAt?: string;
}

export interface VendorReview {
  id?: string;
  customerName?: string;
  author?: string;
  name?: string;
  rating?: number | string;
  comment?: string;
  review?: string;
  text?: string;
  createdAt?: string;
}

export interface VendorLocation {
  address?: string;
  city?: string;
  state?: string;
  lat?: number;
  lng?: number;
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  slug?: string | null;
  description?: string | null;
  cuisineType?: string | null;
  specialty?: string | null;
  tag?: string | null;
  imageUrl?: string | null;
  bannerUrl?: string | null;
  location?: VendorLocation | null;
  rating?: string;
  totalReviews?: number;
  commissionRate?: string;
  isActive?: boolean;
  isVerified?: boolean;
  autoDispatch?: boolean;
  deliveryTime?: string | null;
  minOrder?: string;
  totalOrders?: number;
  user?: { name?: string; image?: string | null };
  menuItems?: MenuItem[];
}

export interface MenuItem {
  id: string;
  vendorId: string;
  name: string;
  description?: string | null;
  price: string;
  category: "mains" | "sides" | "desserts" | "drinks" | "starters" | "specials" | string;
  imageUrl?: string | null;
  imageUrls?: string[];
  ingredients?: string[];
  prepTime?: string | null;
  tag?: string | null;
  rating?: string;
  isAvailable?: boolean;
  isFeatured?: boolean;
  isAddOn?: boolean;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  vendorId: string;
  riderId?: string | null;
  items: OrderItem[];
  totalAmount: string;
  deliveryFee?: string;
  status:
    | "pending"
    | "confirmed"
    | "preparing"
    | "ready"
    | "picking"
    | "delivering"
    | "completed"
    | "cancelled";
  deliveryAddress?: {
    street: string;
    city: string;
    state: string;
    instructions?: string;
    lat?: number;
    lng?: number;
  };
  notes?: string | null;
  paymentStatus?: string;
  isPriority?: boolean;
  createdAt?: string;
  deliveredAt?: string;
  customer?: User | null;
  vendor?: Vendor | null;
  rider?: User | null;
  riderName?: string | null;
  vendorName?: string;
}

export interface RiderProfile {
  id: string;
  userId: string;
  vehicleType?: string | null;
  plateNumber?: string | null;
  isAvailable?: boolean;
  isVerified?: boolean;
  isOnline?: boolean;
  lastSeenAt?: string | null;
  currentLocation?: { lat: number; lng: number } | null;
  totalDeliveries?: number;
  totalEarnings?: string;
  rating?: string;
  riderType?: "single" | "company";
  companyId?: string | null;
  applicationStatus?: string;
  user?: { name?: string; image?: string | null; email?: string; phone?: string };
}

export interface Company {
  id: string;
  userId: string;
  companyName: string;
  contactName?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  rcNumber?: string | null;
  fleetSize?: number | null;
  applicationStatus?: string;
}

export interface FleetRider {
  id: string;
  userId: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  vehicleType?: string | null;
  plateNumber?: string | null;
  isAvailable?: boolean;
  isVerified?: boolean;
  isOnline?: boolean;
  applicationStatus?: string;
  totalDeliveries?: number;
  rating?: string;
}

export interface WalletSummary {
  balance: number;
  totalEarned: number;
  thisWeek: number;
  currency: string;
}

export interface LedgerEntry {
  id: string;
  type: "credit" | "debit";
  category: string;
  amount: string;
  balanceAfter: string;
  orderId?: string | null;
  payoutId?: string | null;
  description?: string | null;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  body?: string | null;
  data?: any;
  orderId?: string | null;
  readAt?: string | null;
  createdAt: string;
}

// ──────────────────────────────────────────────────────────────
// Auth / role helpers
// ──────────────────────────────────────────────────────────────

export function roleLabel(role?: string): string {
  switch (role) {
    case "chef":
    case "vendor":
    case "home_chef":
      return "Kitchen";
    case "rider":
      return "Rider";
    case "company_rider":
    case "fleet":
      return "Fleet";
    case "admin":
      return "Admin";
    default:
      return "Customer";
  }
}

export function formatNaira(amount: number | string | undefined): string {
  const n = Number(amount ?? 0);
  return `₦${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

export function timeAgo(date?: string | null): string {
  if (!date) return "";
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// ──────────────────────────────────────────────────────────────
// Auth / Users
// ──────────────────────────────────────────────────────────────

export const api = {
  async me(): Promise<User> {
    const res = await request<{ success: boolean; data: User }>("/api/users/me");
    return res.data;
  },

  async updateMe(patch: Record<string, unknown>): Promise<User> {
    const res = await request<{ success: boolean; data: User }>("/api/users/me", {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    return res.data;
  },

  // ── Vendors ──────────────────────────────────────────────
  async listVendors(params?: { limit?: number; offset?: number; cuisine?: string }): Promise<Vendor[]> {
    const q = new URLSearchParams();
    if (params?.limit != null) q.set("limit", String(params.limit));
    if (params?.offset != null) q.set("offset", String(params.offset));
    if (params?.cuisine) q.set("cuisine", params.cuisine);
    const res = await request<{ success: boolean; data: Vendor[] }>(`/api/vendors?${q.toString()}`);
    return res.data;
  },

  async getVendor(idOrSlug: string): Promise<Vendor> {
    const res = await request<{ success: boolean; data: Vendor }>(`/api/vendors/${idOrSlug}`);
    return res.data;
  },

  async getVendorReviews(idOrSlug: string): Promise<VendorReview[]> {
    try {
      const res = await request<{ success: boolean; data: VendorReview[] }>(`/api/vendors/${idOrSlug}/reviews`);
      return res.data || [];
    } catch (error: any) {
      if (error?.status === 404) return [];
      throw error;
    }
  },

  async getMyVendor(): Promise<Vendor> {
    const res = await request<{ success: boolean; data: Vendor }>("/api/vendors/me");
    return res.data;
  },

  async createVendor(payload: any): Promise<Vendor> {
    const res = await request<{ success: boolean; data: Vendor }>("/api/vendors", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async updateVendor(id: string, patch: any): Promise<Vendor> {
    const res = await request<{ success: boolean; data: Vendor }>(`/api/vendors/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    return res.data;
  },

  async getMenu(id: string): Promise<MenuItem[]> {
    const res = await request<{ success: boolean; data: MenuItem[] }>(`/api/vendors/${id}/menu`);
    return res.data;
  },

  async createMenuItem(vendorId: string, payload: any): Promise<MenuItem> {
    const res = await request<{ success: boolean; data: MenuItem }>(`/api/vendors/${vendorId}/menu`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async updateMenuItem(vendorId: string, itemId: string, patch: any): Promise<MenuItem> {
    const res = await request<{ success: boolean; data: MenuItem }>(
      `/api/vendors/${vendorId}/menu/${itemId}`,
      { method: "PATCH", body: JSON.stringify(patch) }
    );
    return res.data;
  },

  async deleteMenuItem(vendorId: string, itemId: string): Promise<void> {
    await request(`/api/vendors/${vendorId}/menu/${itemId}`, { method: "DELETE" });
  },

  // ── Orders ────────────────────────────────────────────────
  async placeOrder(payload: {
    vendorId: string;
    items: OrderItem[];
    deliveryAddress: { street: string; city: string; state: string; instructions?: string };
    deliveryZone?: string;
    notes?: string;
    isPriority?: boolean;
  }): Promise<Order> {
    const res = await request<{ success: boolean; data: Order }>("/api/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async listOrders(params?: { status?: string; limit?: number; offset?: number }): Promise<Order[]> {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    if (params?.limit != null) q.set("limit", String(params.limit));
    if (params?.offset != null) q.set("offset", String(params.offset));
    const res = await request<{ success: boolean; data: Order[] }>(`/api/orders?${q.toString()}`);
    return res.data;
  },

  async getOrder(id: string): Promise<Order> {
    const res = await request<{ success: boolean; data: Order }>(`/api/orders/${id}`);
    return res.data;
  },

  async updateOrderStatus(
    id: string,
    status: Order["status"],
    riderId?: string
  ): Promise<Order> {
    const res = await request<{ success: boolean; data: Order }>(`/api/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, ...(riderId ? { riderId } : {}) }),
    });
    return res.data;
  },

  async availableOrders(): Promise<Order[]> {
    const res = await request<{ success: boolean; data: Order[] }>("/api/orders/available");
    return res.data;
  },

  // ── Riders ────────────────────────────────────────────────
  async getMyRiderProfile(): Promise<RiderProfile> {
    const res = await request<{ success: boolean; data: RiderProfile }>("/api/riders/me");
    return res.data;
  },

  async createRiderProfile(payload?: { vehicleType?: string; plateNumber?: string }): Promise<RiderProfile> {
    const res = await request<{ success: boolean; data: RiderProfile }>("/api/riders", {
      method: "POST",
      body: JSON.stringify(payload || {}),
    });
    return res.data;
  },

  async updateRider(patch: Partial<RiderProfile>): Promise<RiderProfile> {
    const res = await request<{ success: boolean; data: RiderProfile }>("/api/riders/me", {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    return res.data;
  },

  async ridersAvailable(): Promise<RiderProfile[]> {
    const res = await request<{ success: boolean; data: RiderProfile[] }>("/api/riders/available");
    return res.data;
  },

  // ── Fleet ─────────────────────────────────────────────────
  async getMyCompany(): Promise<Company> {
    const res = await request<{ success: boolean; data: Company }>("/api/fleet/me");
    return res.data;
  },

  async getFleetRiders(): Promise<{ company: Company; riders: FleetRider[] }> {
    const res = await request<{ success: boolean; data: { company: Company; riders: FleetRider[] } }>(
      "/api/fleet/riders"
    );
    return res.data;
  },

  async getFleetStats(): Promise<{
    totalRiders: number;
    onlineRiders: number;
    activeDeliveries: number;
    completedToday: number;
    fleetSize: number;
  }> {
    const res = await request<{ success: boolean; data: any }>("/api/fleet/stats");
    return res.data;
  },

  async getFleetOrders(): Promise<{ active: Order[]; available: Order[] }> {
    const res = await request<{ success: boolean; data: { active: any[]; available: any[] } }>(
      "/api/fleet/orders"
    );
    return res.data;
  },

  async assignFleetOrder(orderId: string, riderId: string): Promise<Order> {
    const res = await request<{ success: boolean; data: Order }>(
      `/api/fleet/orders/${orderId}/assign`,
      { method: "POST", body: JSON.stringify({ riderId }) }
    );
    return res.data;
  },

  async inviteFleetRider(email: string, name?: string): Promise<{ inviteLink: string; reused?: boolean }> {
    const res = await request<{ success: boolean; data: any }>("/api/fleet/riders/invite", {
      method: "POST",
      body: JSON.stringify({ email, name }),
    });
    return res.data;
  },

  // ── Wallet ────────────────────────────────────────────────
  async walletSummary(): Promise<WalletSummary> {
    const res = await request<{ success: boolean; data: WalletSummary }>("/api/wallet/me");
    return res.data;
  },

  async walletTransactions(): Promise<LedgerEntry[]> {
    const res = await request<{ success: boolean; data: LedgerEntry[] }>("/api/wallet/transactions");
    return res.data;
  },

  async banks(): Promise<{ name: string; code: string }[]> {
    const res = await request<{ success: boolean; data: any[] }>("/api/wallet/banks");
    return res.data;
  },

  async transferMethods(): Promise<any[]> {
    const res = await request<{ success: boolean; data: any[] }>("/api/wallet/transfer-methods");
    return res.data;
  },

  async addTransferMethod(payload: {
    bankName: string;
    bankCode: string;
    accountNumber: string;
    accountName?: string;
  }): Promise<any> {
    const res = await request<{ success: boolean; data: any }>("/api/wallet/transfer-methods", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async deleteTransferMethod(id: string): Promise<void> {
    await request(`/api/wallet/transfer-methods/${id}`, { method: "DELETE" });
  },

  async payouts(): Promise<any[]> {
    const res = await request<{ success: boolean; data: any[] }>("/api/wallet/payouts");
    return res.data;
  },

  async requestPayout(amount: number, transferRecipientId?: string): Promise<any> {
    const res = await request<{ success: boolean; data: any }>("/api/wallet/payouts", {
      method: "POST",
      body: JSON.stringify({ amount, ...(transferRecipientId ? { transferRecipientId } : {}) }),
    });
    return res.data;
  },

  // ── Notifications ─────────────────────────────────────────
  async notifications(limit = 30, unread?: boolean): Promise<{ data: Notification[]; unreadCount: number }> {
    const q = `limit=${limit}${unread ? "&unread=true" : ""}`;
    const res = await request<{ success: boolean; data: Notification[]; unreadCount: number }>(
      `/api/notifications?${q}`
    );
    return { data: res.data, unreadCount: res.unreadCount ?? 0 };
  },

  async markNotificationRead(id: string): Promise<void> {
    await request(`/api/notifications/${id}/read`, { method: "PATCH" });
  },

  async markAllNotificationsRead(): Promise<void> {
    await request("/api/notifications/read-all", { method: "POST" });
  },

  // ── Favorites ─────────────────────────────────────────────
  async favorites(): Promise<Vendor[]> {
    const res = await request<{ success: boolean; data: Vendor[] }>("/api/favorites");
    return res.data;
  },

  async toggleFavorite(vendorId: string): Promise<{ favorited: boolean }> {
    const res = await request<{ success: boolean; favorited: boolean }>(
      `/api/favorites/${vendorId}`,
      { method: "POST" }
    );
    return { favorited: res.favorited };
  },

  // ── Applications ──────────────────────────────────────────
  async applyVendor(payload: any): Promise<{ message: string }> {
    const res = await request<{ success: boolean; message: string }>("/api/apply/vendor", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { message: res.message };
  },

  async applyRider(payload: any): Promise<{ message: string }> {
    const res = await request<{ success: boolean; message: string }>("/api/apply/rider", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { message: res.message };
  },

  async applyFleet(payload: any): Promise<{ message: string }> {
    const res = await request<{ success: boolean; message: string }>("/api/apply/fleet", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { message: res.message };
  },

  // ── Invite (operator onboarding) ──────────────────────────
  async verifyInvite(token: string): Promise<{ email: string; role: string }> {
    const url = new URL(`${API_URL}/api/auth/verify-invite`);
    url.searchParams.set("token", token);
    const res = await request<{ success: boolean; email: string; role: string }>(url.pathname + url.search);
    return { email: res.email, role: res.role };
  },

  async acceptInvite(payload: { token: string; name: string; password: string }): Promise<any> {
    const res = await request<{ success: boolean; role: string; redirectTo?: string }>(
      "/api/auth/accept-invite",
      { method: "POST", body: JSON.stringify(payload) }
    );
    return res;
  },

  // ── Location ──────────────────────────────────────────────
  async orderLocation(orderId: string): Promise<any> {
    const res = await request<{ success: boolean; data: any }>(`/api/location/order/${orderId}`);
    return res.data;
  },

  async pingRiderLocation(lat: number, lng: number): Promise<void> {
    await request("/api/location/rider/ping", {
      method: "POST",
      body: JSON.stringify({ lat, lng }),
    });
  },
};

export default api;
