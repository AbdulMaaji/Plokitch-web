import { Users, ShieldCheck, TrendingUp } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import WhatsAppOrderButton from "@/components/landing/WhatsAppOrderButton";
import { PLOKITCH_WHATSAPP } from "@/components/landing/constants";
import {
  SOCIAL_ICONS,
  SOCIAL_LABELS,
  type SocialPlatform,
} from "@/components/landing/SocialIcons";

const VALUES = [
  {
    icon: Users,
    title: "Community First",
    body: "Every kitchen matters and every customer counts. We grow by lifting the people who cook, order, and serve with us.",
  },
  {
    icon: ShieldCheck,
    title: "Fair & Clear",
    body: "Clear pricing, fair commissions, and no hidden fees. What you see is what you pay — for customers and partners alike.",
  },
  {
    icon: TrendingUp,
    title: "Built Local, Growing North",
    body: "We're starting in Gombe and building outward across northern Nigeria, one city and one kitchen at a time.",
  },
];

type TeamMember = {
  name: string;
  role: string;
  initials: string;
  socials: { platform: SocialPlatform; href: string }[];
};

const TEAM: TeamMember[] = [
  {
    name: "Abdulmumini Muhammad Bello",
    role: "Founder & CEO",
    initials: "AB",
    socials: [
      { platform: "instagram", href: "https://instagram.com/abdulmaajiofficial" },
      { platform: "x", href: "https://x.com/abmaajiofficial" },
      { platform: "linkedin", href: "https://www.linkedin.com/in/abdulmaajiofficial" },
      { platform: "facebook", href: "https://www.facebook.com/abdulmaajiofficial" },
      { platform: "github", href: "https://github.com/AbdulMaaji" },
      { platform: "youtube", href: "https://www.youtube.com/@abmaaji" },
    ],
  },
  {
    name: "Muhammad Adam Aliyu",
    role: "Head of Engineering",
    initials: "MA",
    socials: [
      { platform: "instagram", href: "https://www.instagram.com/_adam_alee" },
      { platform: "x", href: "https://x.com/_Adam_Alee" },
      { platform: "facebook", href: "https://www.facebook.com/muhammad.adamualiyu.311" },
      { platform: "linkedin", href: "https://www.linkedin.com/in/mohammed-aliyu-853a7a254" },
      { platform: "github", href: "https://github.com/Adams-404" },
    ],
  },
  {
    name: "Dalhatu Usman Aliyu",
    role: "Operations Lead",
    initials: "DU",
    socials: [
      { platform: "instagram", href: "https://www.instagram.com/_salyym_" },
      { platform: "x", href: "https://x.com/D_Saleem60" },
      { platform: "facebook", href: "https://www.facebook.com/DMSaleem10" },
      { platform: "linkedin", href: "https://www.linkedin.com/in/saleem-usman-115214202" },
      { platform: "github", href: "https://github.com/saleemu1409" },
    ],
  },
  {
    name: "Nasir Ibrahim Imam",
    role: "Software Engineer",
    initials: "NI",
    socials: [
      { platform: "instagram", href: "https://www.instagram.com/icedmist_" },
      { platform: "x", href: "https://x.com/icedmist0" },
      { platform: "facebook", href: "https://www.facebook.com/Icedmist" },
      { platform: "github", href: "https://github.com/Icedmist" },
      { platform: "linkedin", href: "https://www.linkedin.com/in/nasir-ibrahim-imam-403ba523b" },
    ],
  },
];

const STATS = [
  { value: "1 City", label: "Gombe State" },
  { value: "Launching 2026", label: "Our first season" },
  { value: "One Platform", label: "Customers · Vendors · WhatsApp" },
];

export default function About() {
  return (
    <LandingShell title="About">
      <PageHero
        title="We're Building the Food Future of Northern Nigeria"
        description="Plokitch started in Gombe with a simple frustration: some of the best food in town comes from home kitchens nobody can find. We set out to connect those home chefs and local restaurants to hungry customers — and to remove the barriers that keep small food entrepreneurs from reaching the people who'd happily pay for their cooking. Today, you discover those kitchens right here on Plokitch and order directly on WhatsApp — no app to install."
      />

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <h2 className="pk-section-title text-center">What We Stand For</h2>
          </Reveal>

          <div className="pk-page-grid-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="pk-card-feature">
                  <div className="pk-icon-circle">
                    <v.icon size={24} strokeWidth={2} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pk-section">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <h2 className="pk-section-title text-center">The People Behind Plokitch</h2>
          </Reveal>

          <div className="pk-page-grid-4">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <div className="pk-team-card">
                  <div className="pk-team-avatar">{member.initials}</div>
                  <h3 className="pk-team-name">{member.name}</h3>
                  <p className="pk-team-role">{member.role}</p>
                  <div className="flex items-center justify-center gap-2.5 mt-4">
                    {member.socials.map((s) => {
                      const Icon = SOCIAL_ICONS[s.platform];
                      const isPlaceholder = s.href === "#";
                      return (
                        <a
                          key={s.platform}
                          href={s.href}
                          {...(isPlaceholder
                            ? { "aria-disabled": true, tabIndex: -1 }
                            : { target: "_blank", rel: "noopener noreferrer" })}
                          aria-label={`${member.name} on ${SOCIAL_LABELS[s.platform]}`}
                          className="pk-link"
                          style={{ opacity: isPlaceholder ? 0.4 : 1 }}
                        >
                          <Icon size={17} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pk-page-section-dark">
        <div className="pk-page-wrap-full">
          <div className="pk-page-grid-3 text-center">
            {STATS.map((stat, i) => (
              <Reveal key={stat.value} delay={i * 0.08}>
                <div>
                  <div className="pk-stat-value">{stat.value}</div>
                  <p className="pk-body mt-3" style={{ color: "rgba(255, 246, 217, 0.55)" }}>
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <h2 className="pk-section-title text-center">Ready to eat?</h2>
            <p className="pk-body text-center mt-3 mx-auto" style={{ maxWidth: 560 }}>
              Discover Gombe&apos;s kitchens and order straight on WhatsApp — no app to install.
            </p>
            <div className="flex justify-center mt-7">
              <WhatsAppOrderButton
                phone={PLOKITCH_WHATSAPP}
                label="Order on WhatsApp"
                size="lg"
                comingSoon
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
