import { useEffect, useState, type RefObject } from "react";

/**
 * Shows sticky nav when the hero section leaves the viewport.
 * Hides it again when user scrolls back into the hero.
 */
export function useLoaflyStickyNav(heroRef: RefObject<HTMLElement | null>) {
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStickyVisible(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "0px" }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroRef]);

  return stickyVisible;
}

export default useLoaflyStickyNav;
