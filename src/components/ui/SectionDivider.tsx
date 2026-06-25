interface SectionDividerProps {
  color?: "gold" | "teal";
  className?: string;
}

/**
 * Thin gold or teal horizontal rule between page sections.
 */
export function SectionDivider({ color = "gold", className = "" }: SectionDividerProps) {
  return (
    <div
      className={`h-px w-full opacity-20 ${
        color === "teal" ? "bg-teal" : "bg-gold"
      } ${className}`}
    />
  );
}

export default SectionDivider;
