import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/components/landing/plokitchHomeSpec";
import { ROUTES } from "@/lib/routes";
import { useLandingBody } from "@/components/landing/useLandingBody";

export function Navbar() {
  useLandingBody();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className="pk-nav"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "#150702",
      }}
    >
      <div className="pk-nav-inner">
        <Link to="/" className="pk-nav-logo">
          <img
            src="/brand/plokitch-logo.svg"
            alt="Plokitch"
            width={137}
            height={32}
            className="pk-nav-logo-img"
          />
        </Link>

        <ul className="pk-nav-pill">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`pk-nav-link ${isActive(link.to) ? "pk-nav-link-active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="pk-nav-actions">
          <Link to="/join" className="pk-btn-join">
            Join Us
          </Link>
          <Link to={ROUTES.download} className="pk-btn-signin">
            Coming Soon
          </Link>
        </div>

        <button
          type="button"
          className="pk-nav-menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} strokeWidth={2} />
        </button>
      </div>

      {mobileOpen && (
        <div className="pk-mobile-drawer" onClick={() => setMobileOpen(false)} role="presentation">
          <div className="pk-mobile-panel" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={22} color="#fff6d9" />
            </button>
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <Link to="/join">Join Us</Link>
            <Link to={ROUTES.download}>Coming Soon</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
