type RotatedBadgeProps = {
  label: string;
  rotation?: number;
  /** Cream badge variant used in footer/newsletter */
  variant?: "gold" | "cream";
};

/** Loafly section label pill — gold bg, navy text, rotated */
export function RotatedBadge({ label, rotation = -20, variant = "gold" }: RotatedBadgeProps) {
  return (
    <div
      className="landing-rotated-badge-wrap"
      style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
    >
      <span className={`landing-rotated-badge landing-rotated-badge-${variant}`}>{label}</span>
    </div>
  );
}

export default RotatedBadge;
