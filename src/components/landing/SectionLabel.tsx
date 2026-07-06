type SectionLabelProps = {
  children: string;
  dark?: boolean;
};

/** Loafly section eyebrow — CATEGORY, TESTIMONIAL, BAKERS, etc. */
export function SectionLabel({ children, dark = false }: SectionLabelProps) {
  return (
    <p
      className="landing-section-label"
      style={{ color: dark ? "var(--landing-gold)" : "var(--landing-gold)" }}
    >
      {children}
    </p>
  );
}

export default SectionLabel;
