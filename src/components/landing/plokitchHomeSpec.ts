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

export const SITE_TAGLINE = "Where Flavour Finds You" as const;

/** Shown until real menu / delivery prices are published */
export const PRICE_PLACEHOLDER = "Prices coming soon in app" as const;
export const PRICE_RANGE_PLACEHOLDER = "Prices coming soon in app" as const;
export const DELIVERY_FEE_PLACEHOLDER = "Prices coming soon in app" as const;

export const HERO = {
  title: "Where Flavour Finds You",
  cta: "Take a Quick Survey",
  ctaHref: "/download",
  // Coverflow center = index 3. Face: new rice meal; sides: puff-puff + grilled wraps.
  images: [
    PLOKITCH_IMAGES.cupcakes,
    PLOKITCH_IMAGES.friedRice,
    PLOKITCH_IMAGES.puffPuffs,
    PLOKITCH_IMAGES.jollofRice,
    PLOKITCH_IMAGES.grilledWraps,
    PLOKITCH_IMAGES.kebabPlatter,
    PLOKITCH_IMAGES.smallChops,
  ],
} as const;

export const CATEGORY_SECTION = {
  badge: "CATEGORY",
  badgeRotation: -6,
  title: "What's Cooking in Gombe",
  categories: [
    { name: "Nigerian", image: PLOKITCH_IMAGES.jollofRice, href: "/category?category=nigerian" },
    { name: "Grills", image: PLOKITCH_IMAGES.kebabPlatter, href: "/category?category=grills" },
    { name: "Pastries", image: PLOKITCH_IMAGES.cookies, href: "/category?category=pastries" },
    { name: "Rice Dishes", image: PLOKITCH_IMAGES.friedRice, href: "/category?category=rice" },
  ],
} as const;

export type ProductTheme = "brown" | "orange" | "dark";

export const PRODUCT_CARDS = [
  {
    name: "Rice Meal Box",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.jollofRice,
    href: "/category",
    theme: "brown" as ProductTheme,
  },
  {
    name: "Shawarma",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.grilledWraps,
    href: "/category",
    theme: "orange" as ProductTheme,
  },
  {
    name: "Peppered Grill",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.kebabPlatter,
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
      image: PLOKITCH_IMAGES.jollofRice,
      href: "/vendors/mama-halimas-kitchen",
    },
    {
      name: "Coffee Haven",
      role: "Drinks",
      image: PLOKITCH_IMAGES.coffeeHaven,
      href: "/vendors/gombe-grill-house",
    },
    {
      name: "Gombe Pastries",
      role: "Pastries",
      image: PLOKITCH_IMAGES.cookies,
      href: "/vendors/sweet-crumbs-patisserie",
    },
    {
      name: "Chops & Grill",
      role: "Snacks",
      image: PLOKITCH_IMAGES.chopsPack,
      href: "/vendors/rice-bowl-express",
    },
  ],
} as const;

export const GALLERY_IMAGES = [
  {
    src: PLOKITCH_IMAGES.grilledWraps,
    alt: "Grilled wraps stacked on a plate",
    span: "pk-bento-lg",
  },
  {
    src: PLOKITCH_IMAGES.puffPuffs,
    alt: "Fresh puff-puffs in a pot",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.jollofRice,
    alt: "Rice and grilled chicken meal boxes with salad",
    span: "pk-bento-tall",
  },
  {
    src: PLOKITCH_IMAGES.cupcakes,
    alt: "Fresh plain cupcakes",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.kebabPlatter,
    alt: "Peppered grilled meat with onions",
    span: "pk-bento-wide",
  },
  {
    src: PLOKITCH_IMAGES.smallChops,
    alt: "Crispy samosa held up fresh from the box",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.friedRice,
    alt: "Rice meal pack ready for delivery",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.cookies,
    alt: "Frosted donuts with cookies and sprinkles",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.creamDonuts,
    alt: "Cream-filled sugar donuts",
    span: "pk-bento-sm",
  },
  {
    src: PLOKITCH_IMAGES.mangoSmoothie,
    alt: "Fresh juice bottles from a local vendor",
    span: "pk-bento-wide",
  },
] as const;

export const ORDER_SECTION = {
  badge: "ORDER",
  badgeRotation: -4,
  title: "Ready to Order?",
  formTitle: "Send a Request",
  submitLabel: "Submit",
  fields: {
    name: "Your Name",
    phone: "Phone Number",
    email: "Email Address",
    message: "What would you like / delivery notes",
  },
  infoTitle: "Delivery Zones",
  infoLines: [
    `Central — ${DELIVERY_FEE_PLACEHOLDER}`,
    `Inner Areas — ${DELIVERY_FEE_PLACEHOLDER}`,
    `Outer Areas — ${DELIVERY_FEE_PLACEHOLDER}`,
    `University Zone — ${DELIVERY_FEE_PLACEHOLDER}`,
  ],
  hours: "Orders in the app · Support Mon – Fri, 9:00 AM – 5:00 PM WAT",
  infoImage: PLOKITCH_IMAGES.kitchenScene,
} as const;

export const BLOG_SECTION = {
  badge: "BLOG",
  badgeRotation: -4,
  title: "Building in Public",
  posts: [
    {
      title: "We're Building Plokitch With the Community",
      slug: "building-plokitch-with-the-community",
      image: PLOKITCH_IMAGES.blogChefVendor,
    },
    {
      title: "Vendor Research is Now Open",
      slug: "vendor-research-is-now-open",
      image: PLOKITCH_IMAGES.blogMarketResearch,
    },
    {
      title: "Help Us Understand Food Ordering Behaviour",
      slug: "help-us-understand-food-ordering-behaviour",
      image: PLOKITCH_IMAGES.blogCustomer,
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
    { label: "Surveys", to: "/download" },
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
