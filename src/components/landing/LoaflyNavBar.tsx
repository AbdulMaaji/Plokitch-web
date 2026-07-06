import { Link, useLocation } from "react-router-dom";
import { LOAFLY_NAV_LINKS } from "@/components/landing/homePageSpec";
import { TEMPLATE_IMAGES } from "@/components/landing/templateAssets";

type LoaflyNavBarProps = {
  /** hero = transparent row inside hero; sticky = full-width dark bar fixed at top */
  variant: "hero" | "sticky";
};

/** Shared Loafly nav — logo + cream pill links (hero & sticky variants) */
export function LoaflyNavBar({ variant }: LoaflyNavBarProps) {
  const { pathname } = useLocation();

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <nav
      className={`loafly-nav loafly-nav-${variant}`}
      aria-label={variant === "sticky" ? "Sticky navigation" : "Hero navigation"}
    >
      <div className="loafly-nav-inner">
        <Link to="/" className="loafly-nav-logo">
          <img src={TEMPLATE_IMAGES.logo} alt="Loafly" width={132} height={33} />
        </Link>

        <ul className="loafly-nav-pill">
          {LOAFLY_NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={`loafly-nav-link ${isActive(link.to) ? "loafly-nav-link-active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default LoaflyNavBar;
