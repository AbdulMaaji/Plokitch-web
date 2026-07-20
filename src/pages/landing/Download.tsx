import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Download as DownloadIcon, Smartphone, ShieldCheck } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import { APK_URL, ROUTES } from "@/lib/routes";

const INSTALL_STEPS = [
  "Tap Download APK below and wait for the file to finish.",
  "Open your Downloads folder and tap the Plokitch APK.",
  "If prompted, allow installs from your browser (Settings → Install unknown apps).",
  "Open Plokitch, sign in, and start ordering from Gombe kitchens.",
] as const;

export default function Download() {
  const [params] = useSearchParams();
  const [version, setVersion] = useState(import.meta.env.VITE_APP_VERSION || "1.0.0");
  const onboarded = params.get("onboarded") === "1";

  useEffect(() => {
    fetch("https://api.github.com/repos/Icedmist/plokitch-app/releases/latest")
      .then((res) => res.json())
      .then((data) => {
        if (data?.tag_name) setVersion(data.tag_name.replace(/^v/, ""));
      })
      .catch(() => {});
  }, []);

  return (
    <LandingShell title="Download">
      <PageHero
        title="Get Plokitch on Android"
        description="Order from verified home kitchens in Gombe. One app for customers, vendors, and riders."
      />

      <section className="pk-section" aria-label="Download app">
        <div className="pk-page-wrap pk-download-wrap">
          {onboarded && (
            <Reveal>
              <div className="pk-download-banner" role="status">
                Your account is ready. Install the app and sign in with the email you used
                during onboarding.
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="pk-download-card">
              <div className="pk-download-card-icon" aria-hidden="true">
                <img src="/brand/plokitch-icon-main.svg" alt="" width={88} height={88} />
              </div>

              <p className="pk-download-version">Version {version}</p>
              <p className="pk-download-platform">
                <Smartphone size={18} strokeWidth={2} aria-hidden="true" />
                Android only — iOS coming later
              </p>

              <a href={APK_URL} className="pk-btn-primary pk-download-btn" download>
                <DownloadIcon size={20} strokeWidth={2} aria-hidden="true" />
                Download APK
              </a>

              <p className="pk-download-note">
                <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
                Verified build from Plokitch. Only download from this website.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="pk-download-steps">
              <h2 className="pk-section-title pk-download-steps-title">How to install</h2>
              <ol className="pk-download-steps-list">
                {INSTALL_STEPS.map((step, i) => (
                  <li key={step}>
                    <span className="pk-download-step-num">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal>
            <div className="pk-download-split">
              <div className="pk-download-split-card">
                <h3 className="pk-download-split-title">Hungry?</h3>
                <p className="pk-body">
                  Customers order and track deliveries in the Plokitch Android app.
                </p>
              </div>
              <div className="pk-download-split-card">
                <h3 className="pk-download-split-title">Kitchen or rider?</h3>
                <p className="pk-body">
                  Apply on our website first. Once approved, we&apos;ll send an invite — then
                  install the app and sign in.
                </p>
                <Link to={ROUTES.join} className="pk-link pk-download-join-link">
                  Apply on Join Us →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <p className="pk-download-help pk-body">
              Need help installing?{" "}
              <Link to={ROUTES.contact} className="pk-link">
                Contact support
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
