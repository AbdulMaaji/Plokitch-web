import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import ProductCard, { getProductCardTheme } from "@/components/landing/ProductCard";
import { Reveal } from "@/components/landing/Reveal";
import { TEMPLATE_IMAGES } from "@/components/landing/templateAssets";
import {
  MENU_CATEGORIES,
  ROUTES,
  VENDOR_KITCHENS,
  type MenuCategory,
} from "@/components/landing/constants";

const VENDOR_IMAGES = [
  TEMPLATE_IMAGES.product1,
  TEMPLATE_IMAGES.product2,
  TEMPLATE_IMAGES.product3,
  TEMPLATE_IMAGES.product4,
  TEMPLATE_IMAGES.baker,
  TEMPLATE_IMAGES.category,
];

export default function Vendors() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const activeCategory =
    categoryParam && MENU_CATEGORIES.includes(categoryParam as MenuCategory)
      ? (categoryParam as MenuCategory)
      : null;

  const filtered = activeCategory
    ? VENDOR_KITCHENS.filter((v) => v.category === activeCategory)
    : VENDOR_KITCHENS;

  return (
    <LandingShell>
      <PageHero
        title="Kitchens & Vendors"
        description="Verified home chefs and local restaurants cooking on Plokitch in Gombe."
      />

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <div className="pk-filter-row">
              <Link
                to={ROUTES.vendors}
                className={`pk-shop-filter-tab${!activeCategory ? " pk-shop-filter-tab-active" : ""}`}
              >
                All
              </Link>
              {MENU_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`${ROUTES.vendors}?category=${encodeURIComponent(cat)}`}
                  className={`pk-shop-filter-tab${activeCategory === cat ? " pk-shop-filter-tab-active" : ""}`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </Reveal>

          <div className="pk-product-grid">
            {filtered.map((vendor, i) => (
              <Reveal key={vendor.id} delay={i * 0.05}>
                <ProductCard
                  name={vendor.name}
                  price={vendor.price}
                  image={VENDOR_IMAGES[i % VENDOR_IMAGES.length]}
                  href={ROUTES.menuCategory(vendor.category)}
                  theme={getProductCardTheme(i)}
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="text-center">
              <Link to={ROUTES.join} className="pk-btn-secondary">
                Partner With Us <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
