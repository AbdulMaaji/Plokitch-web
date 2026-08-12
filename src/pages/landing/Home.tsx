import { useCallback } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import { useSession } from "@/lib/auth";
import { getDashboardPath, normalizeUserRole } from "@/lib/routes";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import ProductCard from "@/components/landing/ProductCard";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { VENDORS } from "@/components/landing/constants";
import VendorCard from "@/components/landing/VendorCard";
import HeroCoverflow from "@/components/landing/HeroCoverflow";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { TextEffect } from "@/components/ui/text-effect";
import {
  HERO,
  CATEGORY_SECTION,
  PRODUCT_CARDS,
  TESTIMONIAL_SECTION,
  VENDORS_SECTION,
  GALLERY_IMAGES,
  ORDER_SECTION,
  BLOG_SECTION,
  HOW_SECTION,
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

export default function Home() {
  useLandingBody();
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;
  const accountPath = isLoggedIn ? getDashboardPath(normalizeUserRole((session.user as { role?: string } | undefined)?.role ?? "customer")) : HERO.primaryCtaHref;

  return (
    <LandingShell>

      {/* SECTION 2 — HERO */}
      <section className="pk-hero" aria-label="Hero">
        <HeroCoverflow />
        <div className="pk-hero-content">
          <TextEffect
            preset="blur"
            per="word"
            as="h1"
            className="pk-hero-title"
            delay={0.8}
            variants={{
              container: {
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.12 },
                },
              },
            }}
          >
            {HERO.title}
          </TextEffect>
          <p className="pk-hero-subline">{HERO.subline}</p>
          <div className="pk-hero-cta-row">
            {isLoggedIn ? (
              <Link to={accountPath} className="pk-hero-cta">
                Account
              </Link>
            ) : (
              <>
                <Link to={HERO.primaryCtaHref} className="pk-hero-cta">
                  {HERO.primaryCta}
                </Link>
                <Link to={HERO.secondaryCtaHref} className="pk-hero-cta pk-hero-cta-secondary">
                  {HERO.secondaryCta}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* SECTION — HOW IT WORKS */}
      <section className="pk-section" aria-label="How Plokitch Works">
        <div className="pk-section-header">
          <SectionTag label={HOW_SECTION.badge} rotation={HOW_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{HOW_SECTION.title}</h2>
        </div>

        <div className="pk-page-wrap-full pk-page-stack">
          <ol className="pk-order-steps">
            {HOW_SECTION.steps.map((step) => (
              <li key={step.n} className="pk-order-step">
                <span className="pk-order-step-num">{step.n}</span>
                <h3 className="pk-order-step-title">{step.title}</h3>
                <p className="pk-order-step-body">{step.body}</p>
              </li>
            ))}
          </ol>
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
        <StaggerTestimonials />
      </section>

      {/* SECTION 5 — VENDORS */}
      <section className="pk-section" aria-label="Vendors">
        <div className="pk-section-header">
          <SectionTag label={VENDORS_SECTION.badge} rotation={VENDORS_SECTION.badgeRotation} />
          <h2 className="pk-section-title">{VENDORS_SECTION.title}</h2>
        </div>

        <div className="pk-dark-card-grid">
          {VENDORS.slice(0, 3).map((vendor) => (
            <VendorCard key={vendor.slug} vendor={vendor} />
          ))}
        </div>

        <p className="pk-vendors-all">
          <Link to="/vendors">All Kitchens &gt;</Link>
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
          <div className="pk-order-form-card">
            <h3 className="pk-order-form-title">{ORDER_SECTION.formTitle}</h3>
            <p className="pk-order-info-lines" style={{ margin: "0 0 12px", fontWeight: 600 }}>
              {ORDER_SECTION.formNote}
            </p>
            <p className="pk-order-info-lines">
              {ORDER_SECTION.formSteps.map((step) => (
                <span key={step}>
                  {step}
                  <br />
                </span>
              ))}
            </p>
            <button
              type="button"
              disabled
              className="pk-order-submit"
              style={{ opacity: 0.6, cursor: "not-allowed" }}
            >
              {ORDER_SECTION.submitLabel}
            </button>
          </div>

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

      <Footer />
    </LandingShell>
  );
}
