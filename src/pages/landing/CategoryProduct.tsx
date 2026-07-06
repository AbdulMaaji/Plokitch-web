import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { getProductCardTheme } from "@/components/landing/ProductCard";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { useSession } from "@/lib/auth-client";
import {
  CATEGORY_PAGE,
  SHOP_PRODUCTS,
  getProductById,
} from "@/components/landing/plokitchCategorySpec";

export default function CategoryProduct() {
  useLandingBody();
  const { productId } = useParams<{ productId: string }>();
  const { data: session } = useSession();
  const product = productId ? getProductById(productId) : undefined;

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  if (!product) {
    return <Navigate to="/category" replace />;
  }

  const productIndex = SHOP_PRODUCTS.findIndex((p) => p.id === product.id);
  const theme = getProductCardTheme(productIndex >= 0 ? productIndex : 0);
  const orderHref = session?.user ? "/discover" : "/auth/register";
  const starCount = Math.min(5, Math.round(parseFloat(product.rating)));

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
  }

  return (
    <LandingShell>
      <section className="pk-section pk-product-detail-section" aria-label={product.name}>
        <div className="pk-page-wrap-full">
          <Link to="/category" className="pk-product-page-back">
            ← Back to Category
          </Link>

          <div className="pk-section-header">
            <h1 className="pk-section-title">{product.name}</h1>
          </div>

          <div className="pk-product-detail-layout">
            <div className={`pk-product-card pk-product-card-${theme} pk-product-detail-visual`}>
              <img
                src={product.image}
                alt={product.name}
                className="pk-product-image"
                loading="eager"
              />
            </div>

            <div className="pk-product-detail-info">
              <div className="flex items-center flex-wrap gap-1">
                <div className="pk-product-detail-stars" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      strokeWidth={2}
                      fill={i < starCount ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <p className="pk-product-detail-rating">
                  ({product.rating} Stars out of {product.reviewCount})
                </p>
              </div>

              <p className="pk-product-detail-desc">{product.description}</p>

              <p className="pk-product-detail-ingredients-label">Ingredients</p>
              <p className="pk-product-detail-ingredients">
                {product.ingredients.join(", ")}.
              </p>

              <div className="pk-product-divider" aria-hidden="true" />

              <p className="pk-product-detail-price">{product.price}</p>

              <Link to={orderHref} className="pk-product-cta pk-product-detail-order">
                Order Now
              </Link>
            </div>
          </div>
        </div>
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
