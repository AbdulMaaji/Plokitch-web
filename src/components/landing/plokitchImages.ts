/** Local Plokitch marketing images — served from /public/images/plokitch/ */
const base = "/images/plokitch";

export const PLOKITCH_IMAGES = {
  pancakes: `${base}/pancakes.jpg`,
  grilledSteak: `${base}/grilled-steak.jpg`,
  saladBowl: `${base}/salad-bowl.jpg`,
  chickenCurry: `${base}/chicken-curry.jpg`,
  kebabPlatter: `${base}/kebab-platter.jpg`,
  cookies: `${base}/cookies.jpg`,
  friedRice: `${base}/fried-rice.jpg`,
  friedChicken: `${base}/fried-chicken.jpg`,
  jollofRice: `${base}/jollof-rice.jpg`,
  suyaSkewers: `${base}/suya-skewers.jpg`,
  breakfastSpread: `${base}/breakfast-spread.jpg`,
  smallChops: `${base}/small-chops.jpg`,
  mangoSmoothie: `${base}/mango-smoothie.jpg`,
  pepperSoup: `${base}/pepper-soup.jpg`,
  shawarma: `${base}/shawarma.jpg`,
  tuwoKuka: `${base}/tuwo-kuka.jpg`,
  grilledFish: `${base}/grilled-fish.jpg`,
  vendorKitchen1: `${base}/vendor-kitchen-1.jpg`,
  vendorKitchen2: `${base}/vendor-kitchen-2.jpg`,
  vendorPastry: `${base}/vendor-pastry.jpg`,
  vendorRice: `${base}/vendor-rice.jpg`,
  kitchenScene: `${base}/kitchen-scene.jpg`,
  portraitAisha: `${base}/portrait-aisha.jpg`,
  portraitIbrahim: `${base}/portrait-ibrahim.jpg`,
  portraitHauwa: `${base}/portrait-hauwa.jpg`,
  heroBackground: `${base}/hero-background.jpg`,
  blogTips: `${base}/blog-tips.jpg`,
  blogOffers: `${base}/blog-offers.jpg`,
  blogStory: `${base}/blog-story.jpg`,
} as const;

/** Loafly template footer pastry crops — not food photography */
export const PLOKITCH_FOOTER_DECOR = {
  left: "/landing/loafly/footer_decor_left.png",
  right: "/landing/loafly/footer_decor_right.png",
} as const;

const FOOD_ROTATION = [
  PLOKITCH_IMAGES.jollofRice,
  PLOKITCH_IMAGES.kebabPlatter,
  PLOKITCH_IMAGES.friedChicken,
  PLOKITCH_IMAGES.cookies,
  PLOKITCH_IMAGES.saladBowl,
] as const;

const KITCHEN_ROTATION = [
  PLOKITCH_IMAGES.vendorKitchen1,
  PLOKITCH_IMAGES.vendorKitchen2,
  PLOKITCH_IMAGES.vendorPastry,
  PLOKITCH_IMAGES.vendorRice,
] as const;

export function plokitchFoodImage(seed: number): string {
  return FOOD_ROTATION[seed % FOOD_ROTATION.length];
}

export function plokitchKitchenImage(seed: number): string {
  return KITCHEN_ROTATION[seed % KITCHEN_ROTATION.length];
}

export function plokitchDishImage(seed: number): string {
  return plokitchFoodImage(seed);
}

export function plokitchPortraitImage(seed: number): string {
  return [PLOKITCH_IMAGES.portraitAisha, PLOKITCH_IMAGES.portraitIbrahim][seed % 2];
}
