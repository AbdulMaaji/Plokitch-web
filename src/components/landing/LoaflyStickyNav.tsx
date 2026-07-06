import { useEffect, useState } from "react";
import LoaflyNavBar from "@/components/landing/LoaflyNavBar";

type LoaflyStickyNavProps = {
  visible: boolean;
};

/** Dark sticky top nav — appears after hero scrolls out */
export function LoaflyStickyNav({ visible }: LoaflyStickyNavProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`loafly-sticky-nav-shell ${visible ? "loafly-sticky-nav-shell-visible" : ""}`}
      aria-hidden={!visible}
    >
      <LoaflyNavBar variant="sticky" />
    </div>
  );
}

export default LoaflyStickyNav;
