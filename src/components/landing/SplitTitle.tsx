type SplitTitleProps = {
  lines: [string, string];
  /** Hero titles use cream on navy; section titles use navy on cream */
  variant?: "hero" | "section";
  className?: string;
};

/** Loafly split title — two lines, uppercase Lilita One */
export function SplitTitle({ lines, variant = "section", className = "" }: SplitTitleProps) {
  const Tag = variant === "hero" ? "h1" : "h2";
  const cls = `landing-split-title ${variant === "hero" ? "landing-split-title-hero" : "landing-split-title-section"} ${className}`;

  return (
    <Tag className={cls}>
      <span className="block">{lines[0]}</span>
      <span className="block">{lines[1]}</span>
    </Tag>
  );
}

export default SplitTitle;
