import { Link } from "react-router-dom";
import NewsletterSection from "@/components/landing/NewsletterSection";
import { FOOTER, SITE_TAGLINE } from "@/components/landing/plokitchHomeSpec";
import { PLOKITCH_WHATSAPP } from "@/components/landing/constants";
import { waLink, conciergePrefill } from "@/lib/whatsapp";

export function Footer() {
  return (
    <>
      <NewsletterSection />
      <footer className="pk-footer">
      <img src={FOOTER.decorLeft} alt="" className="pk-footer-decor pk-footer-decor-left" aria-hidden="true" />
      <img src={FOOTER.decorRight} alt="" className="pk-footer-decor pk-footer-decor-right" aria-hidden="true" />

      <div className="pk-footer-grid">
        <div>
          <Link to="/" className="pk-footer-logo">
            <img
              src="/brand/plokitch-logo.svg"
              alt="Plokitch"
              width={137}
              height={32}
              className="pk-footer-logo-img"
            />
          </Link>
          <p className="pk-footer-tagline">{SITE_TAGLINE}</p>
          <p className="pk-footer-text">{FOOTER.address}</p>
          <p className="pk-footer-text">
            <a href={`mailto:${FOOTER.email}`}>{FOOTER.email}</a>
          </p>
        </div>

        <div>
          <p className="pk-footer-heading">Main Page</p>
          <ul className="pk-footer-links">
            {FOOTER.mainLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="pk-footer-heading">Other Pages</p>
          <ul className="pk-footer-links">
            {FOOTER.otherLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="pk-footer-heading">Follow Us</p>
          <ul className="pk-footer-links">
            {FOOTER.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={waLink(PLOKITCH_WHATSAPP, conciergePrefill())} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pk-footer-bar">
        <span>Designed by Plokitch Team</span>
        <span>Copyright © Plokitch, All rights reserved</span>
        <span>plokitch.app</span>
      </div>
    </footer>
    </>
  );
}

export default Footer;
