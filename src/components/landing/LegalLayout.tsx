import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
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

export function P({ children }: { children: ReactNode }) {
  return <p className="pk-body mb-4">{children}</p>;
}

export function Sub({ children }: { children: ReactNode }) {
  return <h3 className="pk-legal-sub">{children}</h3>;
}

export function LegalLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="pk-link">
      {children}
    </Link>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="pk-legal-list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="pk-legal-list">
      {items.map((item, i) => (
        <li key={i}>
          <span style={{ fontWeight: 600, color: "var(--pk-dark)", marginRight: 4 }}>{i + 1}.</span>
          {item}
        </li>
      ))}
    </ol>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="pk-legal-table-wrap">
      <table className="pk-legal-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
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
    <LandingShell title={title}>
      <PageHero title={title} align="left" description={`Effective date: ${effectiveDate}`}>
        <p className="pk-caption" style={{ color: "var(--pk-orange)" }}>
          Plokitch
        </p>
      </PageHero>

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-legal-grid">
          <aside className="pk-legal-nav">
            <p className="pk-caption mb-4">On this page</p>
            <nav>
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>
                  {i + 1}. {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            <Reveal>
              <div className="pk-body mb-10">{intro}</div>
            </Reveal>

            <div className="space-y-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="pk-legal-section scroll-mt-28">
                  <h2>
                    <span style={{ color: "var(--pk-orange)" }}>{i + 1}.</span> {s.title}
                  </h2>
                  {s.content}
                </section>
              ))}
            </div>

            {related && (
              <div className="mt-14 pt-8" style={{ borderTop: "1px solid var(--pk-divider)" }}>
                <Link to={related.to} className="pk-link inline-flex items-center gap-2">
                  {related.label}
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
