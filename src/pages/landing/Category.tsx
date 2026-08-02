import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import ProductCard, { getProductCardTheme } from "@/components/landing/ProductCard";
import { useLandingBody } from "@/components/landing/useLandingBody";
import {
  CATEGORY_PAGE,
  CATEGORY_CARDS,
  SHOP_PRODUCTS,
  isCategorySlug,
  type CategorySlug,
} from "@/components/landing/plokitchCategorySpec";

type FilterValue = CategorySlug | "all";

export default function Category() {
  useLandingBody();
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");
  const activeFilter: FilterValue = isCategorySlug(categoryParam) ? categoryParam : "all";

  const filteredProducts =
    activeFilter === "all"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === activeFilter);

  const setFilter = useCallback(
    (filter: FilterValue) => {
      const next = new URLSearchParams(searchParams);
      if (filter === "all") {
        next.delete("category");
      } else {
        next.set("category", filter);
      }
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  return (
    <LandingShell title="Category">
      <section className="pk-section pk-category-listing" aria-label="Category">
        <div className="pk-section-header">
          <h1 className="pk-section-title">{CATEGORY_PAGE.title}</h1>
          <p className="pk-body-muted" style={{ fontSize: 15 }}>
            Explore Gombe&apos;s dishes — tap any dish to order seamlessly on WhatsApp.
          </p>
        </div>

        <div className="pk-shop-filters" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            className={`pk-shop-filter-tab${activeFilter === "all" ? " pk-shop-filter-tab-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          {CATEGORY_CARDS.map((card) => (
            <button
              key={card.slug}
              type="button"
              role="tab"
              aria-selected={activeFilter === card.slug}
              className={`pk-shop-filter-tab${activeFilter === card.slug ? " pk-shop-filter-tab-active" : ""}`}
              onClick={() => setFilter(card.slug)}
            >
              {card.name}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <p className="pk-category-products-empty">More dishes coming soon in this category.</p>
        ) : (
          <div className="pk-product-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                href={`/category/${product.id}`}
                theme={getProductCardTheme(index)}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </LandingShell>
  );
}
