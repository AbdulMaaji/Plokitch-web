/** Local Plokitch marketing images — served from /public/images/plokitch/ */
const base = "/images/plokitch";

export const PLOKITCH_IMAGES = {
  // Real vendor photography (Jul 2026)
  pancakes: `${base}/pancakes.jpg`, // cupcakes stand-in
  grilledSteak: `${base}/grilled-steak.jpg`, // peppered grill
  saladBowl: `${base}/puff-puffs.jpg`, // no salad yet — puff-puffs
  chickenCurry: `${base}/chicken-curry.jpg`, // rice + grilled chicken meal
  kebabPlatter: `${base}/kebab-platter.jpg`, // peppered grill close-up
  cookies: `${base}/cookies.jpg`, // frosted donuts
  friedRice: `${base}/fried-rice.jpg`, // previous meal-pack photo (Rice Dishes)
  friedChicken: `${base}/fried-chicken.jpg`, // grilled chicken drumstick
  jollofRice: `${base}/jollof-rice.jpg`, // new rice + grilled chicken meal boxes
  riceChickenMeal: `${base}/rice-chicken-meal.jpg`,
  suyaSkewers: `${base}/suya-skewers.jpg`, // peppered grill (interim)
  breakfastSpread: `${base}/breakfast-spread.jpg`, // plain donuts
  smallChops: `${base}/small-chops.jpg`, // samosa hand
  mangoSmoothie: `${base}/mango-smoothie.jpg`, // Leemahs juice
  pepperSoup: `${base}/pepper-soup.jpg`, // still stock — needs real shoot
  shawarma: `${base}/shawarma.jpg`, // foil cross-section (category product)
  grilledWraps: `${base}/grilled-wraps.jpg`, // stacked grilled wraps (hero + bento lead)
  tuwoKuka: `${base}/tuwo-kuka.jpg`, // still stock — needs real shoot
  grilledFish: `${base}/grilled-fish.jpg`, // still stock — needs real shoot
  creamDonuts: `${base}/cream-donuts.jpg`,
  plainDonuts: `${base}/plain-donuts.jpg`,
  cupcakes: `${base}/cupcakes.jpg`,
  puffPuffs: `${base}/puff-puffs.jpg`,
  chopsPack: `${base}/chops-pack.jpg`,
  smoothieBottles: `${base}/smoothie-bottles.jpg`,
  coffeeHaven: `${base}/coffee-haven.jpg`,
  coffeeHavenAlt: `${base}/coffee-haven-alt.jpg`,
  vendorKitchen1: `${base}/vendor-kitchen-1.jpg`, // chops pack
  vendorKitchen2: `${base}/vendor-kitchen-2.jpg`, // coffee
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
  blogChefVendor: `${base}/blog-chef-vendor.jpg`,
  blogCustomer: `${base}/blog-customer.jpg`,
  blogMarketResearch: `${base}/blog-market-research.jpg`,
  blogResearch: `${base}/blog-research.jpg`,
} as const;

/** Loafly template footer pastry crops — not food photography */
export const PLOKITCH_FOOTER_DECOR = {
  left: "/landing/loafly/footer_decor_left.png",
  right: "/landing/loafly/footer_decor_right.png",
} as const;

const FOOD_ROTATION = [
  PLOKITCH_IMAGES.jollofRice,
  PLOKITCH_IMAGES.shawarma,
  PLOKITCH_IMAGES.kebabPlatter,
  PLOKITCH_IMAGES.cookies,
  PLOKITCH_IMAGES.puffPuffs,
  PLOKITCH_IMAGES.smallChops,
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
