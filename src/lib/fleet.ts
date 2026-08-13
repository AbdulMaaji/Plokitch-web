/**
 * Fleet (delivery company) API client. The authenticated user is the fleet
 * operator (role "company_rider"). All calls are bearer-authenticated.
 */

const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";

export interface FleetCompany {
  id: string;
  companyName: string;
  contactName: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  rcNumber: string | null;
  fleetSize: number | null;
  applicationStatus: string;
  createdAt: string;
}

export interface FleetRider {
  id: string;
  userId: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  vehicleType: string | null;
  plateNumber: string | null;
  isAvailable: boolean;
  isVerified: boolean;
  applicationStatus: string;
  lastSeenAt: string | null;
  currentLocation: { lat: number; lng: number } | null;
  totalDeliveries: number | null;
  rating: string | null;
  createdAt: string;
  isOnline: boolean;
}

export interface FleetStats {
  totalRiders: number;
  onlineRiders: number;
  activeDeliveries: number;
  completedToday: number;
  fleetSize: number;
}

export interface FleetOrderAddress {
  street: string;
  city: string;
  state: string;
  instructions?: string;
  lat?: number;
  lng?: number;
}

export interface FleetActiveOrder {
  id: string;
  status: string;
  totalAmount: string;
  deliveryFee: string | null;
  riderId: string | null;
  riderName: string | null;
  deliveryAddress: FleetOrderAddress | null;
  vendorName: string | null;
  createdAt: string;
}

export interface FleetAvailableOrder {
  id: string;
  status: string;
  totalAmount: string;
  deliveryFee: string | null;
  deliveryAddress: FleetOrderAddress | null;
  vendorName: string | null;
  createdAt: string;
}

async function fleetFetch<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/api/fleet${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error || `Request failed (${res.status})`);
  }
  return json.data ?? json;
}

export const fleetApi = {
  getMe: (token: string) => fleetFetch<FleetCompany>("/me", token),

  getRiders: (token: string) =>
    fleetFetch<{ company: FleetCompany; riders: FleetRider[] }>("/riders", token),

  getStats: (token: string) => fleetFetch<FleetStats>("/stats", token),

  getOrders: (token: string) =>
    fleetFetch<{ active: FleetActiveOrder[]; available: FleetAvailableOrder[] }>("/orders", token),

  assignOrder: (token: string, orderId: string, riderId: string) =>
    fleetFetch(`/orders/${orderId}/assign`, token, {
      method: "POST",
      body: JSON.stringify({ riderId }),
    }),

  inviteRider: (token: string, email: string, name?: string) =>
    fleetFetch<{ inviteLink: string; expiresAt: string; reused?: boolean }>("/riders/invite", token, {
      method: "POST",
      body: JSON.stringify({ email, name }),
    }),
};
