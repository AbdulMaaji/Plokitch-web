import { useEffect } from "react";

/** Isolate landing pages from app-wide body theme (bg-background / text-foreground). */
export function useLandingBody(options?: { extraction?: boolean }) {
  useEffect(() => {
    document.documentElement.classList.add("plokitch-landing-active");
    document.body.classList.add("plokitch-landing-active");
    if (options?.extraction) {
      document.documentElement.classList.add("loafly-extraction-active");
    }
    return () => {
      document.documentElement.classList.remove("plokitch-landing-active");
      document.body.classList.remove("plokitch-landing-active");
      document.documentElement.classList.remove("loafly-extraction-active");
    };
  }, [options?.extraction]);
}

export default useLandingBody;
