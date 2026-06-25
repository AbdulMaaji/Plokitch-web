import { Link } from "react-router-dom";
import { ArrowRight, Store, ShoppingBag, Bike, MapPin } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";
import heroFood from "@/assets/landing/hero-food.svg";
import kitchenVendor from "@/assets/landing/kitchen-vendor.svg";
import deliveryRider from "@/assets/landing/delivery-rider.svg";
import communityNorth from "@/assets/landing/community-north.svg";
import vendorCard1 from "@/assets/landing/vendor-card-1.svg";
import vendorCard2 from "@/assets/landing/vendor-card-2.svg";
import vendorCard3 from "@/assets/landing/vendor-card-3.svg";

const hideOnError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = "none";
};

const HOW_IT_WORKS = [
  {
    icon: Store,
    title: "Browse Local Kitchens",
    body: "Find verified home chefs and restaurants near you, all in one clean feed.",
  },
  {
    icon: ShoppingBag,
    title: "Place Your Order",
    body: "Choose your dishes and pay securely via Paystack — no haggling, no stress.",
  },
  {
    icon: Bike,
    title: "Track Your Delivery",
    body: "Follow your rider live, from the kitchen door all the way to yours.",
  },
];

const VENDORS = [
  {
    name: "Mama Halima's Kitchen",
    cuisine: "Northern Nigerian · Tuwo & Miyan",
    image: vendorCard1,
  },
  {
    name: "Gombe Grill House",
    cuisine: "Suya, Asun & Open-Flame Grills",
    image: vendorCard2,
  },
  {
    name: "Sweet Crumbs Patisserie",
    cuisine: "Pastries, Cakes & Small Chops",
    image: vendorCard3,
  },
];

const WHY = [
  {
    title: "Built for Gombe",
    body: "Plokitch is rooted in the food culture we grew up on — tuwo, miyan kuka, suya nights and pots of jollof. We put the kitchens of real home cooks and local entrepreneurs in front of the people who already love their food.",
    image: communityNorth,
  },
  {
    title: "Delivery You Can Count On",
    body: "Fixed delivery rates by zone — no surge pricing, no hidden fees. You always know what to expect before you confirm your order.",
    image: deliveryRider,
  },
  {
    title: "Earn as a Partner",
    body: "Vendors keep more of every sale, and riders earn on every delivery they complete. Plokitch is built so the people doing the work are the people who get paid.",
    image: kitchenVendor,
  },
];

const GoldRule = () => <div className="h-px w-full bg-[#B8962E]/25" />;

export default function Home() {
  return (
    <div className="plokitch-landing min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-[#0D1B2A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-24 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <Reveal>
            <div>
              <h1 className="text-white font-extrabold leading-[1.05] text-[40px] sm:text-[48px] lg:text-[56px]">
                Real Food. Real Kitchens. Delivered.
              </h1>
              <p className="text-[#1B6B72] text-[18px] md:text-[20px] font-medium mt-5 leading-relaxed">
                Discover home chefs and local restaurants in Gombe — order fresh,
                support local, eat well.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link
                  to="/customer/discover"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#B8962E] text-[#0D1B2A] text-[15px] font-bold hover:bg-[#9c7e26] transition-colors"
                >
                  Order Now <ArrowRight size={18} />
                </Link>
                <Link
                  to="/join"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#1B6B72] text-white text-[15px] font-semibold hover:bg-[#1B6B72] transition-colors"
                >
                  Become a Vendor
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img
                  src={heroFood}
                  alt="Freshly prepared local food"
                  onError={hideOnError}
                  className="w-full h-[280px] sm:h-[360px] md:h-[440px] object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Gold accent stripe at bottom of hero */}
        <div className="h-1.5 w-full bg-[#B8962E]" />
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#0D1B2A] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-white font-extrabold text-[30px] md:text-[40px] text-center">
              How Plokitch Works
            </h2>
            <p className="text-white/55 text-center max-w-xl mx-auto mt-3 text-[15px]">
              From browsing to your front door — three simple steps.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {HOW_IT_WORKS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-7 border-l-4 border-[#B8962E] h-full shadow-[0_10px_40px_-12px_rgba(0,0,0,0.5)]">
                  <div className="w-12 h-12 rounded-xl bg-[#1B6B72]/10 flex items-center justify-center">
                    <step.icon size={24} className="text-[#1B6B72]" />
                  </div>
                  <h3 className="text-[#0D1B2A] font-bold text-[19px] mt-5">{step.title}</h3>
                  <p className="text-[#475569] text-[15px] leading-relaxed mt-2">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VENDOR SPOTLIGHT */}
      <section className="bg-[#FAF6EC] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-[#0D1B2A] font-extrabold text-[30px] md:text-[40px] text-center">
              Kitchens You Can Trust
            </h2>
            <p className="text-[#475569] text-center max-w-xl mx-auto mt-3 text-[15px]">
              A taste of the local kitchens cooking on Plokitch.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {VENDORS.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] h-full flex flex-col">
                  <img src={v.image} alt={v.name} onError={hideOnError} className="w-full h-48 object-cover" loading="lazy" />
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-[#0D1B2A] font-bold text-[18px]">{v.name}</h3>
                    <p className="text-[#475569] text-[14px] mt-1 flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#1B6B72]" /> {v.cuisine}
                    </p>
                    <Link
                      to="/customer/discover"
                      className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1B6B72] text-white text-[14px] font-semibold hover:bg-[#155257] transition-colors"
                    >
                      Order Now <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <GoldRule />
        </div>
      </div>

      {/* WHY PLOKITCH */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-16 md:gap-24">
          {WHY.map((row, i) => {
            const imageFirst = i % 2 === 0;
            return (
              <Reveal key={row.title}>
                <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
                  <div className={`rounded-3xl overflow-hidden shadow-xl ${imageFirst ? "md:order-1" : "md:order-2"}`}>
                    <img src={row.image} alt={row.title} onError={hideOnError} className="w-full h-[260px] md:h-[360px] object-cover" loading="lazy" />
                  </div>
                  <div className={imageFirst ? "md:order-2" : "md:order-1"}>
                    <div className="w-12 h-1 bg-[#B8962E] rounded-full mb-5" />
                    <h3 className="text-[#0D1B2A] font-extrabold text-[26px] md:text-[32px]">{row.title}</h3>
                    <p className="text-[#475569] text-[16px] leading-relaxed mt-4">{row.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
