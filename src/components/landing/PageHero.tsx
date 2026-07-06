import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  description?: string;
  align?: "center" | "left";
  children?: ReactNode;
  compact?: boolean;
  className?: string;
};

export default function PageHero({
  title,
  description,
  align = "center",
  children,
  compact = false,
  className = "",
}: PageHeroProps) {
  return (
    <section
      className={`pk-page-hero pk-page-hero-${align}${compact ? " pk-page-hero-compact" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className={`pk-page-wrap${align === "left" ? " pk-page-wrap-wide" : ""}`}>
        {children}
        <h1 className="pk-page-hero-title">{title}</h1>
        {description && <p className="pk-page-hero-desc">{description}</p>}
      </div>
    </section>
  );
}
