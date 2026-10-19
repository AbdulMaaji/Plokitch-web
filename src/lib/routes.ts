/** Central route paths for the landing-only Plokitch web site. */

export type AppRole = "customer" | "chef" | "vendor" | "rider" | "company_rider" | "admin" | "home_chef";

export function normalizeUserRole(role?: string | null): AppRole {
  switch (role) {
    case "chef":
    case "vendor":
    case "home_chef":
    case "kitchen_owner":
      return "chef";
    case "rider":
      return "rider";
    case "company_rider":
    case "fleet":
      return "company_rider";
    case "admin":
      return "admin";
    case "customer":
    default:
      return "customer";
  }
}

export function resolveUserRole(role?: string | null, fallbackPath?: string): AppRole {
  const normalized = normalizeUserRole(role);
  if (normalized !== "customer" || !fallbackPath) return normalized;

  if (fallbackPath.startsWith("/chef")) return "chef";
  if (fallbackPath.startsWith("/rider")) return "rider";
  if (fallbackPath.startsWith("/fleet")) return "company_rider";
  if (fallbackPath.startsWith("/admin")) return "admin";

  return "customer";
}

export function getDashboardPath(role?: string | null, fallbackPath?: string): string {
  switch (resolveUserRole(role, fallbackPath)) {
    case "chef":
      return "/chef";
    case "rider":
      return "/rider";
    case "company_rider":
      return "/fleet";
    default:
      return "/discover";
  }
}

export const ROUTES = {
  home: "/",
  download: "/surveys",
  surveyVendor1: "/surveys/vendor-part-1",
  surveyVendor2: "/surveys/vendor-part-2",
  surveyConsumer: "/surveys/consumer",
  join: "/join",
  contact: "/contact",
  about: "/about",
  category: "/category",
  vendors: "/vendors",
  blog: "/blog",
  terms: "/terms",
  privacy: "/privacy",
  acceptInvite: "/accept-invite",
  verifyReceiptPath: "/verify/:receiptNumber",
  verifyReceipt: (receiptNumber: string) => `/verify/${receiptNumber}`,
  login: "/auth/login",
  register: "/auth/register",
} as const;

/** Legacy web-app paths — redirect visitors to the Android app download page. */
export const OFFLINE_APP_PATH_PREFIXES = [
  "/signup",
  "/customer",
  "/explore",
  "/dishes",
  "/restaurants",
  "/dashboard",
] as const;

export const APK_URL =
  import.meta.env.VITE_APK_URL ||
  "https://github.com/Icedmist/plokitch-app/releases/latest/download/plokitch-app-release.apk";

export const APP_VERSION = import.meta.env.VITE_APP_VERSION || "1.0.0";
