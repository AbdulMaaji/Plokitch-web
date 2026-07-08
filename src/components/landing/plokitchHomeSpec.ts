/** Pixel-accurate Plokitch homepage content — single source of truth */

import { PLOKITCH_IMAGES } from "@/components/landing/plokitchImages";

export const PK_COLORS = {
  dark: "#150702",
  orange: "#ff9b04",
  cream: "#fff6d9",
  brown: "#642714",
  amber: "#fecb7d",
  divider: "#d0c6ae",
} as const;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Category", to: "/category" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
  { label: "Vendors", to: "/vendors" },
  { label: "About", to: "/about" },
] as const;

export const SITE_TAGLINE = "Discover. Order. Enjoy." as const;

export const HERO = {
  title: "Where Flavour Finds You",
  cta: "Get the App",
  ctaHref: "/download",
  images: [
    PLOKITCH_IMAGES.jollofRice,
    PLOKITCH_IMAGES.pancakes,
    PLOKITCH_IMAGES.grilledSteak,
    PLOKITCH_IMAGES.suyaSkewers,
    PLOKITCH_IMAGES.saladBowl,
    PLOKITCH_IMAGES.kebabPlatter,
    PLOKITCH_IMAGES.cookies,
  ],
} as const;

export const CATEGORY_SECTION = {
  badge: "CATEGORY",
  badgeRotation: -6,
  title: "Fresh Picks of the Season",
  categories: [
    { name: "Nigerian", image: PLOKITCH_IMAGES.chickenCurry, href: "/category?category=nigerian" },
    { name: "Grills", image: PLOKITCH_IMAGES.kebabPlatter, href: "/category?category=grills" },
    { name: "Pastries", image: PLOKITCH_IMAGES.cookies, href: "/category?category=pastries" },
    { name: "Rice Dishes", image: PLOKITCH_IMAGES.friedRice, href: "/category?category=rice" },
  ],
} as const;

export type ProductTheme = "brown" | "orange" | "dark";

export const PRODUCT_CARDS = [
  {
    name: "Jollof Rice",
    price: "₦1,500",
    image: PLOKITCH_IMAGES.jollofRice,
    href: "/category",
    theme: "brown" as ProductTheme,
  },
  {
    name: "Suya Platter",
    price: "₦2,000",
    image: PLOKITCH_IMAGES.suyaSkewers,
    href: "/category",
    theme: "orange" as ProductTheme,
  },
  {
    name: "Fried Chicken",
    price: "₦1,800",
    image: PLOKITCH_IMAGES.friedChicken,
    href: "/category",
    theme: "dark" as ProductTheme,
  },
] as const;

export const TESTIMONIAL_SECTION = {
  badge: "TESTIMONIAL",
  badgeRotation: -4,
  title: "Loved by Our Community",
  items: [
    {
      quote:
        "The food arrived hot and fresh — I could not believe how fast it got to my door in Gombe!",
      name: "Aisha M.",
      role: "Student, GSTu",
      image: PLOKITCH_IMAGES.portraitAisha,
    },
    {
      quote:
        "Plokitch is the reason I order in now instead of cooking when I am too tired after work.",
      name: "Ibrahim S.",
      role: "Civil Servant",
      image: PLOKITCH_IMAGES.portraitIbrahim,
    },
    {
      quote: "My vendor found new customers because of Plokitch. It changed my business.",
      name: "Hauwa K.",
      role: "Home Chef",
      image: PLOKITCH_IMAGES.portraitHauwa,
    },
  ],
} as const;

export const VENDORS_SECTION = {
  badge: "VENDORS",
  badgeRotation: -4,
  title: "Say Hello to Our Kitchens",
  items: [
    {
      name: "Mama Binta's Kitchen",
      role: "Nigerian",
      image: PLOKITCH_IMAGES.vendorKitchen1,
      href: "/vendors/mama-halimas-kitchen",
    },
    {
      name: "Hassan Grill House",
      role: "Grills",
      image: PLOKITCH_IMAGES.vendorKitchen2,
      href: "/vendors/gombe-grill-house",
    },
    {
      name: "Gombe Pastries",
      role: "Pastries",
      image: PLOKITCH_IMAGES.vendorPastry,
      href: "/vendors/sweet-crumbs-patisserie",
    },
    {
      name: "Rice & Stew Palace",
      role: "Rice Dishes",
      image: PLOKITCH_IMAGES.vendorRice,
      href: "/vendors/rice-bowl-express",
    },
  ],
} as const;

export const GALLERY_IMAGES = [
  {
    src: PLOKITCH_IMAGES.pancakes,
    alt: "Stack of pancakes with syrup",
    span: "pk-bento-lg",
  },
  {
    src: PLOKITCH_IMAGES.grilledSteak,
    alt: "Grilled steak with fresh greens",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.saladBowl,
    alt: "Colourful salad bowl with avocado",
    span: "pk-bento-tall",
  },
  {
    src: PLOKITCH_IMAGES.cookies,
    alt: "Freshly baked chocolate chip cookies",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.kebabPlatter,
    alt: "Grilled kebabs and roasted vegetables",
    span: "pk-bento-wide",
  },
  {
    src: PLOKITCH_IMAGES.chickenCurry,
    alt: "Spiced chicken curry in a bowl",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.jollofRice,
    alt: "Jollof rice with grilled chicken",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.friedChicken,
    alt: "Crispy fried chicken pieces",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.suyaSkewers,
    alt: "Suya skewers on a wooden board",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.breakfastSpread,
    alt: "Breakfast spread with eggs and toast",
    span: "pk-bento-wide",
  },
] as const;

export const ORDER_SECTION = {
  badge: "ORDER",
  badgeRotation: -4,
  title: "Time to Get Your Food!",
  formTitle: "Place Your Order",
  submitLabel: "Submit",
  fields: {
    name: "Your Name",
    phone: "Phone Number",
    email: "Email Address",
    message: "Delivery Address / Special Request",
  },
  infoTitle: "Delivery Zones",
  infoLines: ["Central — ₦700", "Inner Areas — ₦800", "Outer Areas — ₦1,000", "University Zone — ₦2,000"],
  hours: "Mon – Fri, 9:00 AM – 5:00 PM WAT",
  infoImage: PLOKITCH_IMAGES.kitchenScene,
} as const;

export const BLOG_SECTION = {
  badge: "BLOG",
  badgeRotation: -4,
  title: "Latest from Our Kitchen",
  posts: [
    {
      title: "5 Tips for Ordering Food in Gombe",
      slug: "5-tips-for-ordering-food-in-gombe",
      image: PLOKITCH_IMAGES.blogTips,
    },
    {
      title: "Launch Week Vendor Offers — Don't Miss Out",
      slug: "launch-week-vendor-offers",
      image: PLOKITCH_IMAGES.blogOffers,
    },
    {
      title: "The Story Behind Plokitch",
      slug: "the-story-behind-plokitch",
      image: PLOKITCH_IMAGES.blogStory,
    },
  ],
} as const;

export const NEWSLETTER_SECTION = {
  title: ["Be the First to", "Know What's Coming"],
  description:
    "Be the first to hear about new vendors, exclusive offers, launch updates, and more from Plokitch",
  placeholder: "Your email address",
  submitLabel: "Subscribe",
} as const;

export const FOOTER = {
  address: "Gombe State, Nigeria",
  email: "support@plokitch.app",
  mainLinks: [
    { label: "Home", to: "/" },
    { label: "Category", to: "/category" },
    { label: "Blog", to: "/blog" },
    { label: "Vendors", to: "/vendors" },
  ],
  otherLinks: [
    { label: "Get the App", to: "/download" },
    { label: "Contact", to: "/contact" },
    { label: "About", to: "/about" },
    { label: "Join Us", to: "/join" },
    { label: "Terms & Conditions", to: "/terms" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/plokitch" },
    { label: "X", href: "https://x.com/plokitch" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590660693142" },
    { label: "TikTok", href: "https://tiktok.com/@plokitch" },
  ],
  decorLeft: "/landing/loafly/footer_decor_left.png",
  decorRight: "/landing/loafly/footer_decor_right.png",
} as const;
