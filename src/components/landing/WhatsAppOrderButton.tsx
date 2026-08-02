import type { CSSProperties } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { waLink } from "@/lib/whatsapp";

type WhatsAppOrderButtonProps = {
  phone: string;
  text?: string;
  label?: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  comingSoon?: boolean;
};

const SIZE_STYLE: Record<NonNullable<WhatsAppOrderButtonProps["size"]>, CSSProperties | undefined> = {
  sm: { padding: "9px 18px", fontSize: 13 },
  md: undefined,
  lg: { padding: "20px 30px", fontSize: 18 },
};

const DISABLED_STYLE: CSSProperties = { opacity: 0.6, cursor: "not-allowed" };

export default function WhatsAppOrderButton({
  phone,
  text,
  label = "Order on WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
  comingSoon = false,
}: WhatsAppOrderButtonProps) {
  const baseClass = `${variant === "primary" ? "pk-btn-primary" : "pk-btn-secondary"} ${className}`.trim();

  if (comingSoon) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={baseClass}
        style={SIZE_STYLE[size] ? { ...SIZE_STYLE[size], ...DISABLED_STYLE } : DISABLED_STYLE}
      >
        Coming Soon
      </button>
    );
  }

  return (
    <a
      href={waLink(phone, text)}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClass}
      style={SIZE_STYLE[size]}
    >
      <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
      {label}
    </a>
  );
}
