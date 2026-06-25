// Shared brand + content constants for the public Plokitch landing site.

export const BRAND = {
  navy: "#0D1B2A",
  navyDeep: "#091320",
  teal: "#1B6B72",
  tealDark: "#155257",
  gold: "#B8962E",
  goldDark: "#9c7e26",
  cream: "#FAF6EC",
  creamSoft: "#F5F1E6",
} as const;

// Gombe delivery zones with fixed pricing (NGN).
export const DELIVERY_ZONES = [
  { name: "Central Areas", fee: 700 },
  { name: "Inner Suburbs", fee: 800 },
  { name: "Outer Areas", fee: 1000 },
  { name: "Extended Zones", fee: 1200 },
  { name: "North-Eastern University", fee: 2000 },
] as const;

export const CUISINE_TYPES = [
  "Nigerian",
  "Continental",
  "Shawarma",
  "Pastries",
  "Grills",
  "Other",
] as const;

export const CONTACT_SUBJECTS = [
  "General Inquiry",
  "Vendor Partnership",
  "Rider / Delivery",
  "Press & Media",
  "Support",
  "Other",
] as const;

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
