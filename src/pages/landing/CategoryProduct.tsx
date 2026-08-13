import { Link, Navigate, useParams } from "react-router-dom";
import { Share2, Star } from "lucide-react";
import { useState } from "react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { getProductCardTheme } from "@/components/landing/ProductCard";
import WhatsAppOrderButton from "@/components/landing/WhatsAppOrderButton";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { PLOKITCH_WHATSAPP } from "@/components/landing/constants";
import { SHOP_PRODUCTS, getProductById } from "@/components/landing/plokitchCategorySpec";

import { slugify } from "@/lib/utils";

export async function shareProductLink(productName: string, productUrl = window.location.href) {
  const url = productUrl || window.location.origin + `/kitchen/${slugify(productName)}`;
  const shareText = `Check out ${productName} on Plokitch.`;

  try {
    if (navigator.share) {
      await navigator.share({ title: productName, text: shareText, url: productUrl });
      return "shared";
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      return "copied";
    }

    const textarea = document.createElement("textarea");
    textarea.value = `${shareText} ${url}`;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    return "copied";
  } catch (error) {
    if ((error as DOMException)?.name === "AbortError") {
      return "dismissed";
    }

    const textarea = document.createElement("textarea");
    textarea.value = `${shareText} ${url}`;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    return "copied";
  }
}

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
  const [shareState, setShareState] = useState<"idle" | "shared" | "copied" | "dismissed">("idle");

  const handleShare = async () => {
    const result = await shareProductLink(product.name, window.location.href);
    setShareState(result);
    window.setTimeout(() => setShareState("idle"), 2000);
  };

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

              <div className="flex flex-col gap-2">
                <WhatsAppOrderButton
                  phone={PLOKITCH_WHATSAPP}
                  text={`Hello Plokitch! I'd like to order: ${product.name}. Can you help me find a kitchen?`}
                  label="Order on WhatsApp"
                  size="lg"
                  className="pk-product-detail-order"
                  comingSoon
                />
                <button
                  type="button"
                  onClick={handleShare}
                  className="pk-btn-outline inline-flex items-center justify-center gap-2"
                  style={{ width: "fit-content" }}
                >
                  <Share2 size={16} />
                  {shareState === "shared" ? "Shared" : shareState === "copied" ? "Link copied" : shareState === "dismissed" ? "Share later" : "Share product"}
                </button>
                <p className="pk-body-muted" style={{ fontSize: "13px" }}>
                  Order via Plokitch WhatsApp — no app to install.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
