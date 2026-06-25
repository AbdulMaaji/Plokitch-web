import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { SOCIAL_ICONS, type SocialPlatform } from "@/components/landing/SocialIcons";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Join Us", to: "/join" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

const SOCIALS: { platform: SocialPlatform; label: string; href: string }[] = [
  { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590660693142" },
  { platform: "x", label: "Twitter / X", href: "https://x.com/plokitch" },
  { platform: "instagram", label: "Instagram", href: "https://instagram.com/plokitch" },
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/plokitch" },
];

const titleCls = "text-xs uppercase tracking-wider text-white/45 mb-3";
const linkCls = "text-sm text-white/70 hover:text-[#B8962E] transition-colors duration-200";

export function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-16 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
          {/* Column 1 — Brand (anchor) */}
          <div className="text-center md:text-left">
            <span className="text-[#B8962E] font-extrabold text-2xl tracking-tight">Plokitch</span>
            <p className="text-white/55 text-[14px] leading-relaxed mt-4 max-w-sm mx-auto md:mx-0">
              Real food from real kitchens across Gombe — ordered fresh, delivered with pride.
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h3 className={titleCls}>Navigation</h3>
            <nav className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <Link key={link.label} to={link.to} className={linkCls}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 — Connect */}
          <div>
            <h3 className={titleCls}>Connect With Us</h3>
            <div className="flex flex-col gap-3">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.platform];
                return (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-[#B8962E] transition-colors duration-200"
                  >
                    <Icon size={15} />
                    <span>{s.label}</span>
                  </a>
                );
              })}
              <a
                href="mailto:support@plokitch.app"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[#B8962E] transition-colors duration-200"
              >
                <Mail size={15} />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>

        <p className="text-white/45 text-[13px] text-center mt-12 pt-6 border-t border-white/10">
          &copy; 2026 Plokitch. All rights reserved. Gombe, Nigeria.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
