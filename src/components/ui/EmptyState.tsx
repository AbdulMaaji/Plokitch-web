import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

/**
 * Centered empty / zero-state placeholder for product surfaces.
 */
export function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <Reveal className="flex flex-col items-center justify-center text-center py-16 px-6">
      {icon && (
        <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center text-teal mb-4 [&_svg]:size-6">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {subtitle && (
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">{subtitle}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </Reveal>
  );
}

export default EmptyState;
