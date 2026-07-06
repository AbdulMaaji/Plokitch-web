import { useCallback, useState } from "react";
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

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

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

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
  }

  return (
    <LandingShell>

      <section className="pk-section pk-category-listing" aria-label="Category">
        <div className="pk-section-header">
          <h1 className="pk-section-title">{CATEGORY_PAGE.title}</h1>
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

      <section className="pk-newsletter" aria-label="Newsletter">
        <div className="pk-newsletter-inner">
          <div className="pk-newsletter-badges" aria-hidden="true">
            <span className="pk-newsletter-badge pk-newsletter-badge-tips">TIPS</span>
            <span className="pk-newsletter-badge pk-newsletter-badge-offers">OFFERS</span>
            <span className="pk-newsletter-badge pk-newsletter-badge-stories">STORIES</span>
          </div>
          <h2 className="pk-newsletter-title">
            {CATEGORY_PAGE.newsletter.title[0]}
            <br />
            {CATEGORY_PAGE.newsletter.title[1]}
          </h2>
          <p className="pk-newsletter-desc">{CATEGORY_PAGE.newsletter.description}</p>
          {newsletterDone ? (
            <p className="pk-newsletter-desc" style={{ color: "var(--pk-orange)" }}>
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          ) : (
            <form className="pk-newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                placeholder={CATEGORY_PAGE.newsletter.placeholder}
                className="pk-newsletter-input"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="pk-newsletter-btn">
                {CATEGORY_PAGE.newsletter.submitLabel}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
