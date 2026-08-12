import { useEffect } from "react";

/** Cream landing palette on app/marketplace routes (not the dark shadcn default). */
export function useAppBody() {
  useEffect(() => {
    document.documentElement.classList.add("plokitch-app-active");
    document.body.classList.add("plokitch-app-active");
    return () => {
      document.documentElement.classList.remove("plokitch-app-active");
      document.body.classList.remove("plokitch-app-active");
    };
  }, []);
}

export default useAppBody;
