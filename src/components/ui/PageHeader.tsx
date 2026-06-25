import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Right-side CTA slot. */
  action?: ReactNode;
  /** Left accent border colour — teal when true, gold by default. */
  teal?: boolean;
}

/**
 * Reusable top-of-page header for product surfaces (chef / rider / customer).
 */
export function PageHeader({ title, subtitle, action, teal = false }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pl-4 py-1 ${
        teal ? "border-l-teal" : "border-l-gold"
      }`}
    >
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </motion.div>
  );
}

export default PageHeader;
