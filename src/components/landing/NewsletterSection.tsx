import { useState } from "react";
import { NEWSLETTER_SECTION } from "@/components/landing/plokitchHomeSpec";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  return (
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
        {done ? (
          <p className="pk-newsletter-desc" style={{ color: "var(--pk-orange)" }}>
            You&apos;re subscribed.
          </p>
        ) : (
          <form className="pk-newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder={NEWSLETTER_SECTION.placeholder}
              className="pk-newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="pk-newsletter-btn">
              {NEWSLETTER_SECTION.submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
