/** Plokitch Category+Shop page — Loafly category.html + shop.html hybrid */

import { PLOKITCH_IMAGES } from "@/components/landing/plokitchImages";
import { PRICE_PLACEHOLDER } from "@/components/landing/plokitchHomeSpec";

export const CATEGORY_PAGE = {
  title: "Category",
  newsletter: {
    title: ["Be the First to", "Know What's Coming"],
    description:
      "Be the first to hear about new vendors, exclusive offers, seasonal specials, behind-the-scenes stories, and so much more",
    placeholder: "Your email address",
    submitLabel: "Subscribe",
  },
} as const;

export type CategorySlug =
  | "nigerian"
  | "grills"
  | "pastries"
  | "rice"
  | "snacks"
  | "drinks"
  | "soups"
  | "shawarma"
  | "seasonal";

export type CategoryCard = {
  name: string;
  slug: CategorySlug;
  image: string;
};

export const CATEGORY_CARDS: CategoryCard[] = [
  { name: "Nigerian", slug: "nigerian", image: PLOKITCH_IMAGES.jollofRice },
  { name: "Grills", slug: "grills", image: PLOKITCH_IMAGES.kebabPlatter },
  { name: "Pastries", slug: "pastries", image: PLOKITCH_IMAGES.cookies },
  { name: "Rice Dishes", slug: "rice", image: PLOKITCH_IMAGES.friedRice },
  { name: "Snacks", slug: "snacks", image: PLOKITCH_IMAGES.smallChops },
  { name: "Drinks", slug: "drinks", image: PLOKITCH_IMAGES.mangoSmoothie },
  { name: "Soups & Stews", slug: "soups", image: PLOKITCH_IMAGES.pepperSoup },
  { name: "Shawarma", slug: "shawarma", image: PLOKITCH_IMAGES.shawarma },
  { name: "Seasonal", slug: "seasonal", image: PLOKITCH_IMAGES.creamDonuts },
];

export type ShopProduct = {
  id: string;
  name: string;
  price: string;
  image: string;
  category: CategorySlug;
  rating: string;
  reviewCount: number;
  description: string;
  ingredients: string[];
};

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "jollof-rice",
    name: "Rice Meal Box",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.jollofRice,
    category: "nigerian",
    rating: "4.9",
    reviewCount: 186,
    description:
      "Seasoned rice with grilled chicken and a fresh salad side — packed in meal boxes, ready for pickup or delivery arranged with your vendor.",
    ingredients: ["Rice", "Grilled chicken", "Salad", "Sauce", "Seasoning"],
  },
  {
    id: "tuwon-shinkafa",
    name: "Tuwon Shinkafa",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.tuwoKuka,
    category: "nigerian",
    rating: "4.8",
    reviewCount: 94,
    description:
      "Soft tuwon shinkafa — smooth rice swallow prepared the Northern way, ready to pair with your favourite soup or stew.",
    ingredients: ["Rice", "Water", "Salt"],
  },
  {
    id: "pepper-soup",
    name: "Pepper Soup",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.pepperSoup,
    category: "soups",
    rating: "4.7",
    reviewCount: 112,
    description:
      "A warming bowl of spicy pepper soup with tender goat meat — perfect for rainy evenings in Gombe. Bold heat, clean broth, no shortcuts.",
    ingredients: ["Goat meat", "Pepper soup spice", "Scent leaf", "Ginger", "Garlic", "Onions"],
  },
  {
    id: "suya-platter",
    name: "Peppered Grill",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.kebabPlatter,
    category: "grills",
    rating: "4.9",
    reviewCount: 240,
    description:
      "Charcoal-grilled chicken smothered in pepper sauce with onions and peppers — hot, juicy, and made for sharing.",
    ingredients: ["Chicken", "Pepper sauce", "Onions", "Scotch bonnet", "Vegetable oil", "Spices"],
  },
  {
    id: "grilled-fish",
    name: "Grilled Fish",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.grilledFish,
    category: "grills",
    rating: "4.6",
    reviewCount: 78,
    description:
      "Whole tilapia marinated in pepper sauce and grilled over open flame until the skin is crisp and the flesh flakes clean.",
    ingredients: ["Tilapia", "Pepper mix", "Lemon", "Garlic", "Ginger", "Vegetable oil"],
  },
  {
    id: "meat-pie-box",
    name: "Donut Box",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.cookies,
    category: "pastries",
    rating: "4.8",
    reviewCount: 156,
    description:
      "A box of frosted donuts topped with cookies, biscuits, and sprinkles — baked fresh and ready to share.",
    ingredients: ["Flour", "Sugar", "Butter", "Cream frosting", "Cookies", "Sprinkles"],
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.friedRice,
    category: "rice",
    rating: "4.7",
    reviewCount: 132,
    description:
      "Colourful Nigerian-style fried rice with mixed vegetables, liver, and prawns — lightly seasoned and wok-tossed to order.",
    ingredients: ["Rice", "Mixed vegetables", "Liver", "Prawns", "Soy sauce", "Curry", "Thyme"],
  },
  {
    id: "small-chops",
    name: "Small Chops",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.smallChops,
    category: "snacks",
    rating: "4.8",
    reviewCount: 201,
    description:
      "A party platter of spring rolls, puff puff, samosa, and chicken kebab — the go-to order for gatherings in Gombe.",
    ingredients: ["Spring rolls", "Puff puff", "Samosa", "Chicken", "Flour", "Spices"],
  },
  {
    id: "mango-smoothie",
    name: "Fresh Juice",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.mangoSmoothie,
    category: "drinks",
    rating: "4.5",
    reviewCount: 67,
    description:
      "Cold-pressed fruit juice bottled fresh by local vendors — no added sugar, just real fruit flavour.",
    ingredients: ["Fresh fruit", "Water", "Ice"],
  },
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.shawarma,
    category: "shawarma",
    rating: "4.7",
    reviewCount: 189,
    description:
      "Spiced chicken strips wrapped in warm flatbread with cabbage, pickles, and garlic sauce — a Gombe street-food favourite.",
    ingredients: ["Chicken breast", "Flatbread", "Cabbage", "Pickles", "Garlic sauce", "Shawarma spice"],
  },
  {
    id: "fried-chicken",
    name: "Peppered Chicken",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.friedChicken,
    category: "seasonal",
    rating: "4.8",
    reviewCount: 145,
    description:
      "Grilled chicken pieces tossed in rich pepper sauce with onions — juicy, spicy, and made to order.",
    ingredients: ["Chicken", "Pepper sauce", "Onions", "Scotch bonnet", "Vegetable oil", "Spices"],
  },
  {
    id: "masa-miyan-taushe",
    name: "Cupcakes",
    price: PRICE_PLACEHOLDER,
    image: PLOKITCH_IMAGES.cupcakes,
    category: "pastries",
    rating: "4.9",
    reviewCount: 88,
    description:
      "Soft vanilla cupcakes baked fresh — simple, golden, and perfect with coffee or as a sweet treat.",
    ingredients: ["Flour", "Eggs", "Sugar", "Butter", "Vanilla"],
  },
];

/** @deprecated use SHOP_PRODUCTS */
export const CATEGORY_PRODUCTS = SHOP_PRODUCTS;

export const CATEGORY_SLUGS = new Set<string>(CATEGORY_CARDS.map((c) => c.slug));
export const PRODUCT_IDS = new Set<string>(SHOP_PRODUCTS.map((p) => p.id));

export function isCategorySlug(value: string | null): value is CategorySlug {
  return value !== null && CATEGORY_SLUGS.has(value);
}

export function isProductId(value: string | null): value is string {
  return value !== null && PRODUCT_IDS.has(value);
}

export function getProductById(id: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.id === id);
}
