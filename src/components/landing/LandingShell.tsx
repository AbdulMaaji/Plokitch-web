import type { ReactNode } from "react";
import "@/styles/plokitch-home.css";
import Navbar from "@/components/landing/Navbar";
import { useLandingBody } from "@/components/landing/useLandingBody";

type LandingShellProps = {
  children: ReactNode;
};

export default function LandingShell({ children }: LandingShellProps) {
  useLandingBody();

  return (
    <div className="plokitch-landing pk-home-page min-h-screen">
      <Navbar />
      {children}
    </div>
  );
}
