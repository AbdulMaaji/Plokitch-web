import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faBullhorn, faFlask, faComments, faGift, faUtensils, faKitchenSet, faBowlFood, faChartLine, faCheck, faChampagneGlasses } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { Reveal } from "@/components/landing/Reveal";

const TALLY_FORMS = [
  {
    id: "vendor-survey-part-1",
    title: "Vendor Survey – Part 1",
    desc: "Understand the journey of home cooks, caterers, restaurants, bakeries, dessert businesses, and food entrepreneurs. Topics include business journey, challenges, recognition, motivation, and growth aspirations.",
    src: "https://tally.so/embed/xXEv1J?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 4512,
  },
  {
    id: "vendor-survey-part-2",
    title: "Vendor Survey – Part 2",
    desc: "A follow-up survey exploring how food businesses attract customers, build trust, operate, and grow. This survey is intended for vendors who have completed Part 1 or want to contribute deeper business insights.",
    src: "https://tally.so/embed/obYQNX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 4788,
  },
  {
    id: "consumer-survey",
    title: "Consumer Behaviour Survey",
    desc: "Help us understand how people discover, trust, choose, and order food from local food businesses. Whether you frequently order food or only occasionally, your experiences are valuable.",
    src: "https://tally.so/embed/0Qzyr9?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 5913,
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
  const internal = href.startsWith("#");
  return (
    <a
      href={href}
      target={internal ? undefined : "_blank"}
      rel={internal ? undefined : "noopener noreferrer"}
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

const COMMUNITY_WHATSAPP = "https://chat.whatsapp.com/HQhPuZcwVss3cTJQ0O3wJR";

const BENEFITS = [
  { icon: faRocket, title: "Early Access", desc: "Be among the first people invited to use Plokitch before public launch." },
  { icon: faBullhorn, title: "Launch Updates", desc: "Receive important announcements about our development progress, milestones, and launch timeline." },
  { icon: faFlask, title: "Beta Testing", desc: "Get exclusive invitations to test new features before everyone else." },
  { icon: faComments, title: "Help Shape the Product", desc: "Share feedback that directly influences future features and improvements." },
  { icon: faGift, title: "Early Community Benefits", desc: "Early members may receive exclusive launch rewards, recognition, and community-only opportunities." },
  { icon: faUtensils, title: "Be Part of the Journey", desc: "Follow the story of how Plokitch is being built from customer discovery to launch." },
] as const;

const ROLES = ["Food Business", "Customer", "Both"] as const;

const SHARE_TEXT =
`🍽️ *Help shape Plokitch!*
We're building a platform for food businesses and food lovers—and we need your input.
👨‍🍳 Food business? Take our vendor surveys.
🍕 Love ordering food? Take our consumer survey.
⏱️ Takes just 2–5 minutes.
🔗 https://plokitch.app/surveys
💬 Join our community for launch updates:
https://chat.whatsapp.com/HQhPuZcwVss3cTJQ0O3wJR`;

function ShareNote() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SHARE_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SHARE_TEXT;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div style={{ marginTop: 24, borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: 20 }}>
      <p style={{ fontSize: 14, color: "rgba(0,0,0,0.5)", margin: "0 0 12px", lineHeight: 1.5 }}>
        Copy this ready-to-share message and send it to your contacts:
      </p>
      <div
        style={{
          background: "rgba(0,0,0,0.04)",
          borderRadius: 12,
          padding: "14px 16px",
          fontSize: 13,
          lineHeight: 1.6,
          textAlign: "left",
          color: "rgba(0,0,0,0.7)",
          whiteSpace: "pre-wrap",
          marginBottom: 12,
          fontFamily: "monospace",
        }}
      >
        {SHARE_TEXT}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="pk-btn-primary"
        style={{ fontSize: 13, padding: "10px 24px" }}
      >
        {copied ? (
          <>
            Copied! <FontAwesomeIcon icon={faCheck} style={{ marginLeft: 6 }} />
          </>
        ) : (
          "Copy Message"
        )}
      </button>
    </div>
  );
}

export default function Download() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const w = "https://tally.so/widgets/embed.js";
    const v = () => {
      if (typeof Tally !== "undefined") {
        Tally.loadEmbeds();
      } else {
        document.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((e) => {
          (e as HTMLIFrameElement).src = (e as HTMLIFrameElement).dataset.tallySrc || "";
        });
      }
    };
    if (typeof Tally !== "undefined") {
      v();
    } else if (!document.querySelector(`script[src="${w}"]`)) {
      const s = document.createElement("script");
      s.src = w;
      s.onload = v;
      s.onerror = v;
      document.body.appendChild(s);
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
  }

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
            <h2
              className="pk-page-hero-desc"
              style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 600, fontFamily: "var(--pk-font-headline)", color: "var(--pk-orange)", maxWidth: 700, margin: "0 auto 24px" }}
            >
              Build the Future of Food With Us
            </h2>
            <p
              className="pk-page-hero-desc"
              style={{ maxWidth: 680, margin: "0 auto 20px", fontSize: 17 }}
            >
              Plokitch is being built with the people who matter most&mdash;food businesses and the customers they serve.
            </p>
            <p
              className="pk-page-hero-desc"
              style={{ maxWidth: 680, margin: "0 auto 20px", fontSize: 17 }}
            >
              Before we launch, we&apos;re listening, learning, and validating our ideas through customer research. Every response helps us make better decisions and build a platform that solves real problems for both vendors and consumers.
            </p>
            <p
              className="pk-page-hero-desc"
              style={{ maxWidth: 640, margin: "0 auto 40px", fontSize: 16 }}
            >
              Whether you run a food business or enjoy ordering food, your experience can help shape what Plokitch becomes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="pk-section" aria-label="How it works">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">How It Works</h2>
              <p className="pk-body" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto", fontSize: 16 }}>
                All three surveys are available on this page. Simply choose the one that matches you and complete it below.
              </p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
            <Reveal>
              <a href="#vendor-survey-part-1" className="pk-card-feature" style={{ textDecoration: "none" }}>
                <span style={{ width: 44, textAlign: "center", color: "var(--pk-orange)", fontSize: 24 }}>
                  <FontAwesomeIcon icon={faKitchenSet} />
                </span>
                <h3>Vendor Survey – Part 1</h3>
                <p>For home cooks, caterers, restaurants, bakeries, dessert businesses, and other food entrepreneurs. Share your business journey, challenges, and experiences.</p>
              </a>
            </Reveal>
            <Reveal delay={0.05}>
              <a href="#vendor-survey-part-2" className="pk-card-feature" style={{ textDecoration: "none" }}>
                <span style={{ width: 44, textAlign: "center", color: "var(--pk-orange)", fontSize: 24 }}>
                  <FontAwesomeIcon icon={faChartLine} />
                </span>
                <h3>Vendor Survey – Part 2</h3>
                <p>If you&apos;ve completed Part 1, continue with Part 2. This survey explores business growth, customer acquisition, trust, operations, and the tools that would help your business succeed.</p>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <a href="#consumer-survey" className="pk-card-feature" style={{ textDecoration: "none" }}>
                <span style={{ width: 44, textAlign: "center", color: "var(--pk-orange)", fontSize: 24 }}>
                  <FontAwesomeIcon icon={faBowlFood} />
                </span>
                <h3>Consumer Behaviour Survey</h3>
                <p>For anyone who enjoys ordering food. Help us understand how people discover food businesses, what builds trust, and what makes ordering food a great experience.</p>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Embedded Tally Forms ── */}
      {TALLY_FORMS.map((form) => (
        <section key={form.title} id={form.id} className="pk-section" aria-label={form.title}>
          <div className="pk-page-wrap" style={{ maxWidth: 780 }}>
            <Reveal>
              <div className="pk-section-header" style={{ textAlign: "left", alignItems: "flex-start" }}>
                <h2 className="pk-section-title">
                  <a href={`#${form.id}`} style={{ color: "inherit", textDecoration: "none" }}>{form.title}</a>
                </h2>
                <p className="pk-body" style={{ fontSize: 15, maxWidth: 640 }}>
                  {form.desc}
                </p>
              </div>
            </Reveal>
            <Reveal>
              <iframe
                data-tally-src={form.src}
                loading="lazy"
                width="100%"
                height={form.height}
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title={form.title}
                style={{ borderRadius: 16 }}
              />
            </Reveal>
          </div>
        </section>
      ))}

      {/* ── Which Survey Should I Take ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)" }} aria-label="Which survey should I take">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)" }}>
                Which Survey Should I Take?
              </h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16, maxWidth: 860, margin: "0 auto" }}>
            <Reveal>
              <div className="pk-card-feature">
                <h3>If you run a food business</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "8px 0 4px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "rgba(255,246,217,0.85)" }}>
                    <FontAwesomeIcon icon={faCheck} style={{ color: "var(--pk-orange)" }} />
                    Vendor Survey – Part 1
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "rgba(255,246,217,0.85)" }}>
                    <FontAwesomeIcon icon={faCheck} style={{ color: "var(--pk-orange)" }} />
                    Vendor Survey – Part 2
                  </span>
                </div>
                <p>Both surveys together give us a complete understanding of your business and help us build better tools for food entrepreneurs.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="pk-card-feature">
                <h3>If you order food</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "8px 0 4px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "rgba(255,246,217,0.85)" }}>
                    <FontAwesomeIcon icon={faCheck} style={{ color: "var(--pk-orange)" }} />
                    Consumer Behaviour Survey
                  </span>
                </div>
                <p>Your feedback helps us improve how people discover, choose, and order from local food businesses.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Before You Start ── */}
      <section className="pk-section" aria-label="Before you start">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">Before You Start</h2>
            </div>
            <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                "Each survey takes approximately 2–5 minutes.",
                "Answer as honestly as possible—there are no right or wrong answers.",
                "Your responses are used only for research and product development.",
                "Every response directly influences the future of Plokitch.",
              ].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 16, lineHeight: 1.6 }}>
                  <FontAwesomeIcon icon={faCheck} style={{ color: "var(--pk-orange)", marginTop: 5, flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Stay Connected ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)" }} aria-label="Stay connected">
        <div className="pk-page-wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 className="pk-section-title" style={{ color: "var(--pk-cream)", marginBottom: 24 }}>
              Stay Connected
            </h2>
            <p
              className="pk-body"
              style={{ color: "rgba(255,246,217,0.75)", maxWidth: 600, margin: "0 auto 32px", fontSize: 16, lineHeight: 1.7 }}
            >
              Join our WhatsApp community to receive product updates, launch announcements, behind-the-scenes progress, and opportunities to share feedback directly with the team.
            </p>
            <a href={COMMUNITY_WHATSAPP} target="_blank" rel="noopener noreferrer" className="pk-btn-primary">
              <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: 8 }} />
              Join Plokitch Community on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── Share With Others ── */}
      <section className="pk-section" aria-label="Share with others">
        <div className="pk-page-wrap" style={{ maxWidth: 720 }}>
          <Reveal>
            <div className="pk-form-panel">
              <h3 style={{ fontFamily: "var(--pk-font-headline)", fontSize: 22, margin: "0 0 12px", color: "var(--pk-dark)" }}>
                Share With Others
              </h3>
              <p style={{ fontSize: 15, color: "rgba(0,0,0,0.6)", margin: "0 0 20px", lineHeight: 1.7 }}>
                Know a food business owner or someone who regularly orders food? After completing your survey, help us reach more people by sharing this page with your friends, family, and network. The more perspectives we gather, the better we can build Plokitch for everyone.
              </p>
              <ShareNote />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Early Access Waitlist ── */}
      <section className="pk-section" style={{ background: "var(--pk-dark)", paddingTop: 60 }} aria-label="Join the early access community">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)", fontSize: "clamp(32px,5vw,48px)" }}>
                Join the Plokitch Early Access Community
              </h2>
            </div>
            <p className="pk-body" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 32px", fontSize: 16, color: "rgba(255,246,217,0.8)" }}>
              Help shape the future of Plokitch and be among the first to experience the platform when we launch.
            </p>
            <p className="pk-body" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px", fontSize: 16, color: "rgba(255,246,217,0.65)" }}>
              Whether you&apos;re a food business or someone who loves discovering great food, we&apos;d love to keep you updated on our journey.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, marginBottom: 48 }}>
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.05}>
                <div className="pk-card-feature" style={{ textAlign: "center", alignItems: "center" }}>
                  <span style={{ fontSize: 36, lineHeight: 1, color: "var(--pk-orange)" }}>
                    <FontAwesomeIcon icon={b.icon} />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ maxWidth: 560, margin: "0 auto" }}>
              {submitted ? (
                <div className="pk-form-success" style={{ padding: "48px 24px" }}>
                  <span style={{ fontSize: 40, display: "block", marginBottom: 16, color: "var(--pk-orange)" }}>
                    <FontAwesomeIcon icon={faChampagneGlasses} />
                  </span>
                  <h3 style={{ fontFamily: "var(--pk-font-headline)", fontSize: 24, color: "var(--pk-cream)", margin: "0 0 12px" }}>
                    Welcome to the Plokitch Early Access Community!
                  </h3>
                  <p style={{ fontSize: 16, color: "rgba(255,246,217,0.75)", margin: 0, lineHeight: 1.7 }}>
                    Thanks for joining us. We&apos;ll keep you updated as we build, test, and prepare for launch.
                  </p>
                  <p style={{ marginTop: 24 }}>
                    <a href={COMMUNITY_WHATSAPP} target="_blank" rel="noopener noreferrer" className="pk-btn-secondary" style={{ borderColor: "var(--pk-cream)", color: "var(--pk-cream)" }}>
                      <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: 8 }} />
                      Join our WhatsApp Community
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div>
                    <label className="pk-label" style={{ color: "rgba(255,246,217,0.8)" }}>Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pk-field"
                      style={{ background: "rgba(255,246,217,0.08)", border: "1px solid rgba(255,246,217,0.2)", color: "var(--pk-cream)" }}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="pk-label" style={{ color: "rgba(255,246,217,0.8)" }}>Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pk-field"
                      style={{ background: "rgba(255,246,217,0.08)", border: "1px solid rgba(255,246,217,0.2)", color: "var(--pk-cream)" }}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="pk-label" style={{ color: "rgba(255,246,217,0.8)" }}>Phone Number <span style={{ opacity: 0.5 }}>(optional)</span></label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pk-field"
                      style={{ background: "rgba(255,246,217,0.08)", border: "1px solid rgba(255,246,217,0.2)", color: "var(--pk-cream)" }}
                      placeholder="+234 XXX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="pk-label" style={{ color: "rgba(255,246,217,0.8)" }}>Role</label>
                    <select
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="pk-field"
                      style={{ background: "rgba(255,246,217,0.08)", border: "1px solid rgba(255,246,217,0.2)", color: "var(--pk-cream)", cursor: "pointer" }}
                    >
                      <option value="" style={{ background: "var(--pk-dark)", color: "var(--pk-cream)" }}>Select your role</option>
                      {ROLES.map((r) => (
                        <option key={r} value={r} style={{ background: "var(--pk-dark)", color: "var(--pk-cream)" }}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="pk-btn-primary"
                    style={{ marginTop: 8, width: "100%" }}
                    disabled={!name || !email || !role}
                  >
                    Join the Early Access Community
                  </button>
                  <p style={{ textAlign: "center", fontSize: 13, color: "rgba(255,246,217,0.45)", margin: "8px 0 0" }}>
                    No spam. We&apos;ll only contact you with meaningful updates about Plokitch, research opportunities, beta access, and launch announcements.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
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
              <FontAwesomeIcon icon={faRocket} style={{ marginRight: 8 }} />
              Coming Soon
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
              <SurveyButton href="#vendor-survey-part-1" label="Vendor Survey – Part 1" />
              <SurveyButton href="#vendor-survey-part-2" label="Vendor Survey – Part 2" variant="secondary" />
              <SurveyButton href="#consumer-survey" label="Consumer Survey" />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
