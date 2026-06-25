import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalLayoutProps {
  title: string;
  intro: ReactNode;
  effectiveDate: string;
  sections: LegalSection[];
  related?: { label: string; to: string };
}

/** Body paragraph. */
export function P({ children }: { children: ReactNode }) {
  return <p className="text-[#475569] text-[15px] leading-[1.75] mb-4">{children}</p>;
}

/** A labelled sub-heading inside a section (e.g. "Before Vendor Acceptance"). */
export function Sub({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[#0D1B2A] font-bold text-[16px] mt-6 mb-2">{children}</h3>
  );
}

/** Bulleted list with gold markers. */
export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[#475569] text-[15px] leading-[1.65]">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B8962E] shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Ordered (numbered) list. */
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-2.5 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[#475569] text-[15px] leading-[1.65]">
          <span className="shrink-0 font-bold text-[#1B6B72] tabular-nums">{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** A simple two-column disclosure table (used for data-sharing). */
export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto mb-4 rounded-xl border border-black/10">
      <table className="w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr className="bg-[#0D1B2A]">
            {columns.map((c) => (
              <th
                key={c}
                className="text-white font-semibold text-[13px] uppercase tracking-wide px-4 py-3"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? "bg-[#FAF6EC]" : "bg-white"}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 text-[14px] align-top border-t border-black/5 ${
                    j === 0 ? "font-semibold text-[#0D1B2A]" : "text-[#475569]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LegalLayout({
  title,
  intro,
  effectiveDate,
  sections,
  related,
}: LegalLayoutProps) {
  return (
    <div className="plokitch-landing min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#0D1B2A] py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <Reveal>
            <p className="text-[#B8962E] font-semibold text-[13px] uppercase tracking-[0.18em]">
              Plokitch Platform
            </p>
            <h1 className="text-white font-extrabold text-[32px] md:text-[46px] leading-[1.1] mt-3">
              {title}
            </h1>
            <p className="text-white/55 text-[14px] mt-4">Effective date: {effectiveDate}</p>
          </Reveal>
        </div>
        <div className="h-1.5 w-full bg-[#B8962E] mt-8" />
      </section>

      {/* BODY */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-[260px_1fr] gap-10 lg:gap-14">
          {/* Table of contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[#0D1B2A] font-bold text-[13px] uppercase tracking-wide mb-4">
                On this page
              </p>
              <nav className="space-y-1.5 border-l border-black/10 pl-4">
                {sections.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-[#475569] hover:text-[#1B6B72] text-[13.5px] leading-snug transition-colors"
                  >
                    {i + 1}. {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            <Reveal>
              <div className="text-[#475569] text-[15.5px] leading-[1.75] mb-10">{intro}</div>
            </Reveal>

            <div className="space-y-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="text-[#0D1B2A] font-extrabold text-[20px] md:text-[23px] mb-4">
                    <span className="text-[#B8962E]">{i + 1}.</span> {s.title}
                  </h2>
                  {s.content}
                </section>
              ))}
            </div>

            {related && (
              <div className="mt-14 pt-8 border-t border-black/10">
                <Link
                  to={related.to}
                  className="inline-flex items-center gap-2 text-[#1B6B72] font-semibold text-[15px] hover:text-[#0D1B2A] transition-colors"
                >
                  {related.label}
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
