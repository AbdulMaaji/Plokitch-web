import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { Reveal } from "@/components/landing/Reveal";

const SURVEY_CUSTOMER = "https://tally.so/r/xXEv1J";
const SURVEY_BUSINESS = "https://tally.so/r/obYQNX";

function SurveyButton({
  href,
  label,
  variant = "primary",
}: {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={variant === "primary" ? "pk-btn-primary" : "pk-btn-secondary"}
      style={variant === "secondary" ? { borderColor: "var(--pk-cream)", color: "var(--pk-cream)" } : undefined}
    >
      {label}
    </a>
  );
}

export default function Download() {
  return (
    <LandingShell title="Coming Soon">
      {/* ── Hero ── */}
      <section className="pk-page-hero" aria-label="Coming soon">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h1
              className="pk-page-hero-title"
              style={{ fontSize: "clamp(42px,8vw,72px)", marginBottom: 24 }}
            >
              Plokitch is Coming Soon 🍽️
            </h1>
            <p
              className="pk-page-hero-desc"
              style={{ fontSize: 18, maxWidth: 700, margin: "0 auto 40px" }}
            >
              We&apos;re building a better way to discover, order from, and grow local food
              businesses. Before we launch, we&apos;re working closely with customers, home cooks,
              caterers, bakeries, restaurants, and food entrepreneurs to make sure we&apos;re
              solving the right problems. Help shape the future of Plokitch by sharing your
              experience.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: 32,
              }}
            >
              <SurveyButton href={SURVEY_CUSTOMER} label="I'm a Customer" />
              <SurveyButton href={SURVEY_BUSINESS} label="I Own a Food Business" variant="secondary" />
            </div>
            <p
              style={{
                marginTop: 32,
                fontFamily: "var(--pk-font-body)",
                fontSize: 14,
                color: "rgba(255,246,217,0.6)",
              }}
            >
              🚀 Launching Soon
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Built With Our Community ── */}
      <section className="pk-section" aria-label="Built with our community">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">Built With Our Community</h2>
            </div>
            <p
              className="pk-body"
              style={{
                textAlign: "center",
                maxWidth: 640,
                margin: "0 auto 48px",
                fontSize: 16,
              }}
            >
              We&apos;re speaking directly with food lovers and food businesses to understand what
              matters most before launching. Every survey response helps shape the platform, from
              discovering trusted food vendors to helping local businesses grow.
            </p>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 16,
              maxWidth: 800,
              margin: "0 auto",
            }}
          >
            {["Customer Discovery", "Vendor Research", "Product Validation", "Launch Preparation"].map(
              (item) => (
                <Reveal key={item}>
                  <div
                    className="pk-card-feature"
                    style={{ padding: 24, alignItems: "center", textAlign: "center" }}
                  >
                    <div className="pk-icon-circle" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 style={{ fontSize: 18 }}>{item}</h3>
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Latest Updates ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)" }} aria-label="Latest updates">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)" }}>
                Latest Updates
              </h2>
            </div>
          </Reveal>
          <div className="pk-dark-card-grid">
            <Reveal>
              <div className="pk-dark-listing-card">
                <div className="pk-dark-listing-card-body">
                  <h3 className="pk-dark-listing-card-title">Customer Discovery Now Live</h3>
                  <p className="pk-dark-listing-card-excerpt">
                    We&apos;re gathering insights from food lovers to understand how people discover,
                    trust, and order from local food businesses.
                  </p>
                </div>
                <div className="pk-dark-listing-card-footer">
                  <a
                    href={SURVEY_CUSTOMER}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pk-dark-listing-card-cta"
                  >
                    Take Customer Survey
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="pk-dark-listing-card">
                <div className="pk-dark-listing-card-body">
                  <h3 className="pk-dark-listing-card-title">Calling Food Businesses</h3>
                  <p className="pk-dark-listing-card-excerpt">
                    Home cooks, caterers, bakeries, restaurants, and food entrepreneurs are helping us
                    build Plokitch by sharing their biggest challenges and growth opportunities.
                  </p>
                </div>
                <div className="pk-dark-listing-card-footer">
                  <a
                    href={SURVEY_BUSINESS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pk-dark-listing-card-cta"
                  >
                    Take Business Survey
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="pk-dark-listing-card">
                <div className="pk-dark-listing-card-body">
                  <h3 className="pk-dark-listing-card-title">Plokitch Launch Coming Soon</h3>
                  <p className="pk-dark-listing-card-excerpt">
                    The first version of Plokitch is currently being shaped through community feedback.
                    Join us on the journey as we prepare for launch.
                  </p>
                </div>
                <div className="pk-dark-listing-card-footer">
                  <a href="#hero" className="pk-dark-listing-card-cta">
                    Learn More
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="pk-section" aria-label="Help build Plokitch">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="pk-section-title" style={{ marginBottom: 24 }}>
              Help Build Plokitch
            </h2>
            <p
              className="pk-body"
              style={{ maxWidth: 600, margin: "0 auto 40px", fontSize: 16 }}
            >
              Plokitch isn&apos;t just another food app. We&apos;re building it together with the
              people who will use it. Whether you&apos;re someone who loves ordering food or
              someone who runs a food business, we&apos;d love to hear from you.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href={SURVEY_CUSTOMER}
                target="_blank"
                rel="noopener noreferrer"
                className="pk-btn-primary"
              >
                Customer Survey
              </a>
              <a
                href={SURVEY_BUSINESS}
                target="_blank"
                rel="noopener noreferrer"
                className="pk-btn-secondary"
              >
                Business Survey
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
