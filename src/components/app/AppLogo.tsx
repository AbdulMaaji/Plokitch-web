import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function AppLogo({ className, to = "/discover" }: { className?: string; to?: string }) {
  return (
    <Link to={to} className={cn("inline-flex shrink-0 items-center", className)}>
      <img
        src="/brand/plokitch-logo.svg"
        alt="Plokitch"
        width={137}
        height={32}
        className="h-8 w-auto"
      />
    </Link>
  );
}
