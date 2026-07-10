import { Link, Navigate, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { getProductCardTheme } from "@/components/landing/ProductCard";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { ROUTES } from "@/lib/routes";
import { SHOP_PRODUCTS, getProductById } from "@/components/landing/plokitchCategorySpec";

export default function CategoryProduct() {
  useLandingBody();
  const { productId } = useParams<{ productId: string }>();
  const product = productId ? getProductById(productId) : undefined;

  if (!product) {
    return <Navigate to="/category" replace />;
  }

  const productIndex = SHOP_PRODUCTS.findIndex((p) => p.id === product.id);
  const theme = getProductCardTheme(productIndex >= 0 ? productIndex : 0);
  const starCount = Math.min(5, Math.round(parseFloat(product.rating)));

  return (
    <LandingShell title={product.name}>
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

              <Link to={ROUTES.download} className="pk-product-cta pk-product-detail-order">
                Order in App
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
