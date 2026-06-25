import { Users, ShieldCheck, TrendingUp } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";

const VALUES = [
  {
    icon: Users,
    title: "Community First",
    body: "Every kitchen matters and every rider counts. We grow by lifting the people who cook, ride, and order with us.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Platform",
    body: "Clear pricing, fair commissions, and no hidden fees. What you see is what you pay — for customers and partners alike.",
  },
  {
    icon: TrendingUp,
    title: "Built Local, Scaling North",
    body: "We're starting in Gombe and building outward across northern Nigeria, one city and one kitchen at a time.",
  },
];

const TEAM = [
  { name: "Abdul", role: "Founder & CEO", initials: "A" },
  { name: "Muhammad Adam", role: "Head of Engineering", initials: "MA" },
  { name: "Dalhatu", role: "Operations Lead", initials: "D" },
  { name: "Nasir Ibrahim", role: "Software Engineer", initials: "NI" },
];

const STATS = [
  { value: "1 City", label: "Gombe State" },
  { value: "Launching 2026", label: "Our first season" },
  { value: "3-Sided Marketplace", label: "Customers · Vendors · Riders" },
];

export default function About() {
  return (
    <div className="plokitch-landing min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#0D1B2A] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <h1 className="text-white font-extrabold text-[34px] md:text-[48px] leading-[1.1]">
              We're Building the Food Future of Northern Nigeria
            </h1>
            <p className="text-white/60 text-[16px] md:text-[18px] leading-relaxed mt-6">
              Plokitch started in Gombe with a simple frustration: some of the best food in town
              comes from home kitchens nobody can find. We set out to connect those home chefs and
              local restaurants to hungry customers — and to remove the barriers that keep small
              food entrepreneurs from reaching the people who'd happily pay for their cooking.
            </p>
          </Reveal>
        </div>
        <div className="h-1.5 w-full bg-[#B8962E] mt-2" />
      </section>

      {/* MISSION & VALUES */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-[#0D1B2A] font-extrabold text-[30px] md:text-[40px] text-center">
              What We Stand For
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="bg-[#FAF6EC] rounded-2xl p-7 h-full border border-black/5">
                  <div className="w-12 h-12 rounded-xl bg-[#1B6B72]/10 flex items-center justify-center">
                    <v.icon size={24} className="text-[#1B6B72]" />
                  </div>
                  <h3 className="text-[#0D1B2A] font-bold text-[19px] mt-5">{v.title}</h3>
                  <p className="text-[#475569] text-[15px] leading-relaxed mt-2">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#FAF6EC] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-[#0D1B2A] font-extrabold text-[30px] md:text-[40px] text-center">
              The People Behind Plokitch
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 border-2 border-[#0D1B2A]/10 h-full text-center hover:border-[#B8962E]/50 transition-colors">
                  <div className="w-20 h-20 rounded-full mx-auto bg-[#0D1B2A] flex items-center justify-center">
                    <span className="text-[#B8962E] font-extrabold text-[22px]">{member.initials}</span>
                  </div>
                  <h3 className="text-[#B8962E] font-bold text-[18px] mt-5">{member.name}</h3>
                  <p className="text-[#1B6B72] text-[13px] font-semibold uppercase tracking-wide mt-1">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-[#0D1B2A] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {STATS.map((stat) => (
            <Reveal key={stat.value}>
              <div>
                <div className="text-[#B8962E] font-extrabold text-[28px] md:text-[34px]">{stat.value}</div>
                <p className="text-white/55 text-[14px] mt-2">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
