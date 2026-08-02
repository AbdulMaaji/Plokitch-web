import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Star } from "lucide-react";
import { orderPrefill } from "@/lib/whatsapp";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import WhatsAppOrderButton from "@/components/landing/WhatsAppOrderButton";
import { PLOKITCH_WHATSAPP, ROUTES, VENDORS } from "@/components/landing/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="pk-vendor-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={18}
          fill={i < Math.round(rating) ? "currentColor" : "none"}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
      <span className="pk-vendor-stars-value">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function VendorProfile() {
  const { slug } = useParams<{ slug: string }>();
  const vendor = VENDORS.find((v) => v.slug === slug);

  if (!vendor) {
    return (
      <LandingShell title="Vendor">
        <section className="pk-blog-page">
          <div className="pk-page-wrap text-center">
            <h1 className="pk-section-title pk-blog-page-title">Vendor not found</h1>
            <p className="pk-body pk-blog-page-body mt-4">
              This kitchen may have moved or doesn&apos;t exist yet.
            </p>
            <Link to={ROUTES.vendors} className="pk-btn-primary mt-8">
              Back to Vendors
            </Link>
          </div>
        </section>
        <Footer />
      </LandingShell>
    );
  }

  const leadCount = Math.min(2, vendor.story.length);
  const leadParagraphs = vendor.story.slice(0, leadCount);
  const restParagraphs = vendor.story.slice(leadCount);
  const heroDescription = `${vendor.cuisine} · ${vendor.rating.toFixed(1)} rating · ${vendor.ordersCompleted}+ orders completed`;

  const ORDER_STEPS = [
    { n: 1, title: "Message Plokitch", body: "Tap the button — your order message is already written to Plokitch's WhatsApp." },
    { n: 2, title: "Plokitch confirms", body: "Plokitch confirms your order and coordinates with the kitchen." },
    { n: 3, title: "Pay securely", body: "Pay securely through Plokitch." },
    { n: 4, title: "Pickup or delivery", body: "Plokitch sends your order to the vendor, then collect or arrange delivery." },
  ];

  return (
    <LandingShell title={vendor.name}>
      <PageHero
        className="pk-article-detail-hero"
        title={vendor.name}
        description={heroDescription}
        align="left"
        compact
      >
        <Link
          to={ROUTES.vendors}
          className="pk-link inline-flex items-center gap-2 mb-4"
          style={{ color: "rgba(255,246,217,0.65)" }}
        >
          <ArrowLeft size={18} strokeWidth={2} />
          Back to Kitchens
        </Link>
      </PageHero>

      <section className="pk-blog-page pk-blog-post-body pk-article-detail">
        <div className="pk-page-wrap-full pk-article-detail-content">
          <div className="pk-blog-post-grid">
            <Reveal className="pk-blog-post-grid-image">
              <div className="pk-blog-post-image-wrap">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="pk-blog-post-image"
                />
                <span className="pk-blog-post-tag">{vendor.category}</span>
              </div>
            </Reveal>

            <Reveal className="pk-blog-post-grid-lead" delay={0.05}>
              <div className="pk-blog-post-lead">
                <h2 className="pk-section-title pk-vendor-section-title">Meet the Chef</h2>
                {leadParagraphs.map((paragraph, i) => (
                  <p key={i} className="pk-body pk-blog-page-body pk-blog-post-lead-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          {restParagraphs.length > 0 && (
            <article className="pk-blog-post-body-full">
              {restParagraphs.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="pk-body pk-blog-page-body pk-blog-post-body-text">{paragraph}</p>
                </Reveal>
              ))}
            </article>
          )}

          <Reveal delay={0.08}>
            <div className="pk-vendor-stats">
              <div className="pk-vendor-stat">
                <span className="pk-vendor-stat-label">Plokitch Rating</span>
                <StarRating rating={vendor.rating} />
              </div>
              <div className="pk-vendor-stat">
                <span className="pk-vendor-stat-label">Orders Completed</span>
                <span className="pk-vendor-stat-value">{vendor.ordersCompleted.toLocaleString()}+</span>
              </div>
              <div className="pk-vendor-stat">
                <span className="pk-vendor-stat-label">Price Range</span>
                <span className="pk-vendor-stat-value">{vendor.priceRange}</span>
              </div>
              <div className="pk-vendor-stat">
                <span className="pk-vendor-stat-label">Location</span>
                <span className="pk-vendor-stat-value pk-vendor-stat-location">
                  <MapPin size={16} aria-hidden="true" />
                  {vendor.location}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="pk-vendor-section">
              <h2 className="pk-section-title pk-vendor-section-title">How Ordering Works</h2>
              <ol className="pk-order-steps">
                {ORDER_STEPS.map((step) => (
                  <li key={step.n} className="pk-order-step">
                    <span className="pk-order-step-num">{step.n}</span>
                    <h3 className="pk-order-step-title">{step.title}</h3>
                    <p className="pk-order-step-body">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="pk-vendor-section">
              <h2 className="pk-section-title pk-vendor-section-title">Cuisine Types</h2>
              <div className="pk-vendor-chips">
                {vendor.cuisineTypes.map((type) => (
                  <span key={type} className="pk-vendor-chip">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="pk-vendor-section">
              <h2 className="pk-section-title pk-vendor-section-title">Signature Dishes</h2>
              <ul className="pk-vendor-dishes">
                {vendor.dishes.map((dish) => (
                  <li key={dish}>{dish}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="pk-vendor-section">
              <h2 className="pk-section-title pk-vendor-section-title">What Customers Say</h2>
              <div className="pk-vendor-testimonials">
                {vendor.testimonials.map((t) => (
                  <blockquote key={t.name + t.quote.slice(0, 20)} className="pk-vendor-testimonial">
                    <p className="pk-vendor-testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="pk-vendor-testimonial-author">
                      <span className="pk-vendor-testimonial-name">{t.name}</span>
                      <span className="pk-vendor-testimonial-location">{t.location}</span>
                      <span className="pk-vendor-testimonial-rating" aria-label={`${t.rating} stars`}>
                        {Array.from({ length: t.rating }, (_, i) => (
                          <Star key={i} size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                        ))}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="pk-article-detail-cta text-center" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <WhatsAppOrderButton
                phone={PLOKITCH_WHATSAPP}
                text={orderPrefill(vendor.name)}
                size="lg"
                label="Order on WhatsApp"
                comingSoon
              />
              <Link
                to={ROUTES.join}
                style={{ color: "rgba(255,246,217,0.75)", textDecoration: "underline", fontFamily: "var(--pk-font-body)", fontSize: 14 }}
              >
                Join Plokitch as a Vendor
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
