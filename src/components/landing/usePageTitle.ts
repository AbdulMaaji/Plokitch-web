import { useEffect } from "react";

const DEFAULT_TITLE = "Plokitch — Where Flavour Finds You";

/** Sets `document.title` for marketing pages. Pass a short page name (e.g. "About"). */
export function usePageTitle(pageName?: string) {
  useEffect(() => {
    document.title = pageName ? `${pageName} — Plokitch` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [pageName]);
}

export { DEFAULT_TITLE };
