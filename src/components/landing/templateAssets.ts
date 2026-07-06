/** Marketing site images — local assets in /public/images/plokitch/ */
import { PLOKITCH_IMAGES, plokitchFoodImage, plokitchKitchenImage } from "./plokitchImages";

const base = "/images/plokitch";

export const TEMPLATE_IMAGES = {
  logo: "/logo.svg",

  heroBackground: PLOKITCH_IMAGES.heroBackground,
  heroArt: PLOKITCH_IMAGES.heroBackground,

  categoryBreads: PLOKITCH_IMAGES.jollofRice,
  categoryPastries: PLOKITCH_IMAGES.cookies,
  categoryCakes: PLOKITCH_IMAGES.pancakes,
  categoryCookies: PLOKITCH_IMAGES.cookies,
  category: PLOKITCH_IMAGES.jollofRice,

  productSourdough: PLOKITCH_IMAGES.jollofRice,
  productBaguettes: PLOKITCH_IMAGES.kebabPlatter,
  productMultigrain: PLOKITCH_IMAGES.friedChicken,
  product1: PLOKITCH_IMAGES.jollofRice,
  product2: PLOKITCH_IMAGES.kebabPlatter,
  product3: PLOKITCH_IMAGES.friedChicken,
  product4: PLOKITCH_IMAGES.cookies,

  testimonial1: PLOKITCH_IMAGES.portraitAisha,
  testimonial2: PLOKITCH_IMAGES.portraitIbrahim,
  testimonial3: PLOKITCH_IMAGES.portraitHauwa,
  testimonial4: PLOKITCH_IMAGES.portraitAisha,

  bakerLiam: PLOKITCH_IMAGES.vendorKitchen1,
  bakerNoah: PLOKITCH_IMAGES.vendorKitchen2,
  bakerEthan: PLOKITCH_IMAGES.vendorPastry,
  bakerMateo: PLOKITCH_IMAGES.vendorRice,
  baker: PLOKITCH_IMAGES.vendorKitchen1,
  baker1: PLOKITCH_IMAGES.vendorKitchen1,
  baker2: PLOKITCH_IMAGES.vendorKitchen2,
  baker3: PLOKITCH_IMAGES.vendorPastry,
  baker4: PLOKITCH_IMAGES.vendorRice,

  foodTicker1: PLOKITCH_IMAGES.pancakes,
  foodTicker2: PLOKITCH_IMAGES.grilledSteak,
  foodTicker3: PLOKITCH_IMAGES.saladBowl,
  foodTicker4: PLOKITCH_IMAGES.kebabPlatter,
  foodTicker5: PLOKITCH_IMAGES.jollofRice,
  foodTicker6: PLOKITCH_IMAGES.cookies,
  foodTicker7: PLOKITCH_IMAGES.friedChicken,
  foodTicker8: PLOKITCH_IMAGES.suyaSkewers,
  foodTicker9: PLOKITCH_IMAGES.breakfastSpread,

  waveShape1: `${base}/pancakes.jpg`,
  waveShape2: `${base}/salad-bowl.jpg`,

  scheduleBg: PLOKITCH_IMAGES.kitchenScene,
  schedule: PLOKITCH_IMAGES.kitchenScene,

  blog1: PLOKITCH_IMAGES.blogTips,
  blog2: PLOKITCH_IMAGES.blogOffers,
  blog3: PLOKITCH_IMAGES.blogStory,

  footerBg: PLOKITCH_IMAGES.heroBackground,
  footerBgMobile: PLOKITCH_IMAGES.heroBackground,
  footerDecorLeft: "/landing/loafly/footer_decor_left.png",
  footerDecorRight: "/landing/loafly/footer_decor_right.png",

  waveTop: "/landing/loafly/nLZS3qfys4gzRbheaSXNNyXv4fg.svg",
  waveBottom: "/landing/loafly/oKjbTjEqyLAyWUFSbgSwezAtdj4.svg",
} as const;

export { plokitchFoodImage, plokitchKitchenImage };
