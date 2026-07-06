/** Plokitch Category+Shop page — Loafly category.html + shop.html hybrid */

import { PLOKITCH_IMAGES } from "@/components/landing/plokitchImages";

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
  { name: "Nigerian", slug: "nigerian", image: PLOKITCH_IMAGES.chickenCurry },
  { name: "Grills", slug: "grills", image: PLOKITCH_IMAGES.kebabPlatter },
  { name: "Pastries", slug: "pastries", image: PLOKITCH_IMAGES.cookies },
  { name: "Rice Dishes", slug: "rice", image: PLOKITCH_IMAGES.friedRice },
  { name: "Snacks", slug: "snacks", image: PLOKITCH_IMAGES.smallChops },
  { name: "Drinks", slug: "drinks", image: PLOKITCH_IMAGES.mangoSmoothie },
  { name: "Soups & Stews", slug: "soups", image: PLOKITCH_IMAGES.pepperSoup },
  { name: "Shawarma", slug: "shawarma", image: PLOKITCH_IMAGES.shawarma },
  { name: "Seasonal", slug: "seasonal", image: PLOKITCH_IMAGES.grilledSteak },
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
    name: "Jollof Rice",
    price: "₦1,500",
    image: PLOKITCH_IMAGES.jollofRice,
    category: "nigerian",
    rating: "4.9",
    reviewCount: 186,
    description:
      "Smoky party-style jollof slow-cooked over charcoal for that deep red colour and rich tomato flavour. Served hot from home kitchens across Gombe.",
    ingredients: ["Parboiled rice", "Tomato stew", "Scotch bonnet", "Onions", "Bay leaf", "Thyme", "Curry"],
  },
  {
    id: "tuwo-miyan-kuka",
    name: "Tuwo & Miyan Kuka",
    price: "₦1,800",
    image: PLOKITCH_IMAGES.tuwoKuka,
    category: "nigerian",
    rating: "4.8",
    reviewCount: 94,
    description:
      "Soft tuwo baure paired with thick, earthy miyan kuka — a Northern classic made the traditional way with baobab leaf and smoked fish.",
    ingredients: ["Baobab leaf", "Smoked fish", "Palm oil", "Cloves", "Locust beans", "Tuwo flour"],
  },
  {
    id: "pepper-soup",
    name: "Pepper Soup",
    price: "₦1,500",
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
    name: "Suya Platter",
    price: "₦2,000",
    image: PLOKITCH_IMAGES.suyaSkewers,
    category: "grills",
    rating: "4.9",
    reviewCount: 240,
    description:
      "Charcoal-grilled beef suya rubbed with yaji spice, sliced thin and served with onions, tomatoes, and extra pepper on the side.",
    ingredients: ["Beef", "Yaji spice", "Groundnut powder", "Onions", "Tomatoes", "Vegetable oil"],
  },
  {
    id: "grilled-fish",
    name: "Grilled Fish",
    price: "₦3,500",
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
    name: "Meat Pie Box",
    price: "₦3,000",
    image: PLOKITCH_IMAGES.cookies,
    category: "pastries",
    rating: "4.8",
    reviewCount: 156,
    description:
      "Flaky golden pastry filled with seasoned mince, potatoes, and carrots — baked fresh daily. Box of six, ideal for sharing.",
    ingredients: ["Wheat flour", "Butter", "Minced beef", "Potatoes", "Carrots", "Seasoning"],
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    price: "₦1,800",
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
    price: "₦2,000",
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
    name: "Mango Smoothie",
    price: "₦800",
    image: PLOKITCH_IMAGES.mangoSmoothie,
    category: "drinks",
    rating: "4.5",
    reviewCount: 67,
    description:
      "Thick, ice-cold mango smoothie blended with yoghurt and a touch of honey — refreshing alongside any meal.",
    ingredients: ["Fresh mango", "Yoghurt", "Honey", "Ice"],
  },
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    price: "₦1,200",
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
    name: "Fried Chicken",
    price: "₦1,800",
    image: PLOKITCH_IMAGES.friedChicken,
    category: "seasonal",
    rating: "4.8",
    reviewCount: 145,
    description:
      "Crispy battered chicken pieces seasoned with a secret spice blend — crunchy outside, juicy inside, served with pepper sauce.",
    ingredients: ["Chicken", "Flour", "Spice blend", "Eggs", "Vegetable oil", "Pepper sauce"],
  },
  {
    id: "masa-miyan-taushe",
    name: "Masa & Miyan Taushe",
    price: "₦1,200",
    image: PLOKITCH_IMAGES.pancakes,
    category: "seasonal",
    rating: "4.9",
    reviewCount: 88,
    description:
      "Fluffy rice masa served with sweet pumpkin stew — a seasonal Northern pairing loved across Gombe during harvest time.",
    ingredients: ["Rice", "Pumpkin", "Groundnut", "Spinach", "Palm oil", "Locust beans"],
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
