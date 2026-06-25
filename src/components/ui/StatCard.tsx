import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  /** Optional trend text, e.g. "↑ 12%". */
  trend?: string;
  /** Green when true (default), red when false. */
  trendPositive?: boolean;
  /** Top accent colour. */
  accent?: "gold" | "teal";
  /** Stagger index for entrance animation. */
  index?: number;
}

/**
 * Metric card shared across the chef, rider, and customer dashboards.
 */
export function StatCard({
  label,
  value,
  icon,
  trend,
  trendPositive = true,
  accent = "gold",
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card-surface relative overflow-hidden p-5 pt-6"
    >
      {/* 2px top accent border */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5",
          accent === "teal" ? "bg-teal" : "bg-gold"
        )}
      />

      {icon && (
        <div className="absolute top-4 right-4 text-muted-foreground/70 [&_svg]:size-4">
          {icon}
        </div>
      )}

      <div className="text-2xl font-bold text-foreground leading-none">{value}</div>
      <div className="text-sm text-muted-foreground mt-1.5">{label}</div>

      {trend && (
        <div
          className={cn(
            "inline-flex items-center mt-3 text-xs font-semibold px-2 py-0.5 rounded-full",
            trendPositive
              ? "text-emerald-500 bg-emerald-500/10"
              : "text-red-500 bg-red-500/10"
          )}
        >
          {trend}
        </div>
      )}
    </motion.div>
  );
}

export default StatCard;
