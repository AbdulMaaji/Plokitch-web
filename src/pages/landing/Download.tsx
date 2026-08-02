import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faBullhorn, faFlask, faComments, faGift, faUtensils, faCheck, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { Reveal } from "@/components/landing/Reveal";
import { COMMUNITY_WHATSAPP } from "@/components/landing/constants";
import { SURVEYS } from "@/components/landing/surveysSpec";

const BENEFITS = [
  { icon: faRocket, title: "Early Access", desc: "Be among the first people invited to use Plokitch before public launch." },
  { icon: faBullhorn, title: "Launch Updates", desc: "Receive important announcements about our development progress, milestones, and launch timeline." },
  { icon: faFlask, title: "Beta Testing", desc: "Get exclusive invitations to test new features before everyone else." },
  { icon: faComments, title: "Help Shape the Product", desc: "Share feedback that directly influences future features and improvements." },
  { icon: faGift, title: "Early Community Benefits", desc: "Early members may receive exclusive launch rewards, recognition, and community-only opportunities." },
  { icon: faUtensils, title: "Be Part of the Journey", desc: "Follow the story of how Plokitch is being built from customer discovery to launch." },
] as const;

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

      {/* ── Which Survey Should I Take ── */}
      <section className="pk-section" aria-label="Which survey should I take">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">
                Which Survey Should I Take?
              </h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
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

      {/* ── Choose a Survey ── */}
      <section className="pk-section" aria-label="Choose a survey">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">Choose a Survey</h2>
              <p className="pk-body" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto", fontSize: 16 }}>
                Each survey opens on its own page, so you can take it without losing your place here. Pick the one that matches you and tap to begin.
              </p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
            {SURVEYS.map((survey, i) => (
              <Reveal key={survey.id} delay={i * 0.05}>
                <div className="pk-card-feature">
                  <span style={{ width: 44, textAlign: "center", color: "var(--pk-orange)", fontSize: 24 }}>
                    <FontAwesomeIcon icon={survey.icon} />
                  </span>
                  <h3>{survey.title}</h3>
                  <p>{survey.description}</p>
                  {survey.next && (
                    <p style={{ fontSize: 13, color: "rgba(255,246,217,0.6)" }}>
                      After submitting this survey, you&apos;ll be taken straight to Part 2.
                    </p>
                  )}
                  <Link to={survey.to} className="pk-btn-primary" style={{ marginTop: "auto", alignSelf: "center" }}>
                    Take the Survey
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Share With Others ── */}
      <section className="pk-section" aria-label="Share with others">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title">Share With Others</h2>
              <p className="pk-body" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto", fontSize: 16 }}>
                Know a food business owner or someone who regularly orders food? After completing your survey, help us reach more people by sharing this page with your friends, family, and network. The more perspectives we gather, the better we can build Plokitch for everyone.
              </p>
            </div>
            <div className="pk-form-panel" style={{ maxWidth: 640, margin: "0 auto" }}>
              <ShareNote />
              <div style={{ textAlign: "center", marginTop: 28 }}>
                <a href="#early-access" className="pk-btn-secondary" style={{ borderColor: "var(--pk-dark)", color: "var(--pk-dark)" }}>
                  Next: Join the Early Access Community
                  <FontAwesomeIcon icon={faArrowDown} style={{ marginLeft: 8 }} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Early Access Waitlist ── */}
      <section id="early-access" className="pk-section" style={{ background: "var(--pk-dark)" }} aria-label="Join the early access community">
        <div className="pk-page-wrap">
          <Reveal>
            <div className="pk-section-header">
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)" }}>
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
                <div className="pk-card-feature" style={{ textAlign: "center", alignItems: "center", background: "var(--pk-cream)" }}>
                  <span style={{ fontSize: 36, lineHeight: 1, color: "var(--pk-orange)" }}>
                    <FontAwesomeIcon icon={b.icon} />
                  </span>
                  <h3 style={{ color: "var(--pk-dark)" }}>{b.title}</h3>
                  <p style={{ color: "rgba(0,0,0,0.65)" }}>{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ textAlign: "center" }}>
              <p className="pk-body" style={{ maxWidth: 640, margin: "0 auto 20px", fontSize: 16, color: "rgba(255,246,217,0.75)" }}>
                Want to stay in the loop right now? Join our WhatsApp community for updates and direct access to the team.
              </p>
              <a href={COMMUNITY_WHATSAPP} target="_blank" rel="noopener noreferrer" className="pk-btn-primary">
                <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: 8 }} />
                Join our WhatsApp Community
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Coming Soon ── */}
      <section className="pk-section" aria-label="Launching soon">
        <div className="pk-page-wrap">
          <Reveal>
            <div
              className="pk-card-feature"
              style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", alignItems: "center", padding: "48px 32px" }}
            >
              <h2 className="pk-section-title" style={{ color: "var(--pk-cream)", fontSize: "clamp(28px,4vw,42px)", marginBottom: 16 }}>
                Plokitch is Launching Soon
              </h2>
              <p className="pk-body" style={{ color: "rgba(255,246,217,0.75)", fontSize: 16, lineHeight: 1.7, marginBottom: 24 }}>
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
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
