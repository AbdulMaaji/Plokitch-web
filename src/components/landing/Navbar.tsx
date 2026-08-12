import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/components/landing/plokitchHomeSpec";
import { ROUTES, getDashboardPath, normalizeUserRole } from "@/lib/routes";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { useSession, signOut } from "@/lib/auth";
import { toast } from "sonner";

export function Navbar() {
  useLandingBody();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session } = useSession();

  const user = session?.user;
  const userRole = normalizeUserRole((user as { role?: string } | undefined)?.role ?? "customer");
  const accountPath = user ? getDashboardPath(userRole) : ROUTES.login;
  const isLoggedIn = !!user;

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
        background: "var(--pk-dark)",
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
          {isLoggedIn ? (
            <>
              <Link to={accountPath} className="pk-btn-signin">
                Account
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  toast.success("Signed out");
                }}
                className="pk-btn-primary"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to={ROUTES.login} className="pk-btn-signin">
                Sign in
              </Link>
              <Link to={ROUTES.join} className="pk-btn-join">
                Join Us
              </Link>
              <Link to={ROUTES.download} className="pk-btn-signin">
                Surveys
              </Link>
            </>
          )}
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
              <X size={22} color="var(--pk-cream)" />
            </button>
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            {isLoggedIn ? (
              <>
                <Link to={accountPath}>Account</Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    toast.success("Signed out");
                  }}
                  className="text-left"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to={ROUTES.login}>Sign in</Link>
                <Link to={ROUTES.join}>Join Us</Link>
                <Link to={ROUTES.download}>Surveys</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
