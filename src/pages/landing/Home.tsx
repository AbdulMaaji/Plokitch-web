import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import ProductCard from "@/components/landing/ProductCard";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { API_URL } from "@/components/landing/constants";
import {
  HERO,
  CATEGORY_SECTION,
  PRODUCT_CARDS,
  TESTIMONIAL_SECTION,
  VENDORS_SECTION,
  GALLERY_IMAGES,
  ORDER_SECTION,
  BLOG_SECTION,
  NEWSLETTER_SECTION,
} from "@/components/landing/plokitchHomeSpec";

function WaveTop() {
  return (
    <div className="pk-wave" aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,0 L0,0 Z"
          fill="#fff6d9"
        />
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill="#fecb7d"
        />
      </svg>
    </div>
  );
}

function WaveBottom() {
  return (
    <div className="pk-wave" aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,40 C240,0 480,80 720,40 C960,0 1200,80 1440,40 L1440,80 L0,80 Z"
          fill="#fecb7d"
        />
        <path
          d="M0,40 C240,0 480,80 720,40 C960,0 1200,80 1440,40 L1440,0 L0,0 Z"
          fill="#fff6d9"
        />
      </svg>
    </div>
  );
}

function SectionTag({ label, rotation }: { label: string; rotation: number }) {
  return (
    <span className="pk-tag" style={{ transform: `rotate(${rotation}deg)` }}>
      {label}
    </span>
  );
}

function CategoryCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="pk-category-carousel">
      <button type="button" className="pk-carousel-arrow pk-carousel-arrow-prev" onClick={scrollPrev} aria-label="Previous">
        &lt;
      </button>
      <div className="pk-category-track-wrap" ref={emblaRef}>
        <div className="pk-category-track">
          {CATEGORY_SECTION.categories.map((cat) => (
            <Link key={cat.name} to={cat.href} className="pk-category-item">
              <div className="pk-category-image-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <span className="pk-category-label">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
      <button type="button" className="pk-carousel-arrow pk-carousel-arrow-next" onClick={scrollNext} aria-label="Next">
        &gt;
      </button>
    </div>
  );
}

function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="pk-testimonial-wrap">
      <button type="button" className="pk-testimonial-arrow pk-testimonial-arrow-prev" onClick={scrollPrev} aria-label="Previous">
        <ChevronLeft size={20} strokeWidth={2.5} />
      </button>
      <div className="pk-testimonial-viewport" ref={emblaRef}>
        <div className="pk-testimonial-track">
          {TESTIMONIAL_SECTION.items.map((item) => (
            <div key={item.name} className="pk-testimonial-slide">
              <div className="pk-testimonial-card">
                <div className="pk-testimonial-quote-mark">&ldquo;</div>
                <p className="pk-testimonial-text">{item.quote}</p>
                <div className="pk-testimonial-author">
                  <img src={item.image} alt={item.name} className="pk-testimonial-avatar" loading="lazy" />
                  <p className="pk-testimonial-name">{item.name}</p>
                  <p className="pk-testimonial-role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="pk-testimonial-arrow pk-testimonial-arrow-next" onClick={scrollNext} aria-label="Next">
        <ChevronRight size={20} strokeWidth={2.5} />
      </button>
    </div>
  );
}

type OrderStatus = "idle" | "submitting" | "success" | "error";

export default function Home() {
  useLandingBody();

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const [orderForm, setOrderForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("idle");
  const [orderError, setOrderError] = useState("");

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!orderForm.name.trim() || !orderForm.email.trim()) return;

    setOrderStatus("submitting");
    setOrderError("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orderForm.name,
          email: orderForm.email,
          subject: "Order Request",
          message: `Phone: ${orderForm.phone || "N/A"}\n\n${orderForm.message}`,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setOrderStatus("success");
    } catch (err: unknown) {
      setOrderError(err instanceof Error ? err.message : "Something went wrong.");
      setOrderStatus("error");
    }
  }

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
  }

  return (
    <LandingShell>

      {/* SECTION 2 — HERO */}
      <section className="pk-hero" aria-label="Hero">
        <div className="pk-hero-images" aria-hidden="true">
          <div className="pk-hero-image-wrap pk-hero-image-side">
            <img src={HERO.images[0]} alt="" loading="eager" />
          </div>
          <div className="pk-hero-image-wrap pk-hero-image-center">
            <img src={HERO.images[1]} alt="" loading="eager" />
          </div>
          <div className="pk-hero-image-wrap pk-hero-image-side">
            <img src={HERO.images[2]} alt="" loading="lazy" />
          </div>
        </div>
        <div className="pk-hero-content">
          <h1 className="pk-hero-title">{HERO.title}</h1>
          <Link to={HERO.ctaHref} className="pk-hero-cta">
            {HERO.cta}
          </Link>
        </div>
      </section>

      {/* SECTION 3 — CATEGORY + PRODUCTS */}
      <section className="pk-section pk-category-section" aria-label="Category">
        <div className="pk-section-header">
          <SectionTag label={CATEGORY_SECTION.badge} rotation={CATEGORY_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{CATEGORY_SECTION.title}</h2>
        </div>

        <CategoryCarousel />
        <hr className="pk-category-divider" />

        <div className="pk-product-grid">
          {PRODUCT_CARDS.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              price={product.price}
              image={product.image}
              href={product.href}
              theme={product.theme}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4 — TESTIMONIALS */}
      <section className="pk-section" aria-label="Testimonials">
        <div className="pk-section-header">
          <SectionTag label={TESTIMONIAL_SECTION.badge} rotation={TESTIMONIAL_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{TESTIMONIAL_SECTION.title}</h2>
        </div>
        <TestimonialCarousel />
      </section>

      {/* SECTION 5 — VENDORS */}
      <section className="pk-section" aria-label="Vendors">
        <div className="pk-section-header">
          <SectionTag label={VENDORS_SECTION.badge} rotation={VENDORS_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{VENDORS_SECTION.title}</h2>
        </div>

        <div className="pk-vendors-grid">
          {VENDORS_SECTION.items.map((vendor) => (
            <Link key={vendor.name} to={vendor.href} className="pk-vendor-card">
              <p className="pk-vendor-name">{vendor.name}</p>
              <p className="pk-vendor-role">{vendor.role}</p>
              <div className="pk-vendor-image-wrap">
                <img src={vendor.image} alt={vendor.name} className="pk-vendor-image" loading="lazy" />
              </div>
            </Link>
          ))}
        </div>

        <p className="pk-vendors-all">
          <Link to="/vendors">All Vendors &gt;</Link>
        </p>
      </section>

      {/* SECTION 6 — GALLERY */}
      <section className="pk-gallery-section" aria-label="Gallery">
        <WaveTop />
        <div className="pk-gallery-grid-wrap">
          <div className="pk-gallery-grid">
            {GALLERY_IMAGES.map((item) => (
              <div key={item.src} className={`pk-gallery-item ${item.span}`}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <WaveBottom />
      </section>

      {/* SECTION 7 — ORDER */}
      <section className="pk-section" aria-label="Order">
        <div className="pk-section-header">
          <SectionTag label={ORDER_SECTION.badge} rotation={ORDER_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{ORDER_SECTION.title}</h2>
        </div>

        <div className="pk-order-grid">
          {orderStatus === "success" ? (
            <div className="pk-order-form-card">
              <p className="pk-form-success">Order request received. We&apos;ll be in touch shortly.</p>
            </div>
          ) : (
            <form className="pk-order-form-card" onSubmit={handleOrderSubmit}>
              <h3 className="pk-order-form-title">{ORDER_SECTION.formTitle}</h3>
              <input
                type="text"
                required
                placeholder={ORDER_SECTION.fields.name}
                className="pk-field"
                value={orderForm.name}
                onChange={(e) => setOrderForm((f) => ({ ...f, name: e.target.value }))}
              />
              <input
                type="tel"
                placeholder={ORDER_SECTION.fields.phone}
                className="pk-field"
                value={orderForm.phone}
                onChange={(e) => setOrderForm((f) => ({ ...f, phone: e.target.value }))}
              />
              <input
                type="email"
                required
                placeholder={ORDER_SECTION.fields.email}
                className="pk-field"
                value={orderForm.email}
                onChange={(e) => setOrderForm((f) => ({ ...f, email: e.target.value }))}
              />
              <textarea
                placeholder={ORDER_SECTION.fields.message}
                className="pk-field"
                rows={4}
                value={orderForm.message}
                onChange={(e) => setOrderForm((f) => ({ ...f, message: e.target.value }))}
              />
              {orderStatus === "error" && (
                <p className="pk-footer-text" style={{ color: "#ff9b04" }}>
                  {orderError}
                </p>
              )}
              <button type="submit" className="pk-order-submit" disabled={orderStatus === "submitting"}>
                {orderStatus === "submitting" ? "Sending…" : ORDER_SECTION.submitLabel}
              </button>
            </form>
          )}

          <div className="pk-order-info-card">
            <img src={ORDER_SECTION.infoImage} alt="" className="pk-order-info-photo" loading="lazy" />
            <div className="pk-order-info-panel">
              <h3 className="pk-order-info-title">{ORDER_SECTION.infoTitle}</h3>
              <p className="pk-order-info-lines">
                {ORDER_SECTION.infoLines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
              <p className="pk-order-info-hours">{ORDER_SECTION.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — BLOG */}
      <section className="pk-section" style={{ paddingBottom: 100 }} aria-label="Blog">
        <div className="pk-section-header">
          <SectionTag label={BLOG_SECTION.badge} rotation={BLOG_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{BLOG_SECTION.title}</h2>
        </div>

        <div className="pk-blog-grid">
          {BLOG_SECTION.posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="pk-blog-card">
              <div className="pk-blog-image-wrap">
                <img src={post.image} alt={post.title} className="pk-blog-image" loading="lazy" />
              </div>
              <div className="pk-blog-body">
                <h3 className="pk-blog-title">{post.title}</h3>
                <span className="pk-blog-cta">View Details &gt;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 9 — NEWSLETTER */}
      <section className="pk-newsletter" aria-label="Newsletter">
        <div className="pk-newsletter-inner">
          <div className="pk-newsletter-badges" aria-hidden="true">
            <span className="pk-newsletter-badge pk-newsletter-badge-tips">TIPS</span>
            <span className="pk-newsletter-badge pk-newsletter-badge-offers">OFFERS</span>
            <span className="pk-newsletter-badge pk-newsletter-badge-stories">STORIES</span>
          </div>
          <h2 className="pk-newsletter-title">
            {NEWSLETTER_SECTION.title[0]}
            <br />
            {NEWSLETTER_SECTION.title[1]}
          </h2>
          <p className="pk-newsletter-desc">{NEWSLETTER_SECTION.description}</p>
          {newsletterDone ? (
            <p className="pk-newsletter-desc">You&apos;re subscribed.</p>
          ) : (
            <form className="pk-newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                placeholder={NEWSLETTER_SECTION.placeholder}
                className="pk-newsletter-input"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className="pk-newsletter-btn">
                {NEWSLETTER_SECTION.submitLabel}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 10 — FOOTER */}
      <Footer />
    </LandingShell>
  );
}
