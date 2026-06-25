import { Link } from "react-router-dom";
import { SOCIAL_ICONS, SOCIAL_LABELS, type SocialPlatform } from "@/components/landing/SocialIcons";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Join Us", to: "/join" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

const SOCIALS: { platform: SocialPlatform; href: string }[] = [
  { platform: "instagram", href: "https://instagram.com/plokitch" },
  { platform: "linkedin", href: "https://www.linkedin.com/company/plokitch" },
  { platform: "facebook", href: "https://www.facebook.com/profile.php?id=61590660693142" },
  { platform: "tiktok", href: "https://www.tiktok.com/@plokitch7" },
  { platform: "youtube", href: "https://www.youtube.com/@Plokitch" },
  { platform: "x", href: "https://x.com/plokitch" },
];

export function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-16 py-14">
        <div className="flex flex-col md:flex-row md:flex-nowrap md:items-center md:justify-between gap-8 md:gap-6">
          <div className="max-w-sm md:shrink min-w-0">
            <span className="text-[#B8962E] font-extrabold text-2xl tracking-tight">Plokitch</span>
            <p className="text-white/55 text-[14px] leading-relaxed mt-3">
              Real food from real kitchens across Gombe — ordered fresh, delivered with pride.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-nowrap gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-white/60 hover:text-white text-[14px] font-medium transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap md:flex-nowrap md:shrink-0 whitespace-nowrap">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.platform];
              return (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={SOCIAL_LABELS[s.platform]}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#B8962E] hover:border-[#B8962E]/40 transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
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
