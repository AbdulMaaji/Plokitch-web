import type { ReactNode } from "react";
import "@/styles/plokitch-home.css";
import Navbar from "@/components/landing/Navbar";
import { useLandingBody } from "@/components/landing/useLandingBody";
import { usePageTitle } from "@/components/landing/usePageTitle";

type LandingShellProps = {
  children: ReactNode;
  /** Short page name for the browser tab, e.g. "About" → "About — Plokitch" */
  title?: string;
};

export default function LandingShell({ children, title }: LandingShellProps) {
  useLandingBody();
  usePageTitle(title);

  return (
    <div className="plokitch-landing pk-home-page min-h-screen">
      <Navbar />
      {children}
    </div>
  );
}
