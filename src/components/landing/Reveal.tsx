import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION } from "@/components/landing/constants";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Loafly appear-on-scroll: spring, opacity 0.001 → 1, y 200 → 0, 1s, bounce 0. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: MOTION.revealInitialOpacity, y: MOTION.revealInitialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: MOTION.revealType,
        duration: MOTION.revealDuration,
        bounce: MOTION.revealBounce,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
