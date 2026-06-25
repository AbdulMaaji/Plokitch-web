import { Link } from "react-router-dom";
import { Camera, Send, Share2, Mail } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Join Us", to: "/join" },
  { label: "Privacy Policy", to: "/contact" },
  { label: "Terms", to: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", icon: Camera, href: "#" },
  { label: "X / Twitter", icon: Send, href: "#" },
  { label: "Share", icon: Share2, href: "#" },
  { label: "Email", icon: Mail, href: "mailto:support@plokitch.app" },
];

export function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-sm">
            <span className="text-[#B8962E] font-extrabold text-2xl tracking-tight">Plokitch</span>
            <p className="text-white/55 text-[14px] leading-relaxed mt-3">
              Real food from real kitchens across Gombe — ordered fresh, delivered with pride.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-white/60 hover:text-white text-[14px] font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#B8962E] hover:border-[#B8962E]/40 transition-colors"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-white/45 text-[13px]">
            &copy; 2026 Plokitch. All rights reserved. Gombe, Nigeria.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
