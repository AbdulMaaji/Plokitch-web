import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Check, Loader2 } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import type { SurveyDef } from "@/components/landing/surveysSpec";
import { ROUTES } from "@/lib/routes";

type SurveyPageProps = {
  survey: SurveyDef;
};

export default function SurveyPage({ survey }: SurveyPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const handledRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!submitted || !survey.next) return;
    const timer = window.setTimeout(() => {
      setRedirecting(true);
      navigate(survey.next!.to);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [submitted, survey.next, navigate]);

  useEffect(() => {
    const w = "https://tally.so/widgets/embed.js";
    const v = () => {
      if (typeof Tally !== "undefined") {
        Tally.loadEmbeds();
      } else {
        document.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((e) => {
          (e as HTMLIFrameElement).src = (e as HTMLIFrameElement).dataset.tallySrc || "";
        });
      }
    };
    if (typeof Tally !== "undefined") {
      v();
    } else if (!document.querySelector(`script[src="${w}"]`)) {
      const s = document.createElement("script");
      s.src = w;
      s.onload = v;
      s.onerror = v;
      document.body.appendChild(s);
    }
  }, []);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (handledRef.current) return;
      const raw = event.data as unknown;
      let formId: string | undefined;
      if (typeof raw === "string") {
        if (!raw.includes("Tally.FormSubmitted")) return;
        try {
          const data = JSON.parse(raw) as { event?: string; payload?: { formId?: string } };
          if (data.event !== "Tally.FormSubmitted") return;
          formId = data.payload?.formId;
        } catch {
          return;
        }
      } else if (raw && typeof raw === "object") {
        const data = raw as { event?: string; payload?: { formId?: string } };
        if (data.event !== "Tally.FormSubmitted") return;
        formId = data.payload?.formId;
      } else {
        return;
      }
      if (formId && formId !== survey.formId) return;
      handledRef.current = true;
      setSubmitted(true);
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [survey.formId]);

  return (
    <LandingShell title={survey.title}>
      <PageHero
        title={survey.title}
        description="This survey takes approximately 2\u20135 minutes. Answer as honestly as possible\u2014there are no right or wrong answers."
        align="left"
        compact
      >
        <Link
          to={ROUTES.download}
          className="pk-link inline-flex items-center gap-2 mb-4"
          style={{ color: "rgba(255,246,217,0.65)" }}
        >
          <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
          Back to Surveys
        </Link>
      </PageHero>

      <section className="pk-section" aria-label={survey.title}>
        <div className="pk-page-wrap">
          {submitted ? (
            <div
              className="pk-form-panel"
              style={{ maxWidth: 620, margin: "0 auto", textAlign: "center", padding: "48px 32px" }}
            >
              <div className="pk-success-icon">
                <Check size={28} strokeWidth={2} />
              </div>
              <h2 className="pk-section-title" style={{ marginTop: 20 }}>
                Thank You!
              </h2>
              <p className="pk-body" style={{ fontSize: 16, lineHeight: 1.7, marginTop: 8 }}>
                Your response has been received and will directly influence the future of Plokitch.
              </p>
              {survey.next && (
                <p
                  style={{
                    marginTop: 16,
                    fontSize: 14,
                    color: "rgba(0,0,0,0.55)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Loader2 size={16} className="animate-spin" />
                  Taking you to {survey.next.label.replace(/^Continue to\s+/, "")}&hellip;
                </p>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 24 }}>
                {survey.next && (
                  <Link
                    to={survey.next.to}
                    className="pk-btn-primary"
                    onClick={() => setRedirecting(true)}
                    style={{ pointerEvents: redirecting ? "none" : "auto", opacity: redirecting ? 0.6 : 1 }}
                  >
                    {survey.next.label}
                    <FontAwesomeIcon icon={faArrowRight} style={{ marginLeft: 8 }} />
                  </Link>
                )}
                <Link
                  to={ROUTES.download}
                  className="pk-btn-secondary"
                  style={{ borderColor: "var(--pk-dark)", color: "var(--pk-dark)" }}
                >
                  Back to Surveys
                </Link>
              </div>
            </div>
          ) : (
            <iframe
              data-tally-src={survey.src}
              loading="lazy"
              width="100%"
              height={survey.height}
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title={survey.title}
              style={{ borderRadius: 16 }}
            />
          )}
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
