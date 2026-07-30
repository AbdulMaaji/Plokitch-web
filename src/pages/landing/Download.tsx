import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { Reveal } from "@/components/landing/Reveal";

const SURVEY_VENDOR_P1 = "https://tally.so/r/xXEv1J";
const SURVEY_VENDOR_P2 = "https://tally.so/r/obYQNX";
const SURVEY_CONSUMER = "https://tally.so/r/0Qzyr9";

const SURVEY_CARDS = [
  {
    title: "Vendor Survey – Part 1",
    body: "Understand the journey of home cooks, caterers, restaurants, bakeries, dessert businesses, and food entrepreneurs. Topics include business journey, challenges, recognition, motivation, and growth aspirations.",
    href: SURVEY_VENDOR_P1,
    cta: "Take Survey",
    badge: "Vendor Research",
  },
  {
    title: "Vendor Survey – Part 2",
    body: "A follow-up survey exploring how food businesses attract customers, build trust, operate, and grow. This survey is intended for vendors who have completed Part 1 or want to contribute deeper business insights.",
    href: SURVEY_VENDOR_P2,
    cta: "Take Survey",
    badge: "Business Validation",
  },
  {
    title: "Consumer Behaviour Survey",
    body: "Help us understand how people discover, trust, choose, and order food from local food businesses. Whether you frequently order food or only occasionally, your experiences are valuable.",
    href: SURVEY_CONSUMER,
    cta: "Take Survey",
    badge: "Consumer Research",
  },
] as const;

const PROGRESS_ITEMS = [
  "Vendor Research",
  "Consumer Research",
  "Product Validation",
  "MVP Development",
  "Launch Preparation",
] as const;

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

function CheckIcon() {
  return (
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
  );
}

export default function Download() {
  return (
    <LandingShell title="Help Shape Plokitch">
      {/* ── Hero ── */}
      <section className="pk-page-hero" aria-label="Help shape Plokitch">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h1
              className="pk-page-hero-title"
              style={{ fontSize: "clamp(42px,8vw,72px)", marginBottom: 24 }}
            >
              Help Shape Plokitch
            </h1>
            <p
              className="pk-page-hero-desc"
              style={{ fontSize: 18, maxWidth: 700, margin: "0 auto 32px" }}
            >
              We&apos;re building Plokitch alongside the people who will use it every day.
            </p>
            <p
              className="pk-page-hero-desc"
              style={{ maxWidth: 640, margin: "0 auto 40px" }}
            >
              Whether you run a food business or regularly order food, your experiences will
              help us build a platform that solves real problems&mdash;not assumptions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="pk-section" aria-label="Our mission">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <p
              className="pk-body"
              style={{ maxWidth: 640, margin: "0 auto", fontSize: 16, lineHeight: 1.7 }}
            >
              Our mission is to make discovering, ordering from, and growing local food
              businesses easier. Before launching, we&apos;re speaking directly with the people
              who matter most&mdash;food businesses and food consumers. Every response helps us
              make better product decisions and build something genuinely useful.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Survey Cards ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)", paddingTop: 60 }} aria-label="Surveys">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)" }}>
                Our Active Surveys
              </h2>
            </div>
          </Reveal>
          <div className="pk-dark-card-grid">
            {SURVEY_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <div className="pk-dark-listing-card">
                  <div className="pk-dark-listing-card-image-wrap">
                    <span className="pk-dark-listing-card-tag">{card.badge}</span>
                  </div>
                  <div className="pk-dark-listing-card-body">
                    <h3 className="pk-dark-listing-card-title">{card.title}</h3>
                    <p className="pk-dark-listing-card-excerpt">{card.body}</p>
                  </div>
                  <div className="pk-dark-listing-card-footer">
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pk-dark-listing-card-cta"
                    >
                      {card.cta}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Progress ── */}
      <section className="pk-section" aria-label="Building with real insights">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">Building Plokitch With Real Insights</h2>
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
              Rather than making assumptions, we&apos;re conducting structured customer discovery
              with both food businesses and consumers. The insights gathered through these surveys
              directly influence our product decisions, helping us build a trusted platform that
              works for everyone in the food ecosystem.
            </p>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: 16,
              maxWidth: 800,
              margin: "0 auto",
            }}
          >
            {PROGRESS_ITEMS.map((item) => (
              <Reveal key={item}>
                <div
                  className="pk-card-feature"
                  style={{ padding: 24, alignItems: "center", textAlign: "center" }}
                >
                  <div className="pk-icon-circle" aria-hidden="true">
                    <CheckIcon />
                  </div>
                  <h3 style={{ fontSize: 18 }}>{item}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coming Soon ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)" }} aria-label="Launching soon">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="pk-section-title" style={{ color: "var(--pk-cream)", marginBottom: 24 }}>
              Plokitch is Launching Soon
            </h2>
            <p
              className="pk-body"
              style={{
                color: "rgba(255,246,217,0.75)",
                maxWidth: 600,
                margin: "0 auto 32px",
                fontSize: 16,
              }}
            >
              The first version of Plokitch is currently being shaped by feedback from our
              community. Every survey response helps us prioritize the features that matter most
              before launch.
            </p>
            <span
              className="pk-tag"
              style={{ fontSize: 14, padding: "8px 24px", cursor: "default" }}
            >
              🚀 Coming Soon
            </span>
          </Reveal>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="pk-section" aria-label="Join our customer discovery journey">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="pk-section-title" style={{ marginBottom: 24 }}>
              Join Our Customer Discovery Journey
            </h2>
            <p
              className="pk-body"
              style={{ maxWidth: 600, margin: "0 auto 40px", fontSize: 16 }}
            >
              Whether you&apos;re building a food business or simply love discovering great food,
              we&apos;d love to hear your story. Help shape the future of Plokitch by
              participating in the survey that best describes you.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <SurveyButton href={SURVEY_VENDOR_P1} label="Vendor Survey – Part 1" />
              <SurveyButton href={SURVEY_VENDOR_P2} label="Vendor Survey – Part 2" variant="secondary" />
              <SurveyButton href={SURVEY_CONSUMER} label="Consumer Survey" />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
