/** Central route paths for the landing-only Plokitch web site. */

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
} as const;

/** Legacy web-app paths — redirect visitors to the Android app download page. */
export const OFFLINE_APP_PATH_PREFIXES = [
  "/auth",
  "/signup",
  "/discover",
  "/customer",
  "/explore",
  "/dishes",
  "/restaurants",
  "/chef",
  "/rider",
  "/fleet",
  "/admin",
  "/dashboard",
] as const;

export const APK_URL =
  import.meta.env.VITE_APK_URL ||
  "https://github.com/Icedmist/plokitch-app/releases/latest/download/plokitch-app-release.apk";

export const APP_VERSION = import.meta.env.VITE_APP_VERSION || "1.0.0";
