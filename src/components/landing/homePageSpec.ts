/**
 * Phase 1 — Loafly homepage extraction spec (single source of truth).
 * Values taken directly from loafly.framer.website/index.html SSR markup.
 * Uses exact Loafly copy + assets for extraction review before brand swap.
 */

import { TEMPLATE_IMAGES } from "./templateAssets";

/** Exact Loafly palette for Phase 1 parity review */
export const LOAFLY_COLORS = {
  navy: "#150702",
  gold: "#ff9b04",
  cream: "#fff6d9",
  goldBand: "#fecb7d",
  brown: "#642714",
  divider: "#835243",
  white: "#ffffff",
  footerText: "#e3d8d5",
} as const;

/** Main section order from `<main>` SSR */
export const HOME_SECTIONS = [
  "Hero Section",
  "Category",
  "Testimonial",
  "Bakers",
  "Foods",
  "Schedule",
  "Blog",
] as const;

export const HERO = {
  /** Single h1 in template — 136px Lilita One, not split lines */
  title: "Where Crumbs Become Art",
  cta: "Explore Our Items",
  ctaHref: "/menu",
  backgroundImage: TEMPLATE_IMAGES.heroBackground,
  minHeight: "110vh",
} as const;

export const CATEGORY_SECTION = {
  badge: "CATEGORY",
  badgeRotation: -22,
  titleLines: ["Fresh Picks", "of the Season"] as [string, string],
  padding: "144px 80px 0",
  categories: [
    { name: "Pastries", image: TEMPLATE_IMAGES.categoryPastries, href: "/menu?category=pastries" },
    { name: "Cakes", image: TEMPLATE_IMAGES.categoryCakes, href: "/menu?category=cakes" },
    { name: "Cookies", image: TEMPLATE_IMAGES.categoryCookies, href: "/menu?category=cookies" },
    { name: "Breads", image: TEMPLATE_IMAGES.categoryBreads, href: "/menu?category=breads" },
  ],
} as const;

export const PRODUCT_CARDS = [
  {
    name: "Sourdough",
    price: "$24.90",
    image: TEMPLATE_IMAGES.productSourdough,
    href: "/menu",
    theme: "sourdough" as const,
  },
  {
    name: "Baguettes",
    price: "$29.90",
    image: TEMPLATE_IMAGES.productBaguettes,
    href: "/menu",
    theme: "baguettes" as const,
  },
  {
    name: "Multigrain",
    price: "$19.90",
    image: TEMPLATE_IMAGES.productMultigrain,
    href: "/menu",
    theme: "multigrain" as const,
  },
] as const;

export const TESTIMONIAL_SECTION = {
  badge: "TESTIMONIAL",
  badgeRotation: -20,
  titleLines: ["Loved by Our", "Community"] as [string, string],
  items: [
    {
      quote:
        "The sourdough here is unbeatable — perfectly crispon the outside and soft on the inside. It's become a weekend must-have at our home!",
      name: "Steven Smith",
      role: "Operations Lead @ Boldware Inc",
      image: TEMPLATE_IMAGES.testimonial1,
    },
    {
      quote:
        "Every bite of this sourdough reminds me of artisan bakeries in Europe. It's crusty, tender, and deeply flavorful. Truly unmatched around here!",
      name: "Michael Turner",
      role: "Senior Manager @ Lumora Solutions",
      image: TEMPLATE_IMAGES.testimonial2,
    },
    {
      quote:
        "Can't get enough of this sourdough! The texture is perfect, and the flavor has that classic tang we love. Toasted or plain — it's amazing.",
      name: "Ryan Mitchell",
      role: "Ops Strategist @ Vistalynx",
      image: TEMPLATE_IMAGES.testimonial3,
    },
    {
      quote:
        "One bite of this sourdough and I'm back in a European bakery — crisp crust, soft center, deep flavor. Nothing nearby compares",
      name: "Jason Reed",
      role: "Process Lead @ Quantevo",
      image: TEMPLATE_IMAGES.testimonial4,
    },
  ],
} as const;

export const BAKERS_SECTION = {
  badge: "BAKERS",
  badgeRotation: -20,
  titleLines: ["Say Hello to", "Our Dough Pros"] as [string, string],
  items: [
    {
      name: "Liam Carter",
      role: "Head Artisan Baker",
      image: TEMPLATE_IMAGES.bakerLiam,
      href: "/vendors",
    },
    {
      name: "Noah Bennett",
      role: "Pastry & Sourdough",
      image: TEMPLATE_IMAGES.bakerNoah,
      href: "/vendors",
    },
    {
      name: "Ethan Delgado",
      role: "French Bread Expert",
      image: TEMPLATE_IMAGES.bakerEthan,
      href: "/vendors",
    },
    {
      name: "Mateo Alvarez",
      role: "Cake Artist & Decorator",
      image: TEMPLATE_IMAGES.bakerMateo,
      href: "/vendors",
    },
  ],
} as const;

/** Foods section — peach band with scalloped edges + masonry grid */
export const FOODS_SECTION = {
  background: LOAFLY_COLORS.goldBand,
  waveTop: TEMPLATE_IMAGES.waveShape1,
  waveBottom: TEMPLATE_IMAGES.waveShape2,
  /** Masonry grid — 6 images in 3 columns (template layout) */
  gridImages: [
    { src: TEMPLATE_IMAGES.foodTicker2, span: "landing-foods-span-short" },
    { src: TEMPLATE_IMAGES.foodTicker3, span: "landing-foods-span-tall" },
    { src: TEMPLATE_IMAGES.foodTicker1, span: "landing-foods-span-short" },
    { src: TEMPLATE_IMAGES.foodTicker4, span: "landing-foods-span-tall" },
    { src: TEMPLATE_IMAGES.foodTicker5, span: "landing-foods-span-short" },
    { src: TEMPLATE_IMAGES.foodTicker6, span: "landing-foods-span-short" },
  ],
  /** @deprecated horizontal ticker */
  tickerImages: [
    TEMPLATE_IMAGES.foodTicker1,
    TEMPLATE_IMAGES.foodTicker2,
    TEMPLATE_IMAGES.foodTicker3,
    TEMPLATE_IMAGES.foodTicker4,
    TEMPLATE_IMAGES.foodTicker5,
    TEMPLATE_IMAGES.foodTicker6,
    TEMPLATE_IMAGES.foodTicker7,
    TEMPLATE_IMAGES.foodTicker8,
    TEMPLATE_IMAGES.foodTicker9,
  ],
} as const;

export const SCHEDULE_SECTION = {
  badge: "SCHEDULE",
  badgeRotation: -20,
  titleLines: ["Time to", "Get Your Treats!"] as [string, string],
  formTitle: "Book Your Table",
  formFields: [
    { name: "Name", type: "text", placeholder: "Your Name", required: true },
    { name: "Phone Number", type: "tel", placeholder: "Phone Number", required: false },
    { name: "Email Address", type: "email", placeholder: "Email Address", required: true },
    { name: "Date", type: "date", placeholder: "Email Address", required: true },
    { name: "Time", type: "time", placeholder: "Email Address", required: false },
  ],
  submitLabel: "Submit",
  hoursTitle: "Opening Hours",
  hoursDay: "Monday - Friday",
  hoursTime: "9:00 AM - 5:00 PM",
  hoursImage: TEMPLATE_IMAGES.scheduleBg,
} as const;

export const BLOG_SECTION = {
  badge: "BLOGS",
  badgeRotation: -20,
  titleLines: ["Latest from", "Our Kitchen"] as [string, string],
  posts: [
    {
      title: "5 Expert Tips for Baking the Perfect Sourdough at Home",
      slug: "5-expert-tips-for-baking-the-perfect-sourdough-at-home",
      image: TEMPLATE_IMAGES.blog1,
      cta: "View Details",
    },
    {
      title: "Summer Flavors Are Here Try Our Berry Tart Collection",
      slug: "summer-flavors-are-here-try-our-berry-tart-collection",
      image: TEMPLATE_IMAGES.blog2,
      cta: "View Details",
    },
    {
      title: "The Story Behind Our Signature Almond Croissant",
      slug: "the-story-behind-our-signature-almond-croissant",
      image: TEMPLATE_IMAGES.blog3,
      cta: "View Details",
    },
  ],
} as const;

export const NEWSLETTER_SECTION = {
  titleLines: ["Be the First to", "Know What's Baking"] as [string, string],
  description: [
    "Be the first to hear about fresh bakes, exclusive offers, seasonal",
    "specials, behind-the-scenes stories, and so much more",
  ] as [string, string],
  placeholder: "Your email address",
  submitLabel: "Submit",
} as const;

/** Template nav — exact labels from Loafly hero nav */
export const LOAFLY_NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Category", to: "/menu" },
  { label: "Shop", to: "/menu" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
  { label: "Bakers", to: "/vendors" },
] as const;

export const LOAFLY_FOOTER = {
  address: ["184 Willow Lane", "Rosewood, CA 90214, US"],
  mainLinks: ["Home", "Category", "Shop", "Blog", "Contact", "Bakers"],
  copyright: "Copyright ©Loafly, All rights reserved",
  backgroundImage: TEMPLATE_IMAGES.footerBg,
} as const;
