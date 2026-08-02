import { useState } from "react";
import { Mail, Globe, MapPin, Check } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import WhatsAppOrderButton from "@/components/landing/WhatsAppOrderButton";
import { conciergePrefill } from "@/lib/whatsapp";
import { API_URL, CONTACT_INFO, CONTACT_SUBJECTS, PLOKITCH_WHATSAPP } from "@/components/landing/constants";

const DETAILS = [
  { icon: Mail, label: "Email", value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { icon: Globe, label: "Website", value: "www.plokitch.app", href: "https://www.plokitch.app" },
  { icon: MapPin, label: "Location", value: CONTACT_INFO.location, href: undefined },
];

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const missing = (key: keyof typeof form) => touched && !form[key].trim();

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const fieldClass = (key: keyof typeof form) =>
    `pk-field ${missing(key) ? "pk-field-error" : ""}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    setErrorMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMsg(message);
      setStatus("error");
    }
  }

  return (
    <LandingShell title="Contact">
      <PageHero
        title="Get in Touch"
        description="Questions, partnership ideas, or feedback? We'd love to hear from you."
      />

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-page-grid-2">
          <Reveal>
            <div>
              <h2 className="pk-section-title" style={{ fontSize: "clamp(28px, 4vw, 40px)" }}>
                Talk to the Plokitch team
              </h2>
              <p className="pk-body mt-4">
                Reach us directly, or send a message and we&apos;ll get back to you.
              </p>

              <div className="mt-7">
                <WhatsAppOrderButton
                  phone={PLOKITCH_WHATSAPP}
                  text={conciergePrefill()}
                  label="Chat with us on WhatsApp"
                  variant="primary"
                  size="md"
                />
                <p className="pk-body-muted mt-3" style={{ fontSize: "14px" }}>
                  Fastest way to get in touch with the Plokitch team.
                </p>
              </div>

              <div className="flex flex-col gap-6 mt-9">
                {DETAILS.map((d) => {
                  const content = (
                    <div className="flex items-center gap-4">
                      <div className="pk-icon-circle shrink-0">
                        <d.icon size={22} strokeWidth={2} />
                      </div>
                      <div>
                        <p className="pk-caption">{d.label}</p>
                        <p className="pk-body" style={{ color: "var(--pk-dark)", fontWeight: 500 }}>
                          {d.value}
                        </p>
                      </div>
                    </div>
                  );
                  return d.href ? (
                    <a key={d.label} href={d.href} className="block pk-link" style={{ color: "inherit" }}>
                      {content}
                    </a>
                  ) : (
                    <div key={d.label}>{content}</div>
                  );
                })}
              </div>

              <p className="pk-body-muted mt-8" style={{ fontSize: "14px" }}>
                {CONTACT_INFO.hours}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="pk-form-panel">
              {status === "success" ? (
                <div className="text-center py-8">
                  <div className="pk-success-icon">
                    <Check size={28} strokeWidth={2} />
                  </div>
                  <h3 className="pk-section-title mt-5" style={{ fontSize: "28px" }}>
                    Message received.
                  </h3>
                  <p className="pk-body mt-2">We&apos;ll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  <div>
                    <label className="pk-label">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={fieldClass("name")}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="pk-label">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={fieldClass("email")}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="pk-label">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => update("subject", e.target.value)}
                      className={fieldClass("subject")}
                    >
                      <option value="">Select a subject…</option>
                      {CONTACT_SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="pk-label">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      rows={5}
                      className={`${fieldClass("message")} resize-none`}
                      placeholder="How can we help?"
                    />
                  </div>

                  {status === "error" && (
                    <p className="pk-body" style={{ color: "#c0392b", fontSize: "14px" }}>
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="pk-btn-primary w-full mt-2"
                  >
                    {status === "submitting" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
