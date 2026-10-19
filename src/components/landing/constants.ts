// Plokitch landing — design tokens mapped from Loafly Framer template.
import { TEMPLATE_IMAGES } from "./templateAssets";
import {
  PLOKITCH_IMAGES,
  plokitchDishImage,
  plokitchFoodImage,
  plokitchKitchenImage,
  plokitchPortraitImage,
} from "./plokitchImages";
import {
  PRICE_PLACEHOLDER,
  PRICE_RANGE_PLACEHOLDER,
} from "@/components/landing/plokitchHomeSpec";

// Layout/spacing/typography values are literal from template audit.
// Brand hex only: #150702→Navy, #ff9b04→Gold, #642714→Teal, #fff6d9→Cream, #fecb7d→#D4B872.

export const BRAND = {
  navy: "#150702",
  navyDeep: "#150702",
  teal: "#642714",
  tealDark: "#642714",
  gold: "#ff9b04",
  goldDark: "#e88a00",
  goldTint: "#fecb7d",
  cream: "#fff6d9",
  white: "#FFFFFF",
  textDark: "#111111",
  textBlack: "#000000",
  textMutedLight: "rgba(255, 255, 255, 0.65)",
  textMutedDark: "#475569",
  dividerLight: "rgba(21, 7, 2, 0.15)",
  dividerDark: "rgba(255, 255, 255, 0.12)",
  inputBg: "rgba(255, 255, 255, 0.08)",
  inputBorder: "rgba(255, 255, 255, 0.08)",
  inputPlaceholder: "rgba(255, 255, 255, 0.45)",
  overlayScrim: "rgba(0, 0, 0, 0.25)",
} as const;

export const TEAL = BRAND.teal;
export const NAVY = BRAND.navy;
export const GOLD = BRAND.gold;
export const CREAM = BRAND.cream;

export const FONTS = {
  headline: "'Lilita One'",
  body: "'Inter'",
} as const;

/** Loafly breakpoints — exact from data-framer-hydrate-v2. */
export const BREAKPOINTS = {
  mobileMax: 809.98,
  tabletMin: 810,
  tabletMax: 1199.98,
  desktopMin: 1200,
} as const;

/** Typography presets — sizes in px per breakpoint. */
export const TYPE = {
  h1: { desktop: 72, tablet: 56, mobile: 38, weight: 400, lineHeight: "100%", letterSpacing: "-0.04em" },
  h2: { desktop: 56, tablet: 42, mobile: 32, weight: 400, lineHeight: "100%", letterSpacing: "-0.04em" },
  h3: { desktop: 32, tablet: 22, mobile: 22, weight: 400, lineHeight: "100%", letterSpacing: "-0.04em" },
  cardTitle: { desktop: 22, tablet: 19, mobile: 19, weight: 400, lineHeight: "120%", letterSpacing: "-0.04em" },
  navLink: { desktop: 18, tablet: 16, mobile: 16, weight: 400, lineHeight: "120%", letterSpacing: "-0.02em" },
  bodyMedium: { desktop: 20, tablet: 15, mobile: 15, weight: 500, lineHeight: "140%", letterSpacing: "-0.04em" },
  bodySemibold: { desktop: 20, tablet: 17, mobile: 17, weight: 600, lineHeight: "140%", letterSpacing: "-0.04em" },
  body: { desktop: 16, tablet: 16, mobile: 15, weight: 400, lineHeight: "140%", letterSpacing: "-0.04em" },
  caption: { desktop: 16, tablet: 15, mobile: 15, weight: 400, lineHeight: "110%", letterSpacing: "-0.04em" },
  input: { size: 14, weight: 400, lineHeight: "1.2em", letterSpacing: "0em" },
} as const;

/** Layout/spacing — literal px from template CSS. */
export const LAYOUT = {
  containerWidth: 1200,
  contentMax: 1040,
  contentMaxWide: 1080,
  navPaddingY: 26,
  navLinkGap: 28,
  navListPadding: "16px 24px",
  logoWidth: { desktop: 132, tablet: 128, mobile: 103 },
  heroMinHeight: "110vh",
  sectionGapLarge: 72,
  sectionGapMedium: 48,
  sectionGapSmall: 32,
  gridGap3: 16,
  gridGap4: 20,
  footerGap: 164,
  footerPadding: "160px 168px 266px",
  footerPaddingTablet: "120px 40px 190px",
  footerPaddingMobile: "80px 20px 40px",
  heroPaddingDesktop: "144px 80px 0",
  heroPaddingTablet: "100px 40px 0",
  heroPaddingMobile: "80px 20px 0",
  innerPagePadding: "120px 20px 60px",
  contactPadding: "100px 20px 40px",
  scrollBandPadding: "144px 0",
  cardPadding: "48px 40px 40px",
  cardOverlayPadding: "32px 0 30px",
  chipPadding: "6px 18px",
  btnPadding: "16px 24px",
  btnPaddingLarge: "20px 30px",
  btnWidthPrimary: 248,
  submitWidth: 110,
  submitHeight: 54,
  inputPadding: "18px 12px 18px 20px",
  newsletterWidth: 336,
  carouselTitleHeight: 98,
  carouselMainHeight: 490,
} as const;

/** Border radius — literal from template. */
export const RADIUS = {
  button: 50,
  card: 24,
  input: 8,
} as const;

/** Motion — from appearAnimationsContent JSON. Manual carousel only. */
export const MOTION = {
  revealInitialOpacity: 0.001,
  revealInitialY: 200,
  revealDuration: 1,
  revealBounce: 0,
  revealType: "spring" as const,
  hoverOpacityDuration: 0.4,
  hoverOpacityEase: "ease-out",
  pageFadeDuration: 0.25,
} as const;

/** Landing-only routes — no customer/vendor/rider/fleet app paths. */
export const ROUTES = {
  home: "/",
  category: "/category",
  menu: "/category",
  vendors: "/vendors",
  vendorProfile: (slug: string) => `/vendors/${slug}`,
  blog: "/blog",
  blogPost: (slug: string) => `/blog/${slug}`,
  verifyReceiptPath: "/verify/:receiptNumber",
  verifyReceipt: (receiptNumber: string) => `/verify/${receiptNumber}`,
  categoryFilter: (slug: string) => `/category?category=${encodeURIComponent(slug)}`,
  /** @deprecated use categoryFilter */
  menuCategory: (category: string) => `/category?category=${encodeURIComponent(category)}`,
  about: "/about",
  contact: "/contact",
  join: "/join",
  terms: "/terms",
  privacy: "/privacy",
  signIn: "/surveys",
  signUp: "/surveys",
  download: "/surveys",
} as const;

/** Plokitch WhatsApp/concierge line (E.164, no "+"). */
export const PLOKITCH_WHATSAPP = "2349138652813";
/** WhatsApp community group. */
export const COMMUNITY_WHATSAPP = "https://chat.whatsapp.com/HQhPuZcwVss3cTJQ0O3wJR";
/** Termii outbound sender number — pending, provided by Abdul. */
export const TERMII_NUMBER: string | null = null;

export const NAV_LINKS = [
  { label: "Home", to: ROUTES.home },
  { label: "Category", to: ROUTES.category },
  { label: "Kitchens", to: ROUTES.vendors },
  { label: "Blog", to: ROUTES.blog },
  { label: "About", to: ROUTES.about },
  { label: "Contact", to: ROUTES.contact },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: "Home", to: ROUTES.home },
  { label: "Category", to: ROUTES.category },
  { label: "Kitchens", to: ROUTES.vendors },
  { label: "Blog", to: ROUTES.blog },
  { label: "About", to: ROUTES.about },
  { label: "Contact", to: ROUTES.contact },
  { label: "Join Us", to: ROUTES.join },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms", to: ROUTES.terms },
  { label: "Privacy", to: ROUTES.privacy },
] as const;

export const MENU_CATEGORIES = [
  "Nigerian",
  "Grills",
  "Pastries",
  "Rice Dishes",
  "Snacks",
  "Drinks",
] as const;

export const BLOG_CATEGORIES = ["Customer Discovery", "Research", "Consumer Research", "Behind the Product"] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const MARQUEE_ITEMS = [
  "Nigerian",
  "Grills",
  "Pastries",
  "Rice Dishes",
  "Snacks",
  "Drinks",
] as const;

/** Local marketing photography — /public/images/plokitch/ */
export const unsplash = {
  hero: PLOKITCH_IMAGES.heroBackground,
  food: plokitchFoodImage,
  kitchen: plokitchKitchenImage,
  portrait: plokitchPortraitImage,
  dish: plokitchDishImage,
} as const;

/** Template-sourced images for landing (Loafly export assets). */
export const LANDING_IMAGES = TEMPLATE_IMAGES;

export type MenuItem = {
  id: string;
  name: string;
  vendor: string;
  category: MenuCategory;
  price: string;
  image: string;
};

export type VendorItem = {
  id: string;
  name: string;
  cuisine: string;
  category: MenuCategory;
  price: string;
  image: string;
};

export type VendorTestimonial = {
  quote: string;
  name: string;
  location: string;
  rating: number;
};

export type VendorProfile = {
  slug: string;
  id: string;
  name: string;
  cuisine: string;
  cuisineTypes: string[];
  category: MenuCategory;
  rating: number;
  ordersCompleted: number;
  dishes: string[];
  story: string[];
  image: string;
  location: string;
  priceRange: string;
  testimonials: VendorTestimonial[];
  whatsapp: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  image: string;
  body: string[];
};

export const FEATURED_DISHES: MenuItem[] = [
  { id: "d1", name: "Party Jollof Tray", vendor: "Mama Halima's Kitchen", category: "Nigerian", price: PRICE_PLACEHOLDER, image: LANDING_IMAGES.product1 },
  { id: "d2", name: "Mixed Suya Platter", vendor: "Gombe Grill House", category: "Grills", price: PRICE_PLACEHOLDER, image: LANDING_IMAGES.product2 },
  { id: "d3", name: "Tuwon Shinkafa", vendor: "Northern Pot Co.", category: "Nigerian", price: PRICE_PLACEHOLDER, image: LANDING_IMAGES.product3 },
  { id: "d4", name: "Meat Pie Box (6)", vendor: "Sweet Crumbs Patisserie", category: "Pastries", price: PRICE_PLACEHOLDER, image: LANDING_IMAGES.product4 },
  { id: "d5", name: "Fried Rice & Chicken", vendor: "City Bites Kitchen", category: "Rice Dishes", price: PRICE_PLACEHOLDER, image: LANDING_IMAGES.product1 },
];

/** Full menu listing — featured dishes plus additional placeholder items. */
export const MENU_ITEMS: MenuItem[] = [
  ...FEATURED_DISHES,
  { id: "d6", name: "Pepper Soup Bowl", vendor: "Mama Halima's Kitchen", category: "Nigerian", price: PRICE_PLACEHOLDER, image: unsplash.dish(6) },
  { id: "d7", name: "Grilled Fish & Plantain", vendor: "Gombe Grill House", category: "Grills", price: PRICE_PLACEHOLDER, image: unsplash.dish(7) },
  { id: "d8", name: "Birthday Cake (8-inch)", vendor: "Sweet Crumbs Patisserie", category: "Pastries", price: PRICE_PLACEHOLDER, image: unsplash.dish(8) },
  { id: "d9", name: "Jollof & Moi Moi Combo", vendor: "Rice Bowl Express", category: "Rice Dishes", price: PRICE_PLACEHOLDER, image: unsplash.dish(9) },
  { id: "d10", name: "Small Chops Platter", vendor: "Snack Street Gombe", category: "Snacks", price: PRICE_PLACEHOLDER, image: unsplash.dish(10) },
  { id: "d11", name: "Fresh Mango Smoothie", vendor: "Fresh Sip Co.", category: "Drinks", price: PRICE_PLACEHOLDER, image: unsplash.dish(11) },
  { id: "d12", name: "Masa & Miyan Taushe", vendor: "Halima's Hearth", category: "Nigerian", price: PRICE_PLACEHOLDER, image: unsplash.dish(12) },
];

export const VENDORS: VendorProfile[] = [
  {
    slug: "mama-halimas-kitchen",
    id: "v1",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Mama Halima's Kitchen",
    cuisine: "Northern Nigerian",
    cuisineTypes: ["Nigerian", "Northern Specials"],
    category: "Nigerian",
    rating: 4.9,
    ordersCompleted: 312,
    dishes: ["Party Jollof Tray", "Tuwon Shinkafa", "Pepper Soup Bowl", "Masa & Miyan Taushe"],
    story: [
      "Mama Halima has been cooking for Gombe families for over fifteen years — first from her compound in Jekadafari, then for weddings, naming ceremonies, and office lunch runs across the city.",
      "Her kitchen is known for honest portions, slow-cooked stews, and tuwon shinkafa that holds together without turning to paste. Every tray is prepared the morning of delivery.",
      "On Plokitch, Mama Halima was one of our first partner kitchens. She joined because she wanted customers outside her WhatsApp contacts to find her food without haggling over delivery arrangements.",
    ],
    image: PLOKITCH_IMAGES.vendorKitchen1,
    location: "Jekadafari, Gombe",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "The tuwon shinkafa arrived still warm and soft — just like home. I ordered again the same week.", name: "Fatima A.", location: "Gombe Central", rating: 5 },
      { quote: "Party jollof for twenty people, ready when we picked it up. No wahala at all.", name: "Yusuf B.", location: "Tal'udu", rating: 5 },
    ],
  },
  {
    slug: "gombe-grill-house",
    id: "v2",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Gombe Grill House",
    cuisine: "Grills & Suya",
    cuisineTypes: ["Grills", "Suya", "Barbecue"],
    category: "Grills",
    rating: 4.8,
    ordersCompleted: 248,
    dishes: ["Mixed Suya Platter", "Grilled Fish & Plantain", "Beef Skewers (10)", "Chicken Suya Wrap"],
    story: [
      "Hassan started grilling suya after Maghrib outside his shop in Gombe Central. Word spread fast — the spice blend, the charcoal heat, the pepper level you choose yourself.",
      "Gombe Grill House now runs a proper kitchen with fixed hours, but the suya still comes off the grill to order. No reheating, no shortcuts.",
      "Match days and Friday nights are busy. Order early on those days and Hassan will have your platter ready when you arrive — or agree delivery timing in the chat.",
    ],
    image: PLOKITCH_IMAGES.vendorKitchen2,
    location: "Gombe Central",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Best suya platter in Gombe — the pepper level was exactly what I asked for.", name: "Ibrahim S.", location: "Gombe", rating: 5 },
      { quote: "Grilled fish with plantain for the family. Everyone fought over the last piece.", name: "Amina K.", location: "Jekadafari", rating: 4 },
    ],
  },
  {
    slug: "sweet-crumbs-patisserie",
    id: "v3",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Sweet Crumbs Patisserie",
    cuisine: "Pastries & Cakes",
    cuisineTypes: ["Pastries", "Cakes", "Desserts"],
    category: "Pastries",
    rating: 4.9,
    ordersCompleted: 186,
    dishes: ["Meat Pie Box (6)", "Birthday Cake (8-inch)", "Puff Puff Tray", "Cupcake Dozen"],
    story: [
      "Aisha bakes from a small patisserie off the main road — meat pies with flaky crust, birthday cakes with buttercream that actually tastes like butter, and puff puff that stays crisp for an hour.",
      "She takes custom cake orders with three days' notice and keeps a daily menu of pies and small chops for walk-in and delivery customers.",
      "Sweet Crumbs joined Plokitch to reach birthday planners and office admins who need reliable pastry boxes without driving across town.",
    ],
    image: PLOKITCH_IMAGES.vendorPastry,
    location: "Gombe Central",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Ordered a birthday cake for my daughter — it looked exactly like the photo I sent and tasted even better.", name: "Hauwa K.", location: "Gombe", rating: 5 },
      { quote: "Meat pies for the office meeting. Gone in ten minutes.", name: "David M.", location: "GSTu", rating: 5 },
    ],
  },
  {
    slug: "rice-bowl-express",
    id: "v4",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Rice Bowl Express",
    cuisine: "Rice Dishes",
    cuisineTypes: ["Rice Dishes", "Nigerian", "Combo Meals"],
    category: "Rice Dishes",
    rating: 4.7,
    ordersCompleted: 204,
    dishes: ["Jollof & Moi Moi Combo", "Fried Rice & Chicken", "Coconut Rice Bowl", "White Rice & Stew"],
    story: [
      "Rice Bowl Express does one thing well: rice plates that travel. Jollof with smoky bottom, fried rice with visible vegetables, moi moi on the side when you want the full combo.",
      "The kitchen opens at 10 AM and runs through dinner service. Lunch rush is real — order before noon for the fastest turnaround.",
      "They keep prices straightforward so students and office workers can order daily without doing maths first.",
    ],
    image: PLOKITCH_IMAGES.vendorRice,
    location: "Tal'udu, Gombe",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Jollof and moi moi combo is my go-to lunch now. Always consistent.", name: "Aisha M.", location: "GSTu", rating: 5 },
      { quote: "Fried rice portion is generous. Good value for the price.", name: "Musa T.", location: "Gombe", rating: 4 },
    ],
  },
  {
    slug: "snack-street-gombe",
    id: "v5",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Snack Street Gombe",
    cuisine: "Snacks & Small Chops",
    cuisineTypes: ["Snacks", "Small Chops", "Finger Food"],
    category: "Snacks",
    rating: 4.6,
    ordersCompleted: 142,
    dishes: ["Small Chops Platter", "Spring Roll Box", "Samosa Pack", "Puff Puff & Chin Chin Mix"],
    story: [
      "Snack Street started as a weekend small-chops stand for events. Now they run a kitchen that supplies party trays, office snack boxes, and late-night munchies across Gombe.",
      "Everything is fried or baked fresh the day you order — no freezer stock sitting around from last week.",
      "Perfect for birthdays, bridal showers, and those evenings when you want something crunchy without leaving the house.",
    ],
    image: PLOKITCH_IMAGES.smallChops,
    location: "Jekadafari, Gombe",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Small chops platter for my sister's party — finished before the DJ even started.", name: "Zainab L.", location: "Gombe", rating: 5 },
      { quote: "Spring rolls still crispy when they arrived. Will order again.", name: "John P.", location: "Gombe Central", rating: 4 },
    ],
  },
  {
    slug: "fresh-sip-co",
    id: "v6",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Fresh Sip Co.",
    cuisine: "Drinks & Smoothies",
    cuisineTypes: ["Drinks", "Smoothies", "Fresh Juice"],
    category: "Drinks",
    rating: 4.8,
    ordersCompleted: 98,
    dishes: ["Fresh Mango Smoothie", "Watermelon Juice (1L)", "Mixed Fruit Punch", "Zobo & Chapman Combo"],
    story: [
      "Fresh Sip Co. blends fruit the same day — no syrup concentrates, no powdered mixes. Mango season means real mango. Off-season means they tell you what's available instead of faking it.",
      "They pair well with food orders from other Plokitch kitchens. Add a litre of zobo to your jollof tray and ask for both in one WhatsApp order.",
      "A small team, fast prep, and drinks that actually taste like the fruit on the label.",
    ],
    image: PLOKITCH_IMAGES.mangoSmoothie,
    location: "Gombe Central",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Mango smoothie tasted like fresh fruit, not ice and sugar.", name: "Blessing O.", location: "Gombe", rating: 5 },
      { quote: "Zobo and chapman combo saved our family gathering.", name: "Emmanuel R.", location: "Tal'udu", rating: 5 },
    ],
  },
  {
    slug: "halimas-hearth",
    id: "v7",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Halima's Hearth",
    cuisine: "Home Chef",
    cuisineTypes: ["Nigerian", "Home-style", "Northern"],
    category: "Nigerian",
    rating: 4.9,
    ordersCompleted: 167,
    dishes: ["Masa & Miyan Taushe", "Waina & Miyan Taushe", "Fura da Nono Bowl", "Groundnut Soup & Tuwo"],
    story: [
      "Halima cooks from home — literally. Her hearth is a compact kitchen where she prepares northern staples the way her mother taught her: masa with the right tang, miyan taushe with pumpkin leaves that still have colour.",
      "She keeps the menu small on purpose. What she lists is what she can cook well that day.",
      "Halima's Hearth is for customers who want home food, not restaurant food — the kind you'd get if your auntie sent a plate across the compound.",
    ],
    image: PLOKITCH_IMAGES.tuwoKuka,
    location: "North-Eastern University area",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Masa and miyan taushe reminded me of home in Maiduguri. Proper northern cooking.", name: "Khadija S.", location: "GSTu", rating: 5 },
      { quote: "Small menu but everything on it is excellent.", name: "Aliyu M.", location: "Gombe", rating: 5 },
    ],
  },
  {
    slug: "spice-route-kitchen",
    id: "v8",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Spice Route Kitchen",
    cuisine: "Continental Fusion",
    cuisineTypes: ["Grills", "Continental", "Fusion"],
    category: "Grills",
    rating: 4.7,
    ordersCompleted: 121,
    dishes: ["Grilled Steak Plate", "Shawarma Wrap", "Chicken Caesar Salad", "Pasta Alfredo"],
    story: [
      "Spice Route sits between Nigerian comfort and continental plates — grilled steak with local pepper rub, shawarma with house sauce, pasta that doesn't arrive glued together.",
      "The kitchen targets professionals and students who want something different from jollof and suya without paying Abuja hotel prices.",
      "Weekend brunch orders are popular. Steak and salad combos are best fresh — order ahead so they come off the grill just before you arrive.",
    ],
    image: PLOKITCH_IMAGES.grilledSteak,
    location: "Gombe Central",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [
      { quote: "Shawarma wrap was stuffed properly — not half empty like most places.", name: "Daniel E.", location: "Gombe", rating: 5 },
      { quote: "Grilled steak plate for date night at home. Surprisingly good.", name: "Sarah N.", location: "Jekadafari", rating: 4 },
    ],
  },
  {
    slug: "hajos-kitchen",
    id: "v9",
    whatsapp: PLOKITCH_WHATSAPP,
    name: "Hajo's Kitchen",
    cuisine: "Nigerian",
    cuisineTypes: ["Nigerian", "Rice Dishes", "Home Chef"],
    category: "Nigerian",
    rating: 5,
    ordersCompleted: 1,
    dishes: ["Jollof Rice with Egg", "Fried Rice & Chicken", "White Rice & Stew", "Jollof & Moi Moi Combo"],
    story: [
      "Hajo's Kitchen is a home kitchen in Gombe cooking jollof the way it is meant to travel — smoky rice, a boiled egg on every plate, and portions packed for takeaway rather than for a photo.",
      "Hajara takes bulk orders for offices, events, and family gatherings. Fifty plates is a normal afternoon for her, provided the order comes in early enough for the rice to cook properly.",
      "She is one of the kitchens taking orders through the Plokitch concierge on WhatsApp, with each order confirmed before the pots go on the fire.",
    ],
    image: PLOKITCH_IMAGES.jollofRice,
    location: "Gombe",
    priceRange: PRICE_RANGE_PLACEHOLDER,
    testimonials: [],
  },
];

/** @deprecated use VENDORS */
export const VENDOR_KITCHENS: VendorItem[] = VENDORS.map((v) => ({
  id: v.id,
  name: v.name,
  cuisine: v.cuisine,
  category: v.category,
  price: v.priceRange,
  image: v.image,
}));

const SURVEY_VENDOR_P1 = "https://tally.so/r/xXEv1J";
const SURVEY_VENDOR_P2 = "https://tally.so/r/obYQNX";
const SURVEY_CONSUMER = "https://tally.so/r/0Qzyr9";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-plokitch-with-the-community",
    category: "Customer Discovery",
    title: "We're Building Plokitch With the Community",
    excerpt:
      "Every great product starts by listening. Before writing code or launching features, we're talking directly with food businesses and consumers to understand the real challenges they face every day.",
    image: PLOKITCH_IMAGES.blogChefVendor,
    body: [
      "At Plokitch, we believe the best products are built from evidence, not assumptions. That's why before we write a single line of production code, we're investing heavily in customer discovery \u2014 speaking directly with the people who will use the platform every day.",
      "Customer discovery is helping us understand how food businesses grow, how customers discover new food options, what creates trust between vendors and diners, what makes ordering easier, and what problems deserve solving first.",
      "Every conversation, every survey response, and every piece of feedback directly influences our product decisions. We're not guessing what the market needs \u2014 we're asking.",
      "We have three surveys open right now. If you run a food business, take the Vendor Survey \u2013 Part 1 (https://tally.so/r/xXEv1J) and Part 2 (https://tally.so/r/obYQNX) to help us understand the challenges and opportunities food entrepreneurs face. If you order food, the Consumer Survey (https://tally.so/r/0Qzyr9) captures your experience and preferences.",
      "Your insights will help shape the first version of Plokitch \u2014 designed and built with real input from the Gombe community.",
    ],
  },
  {
    slug: "vendor-research-is-now-open",
    category: "Research",
    title: "Vendor Research is Now Open",
    excerpt:
      "We're inviting home cooks, caterers, restaurants, bakeries, dessert businesses, and food entrepreneurs to help shape Plokitch.",
    image: PLOKITCH_IMAGES.blogMarketResearch,
    body: [
      "Our vendor research is now live and consists of two parts, each designed to uncover different aspects of running a food business.",
      "Vendor Survey \u2013 Part 1 (https://tally.so/r/xXEv1J) focuses on the business journey, challenges, motivation, and recognition. We want to understand what drives food entrepreneurs and what obstacles they face.",
      "Vendor Survey \u2013 Part 2 (https://tally.so/r/obYQNX) goes deeper into growth, customer acquisition, trust, operations, and product validation. This survey is ideal for vendors who have completed Part 1 or want to contribute deeper business insights.",
      "Whether you're a home cook preparing meals from your kitchen, a caterer serving events, or a restaurant owner looking to grow, your perspective is invaluable. These surveys directly inform the tools and features we're building \u2014 from menu management to delivery logistics and customer communication.",
    ],
  },
  {
    slug: "help-us-understand-food-ordering-behaviour",
    category: "Consumer Research",
    title: "Help Us Understand Food Ordering Behaviour",
    excerpt:
      "We're also learning from the people who order food because building a marketplace means understanding both sides.",
    image: PLOKITCH_IMAGES.blogCustomer,
    body: [
      "A marketplace only works when both sides are understood. That's why our consumer research is just as important as our vendor research.",
      "We're speaking with people who order food regularly \u2014 and occasionally \u2014 to learn how they discover food businesses, what builds trust, why they choose one vendor over another, what frustrates them when ordering, and what features they'd love to see.",
      "Whether you order takeout every week or only for special occasions, your experiences matter. Take the Consumer Survey (https://tally.so/r/0Qzyr9) to share how you discover, choose, and order food. Every response helps us design an experience that makes discovering and ordering from local food businesses seamless and enjoyable.",
    ],
  },
  {
    slug: "why-customer-discovery-before-launch",
    category: "Behind the Product",
    title: "Why We're Doing Customer Discovery Before Launch",
    excerpt:
      "Good startups don't begin with solutions \u2014 they begin with understanding the problem.",
    image: PLOKITCH_IMAGES.blogResearch,
    body: [
      "It's tempting to jump straight into building. A feature list, a roadmap, a launch date \u2014 these feel like progress. But progress toward the wrong solution is just waste.",
      "That's why Plokitch is investing significant time in customer discovery before launch. Every insight gathered influences our product priorities, user experience decisions, vendor tools, consumer experience, and marketplace design.",
      "This process helps ensure the first version of Plokitch solves meaningful problems rather than simply adding features. We'd rather launch later with a product that truly serves its community than launch early with assumptions.",
      "Customer discovery isn't a box we tick before building. It's the foundation of everything we're creating. If you'd like to contribute, we have three surveys open: Vendor Survey \u2013 Part 1 (https://tally.so/r/xXEv1J), Vendor Survey \u2013 Part 2 (https://tally.so/r/obYQNX), and Consumer Survey (https://tally.so/r/0Qzyr9).",
    ],
  },
];

export const TESTIMONIALS = [
  { name: "Aisha M.", location: "Gombe Central", quote: "I finally found Mama Halima's tuwo on my phone. Ordered twice this week — food was hot and the vendor had it ready exactly on time.", rating: 5 },
  { name: "Ibrahim S.", location: "Tal'udu", quote: "No wahala at all. Ordered suya for the whole family on match day in one WhatsApp chat.", rating: 5 },
  { name: "Fatima A.", location: "Jekadafari", quote: "As a home chef, Plokitch put my kitchen in front of customers I couldn't reach on WhatsApp alone. Three new regulars in week one.", rating: 5 },
  { name: "Yusuf B.", location: "Gombe", quote: "Clean listings, real kitchens, real food. Ordering on WhatsApp and paying securely through Plokitch is exactly what we needed here.", rating: 5 },
] as const;

// Gombe delivery zones — used by JoinUs forms.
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
  "WhatsApp Ordering",
  "Press & Media",
  "Support",
  "Other",
] as const;

export const CONTACT_INFO = {
  email: "support@plokitch.app",
  location: "Gombe State, Nigeria",
  hours: "Support: Monday – Friday, 9:00 AM – 5:00 PM WAT",
} as const;

export const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";
