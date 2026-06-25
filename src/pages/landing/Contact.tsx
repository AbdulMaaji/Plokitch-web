import { useState } from "react";
import { Mail, Globe, MapPin, Check } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";
import { API_URL, CONTACT_SUBJECTS } from "@/components/landing/constants";

const DETAILS = [
  { icon: Mail, label: "Email", value: "support@plokitch.app", href: "mailto:support@plokitch.app" },
  { icon: Globe, label: "Website", value: "www.plokitch.app", href: "https://www.plokitch.app" },
  { icon: MapPin, label: "Location", value: "Gombe State, Nigeria", href: undefined },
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
    `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0D1B2A] outline-none transition-colors focus:border-[#1B6B72] ${
      missing(key) ? "border-[#B8962E] ring-1 ring-[#B8962E]" : "border-black/10"
    }`;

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
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="plokitch-landing min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#0D1B2A] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <h1 className="text-[#1B6B72] font-extrabold text-[36px] md:text-[52px]">Get in Touch</h1>
            <p className="text-white/60 text-[16px] md:text-[18px] mt-5 leading-relaxed">
              Questions, partnership ideas, or feedback? We'd love to hear from you.
            </p>
          </Reveal>
        </div>
        <div className="h-1.5 w-full bg-[#B8962E] mt-2" />
      </section>

      {/* SPLIT */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16">
          {/* Left — details */}
          <Reveal>
            <div>
              <h2 className="text-[#0D1B2A] font-extrabold text-[26px] md:text-[32px]">
                Talk to the Plokitch team
              </h2>
              <p className="text-[#475569] text-[15px] leading-relaxed mt-3">
                Reach us directly, or send a message and we'll get back to you.
              </p>

              <div className="flex flex-col gap-5 mt-9">
                {DETAILS.map((d) => {
                  const content = (
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#B8962E]/10 flex items-center justify-center shrink-0">
                        <d.icon size={22} className="text-[#B8962E]" />
                      </div>
                      <div>
                        <p className="text-[#475569] text-[12px] font-semibold uppercase tracking-wide">{d.label}</p>
                        <p className="text-[#0D1B2A] text-[16px] font-semibold">{d.value}</p>
                      </div>
                    </div>
                  );
                  return d.href ? (
                    <a key={d.label} href={d.href} className="block hover:opacity-80 transition-opacity">
                      {content}
                    </a>
                  ) : (
                    <div key={d.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <div className="bg-[#FAF6EC] rounded-3xl p-7 md:p-9 border border-black/5">
              {status === "success" ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-[#1B6B72] flex items-center justify-center mx-auto">
                    <Check size={28} className="text-white" />
                  </div>
                  <h3 className="text-[#0D1B2A] font-bold text-[20px] mt-5">Message received.</h3>
                  <p className="text-[#475569] text-[15px] mt-2">We'll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  <div>
                    <label className="block text-[13px] font-medium text-[#0D1B2A] mb-1.5">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={fieldClass("name")}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#0D1B2A] mb-1.5">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={fieldClass("email")}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#0D1B2A] mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => update("subject", e.target.value)}
                      className={fieldClass("subject")}
                    >
                      <option value="">Select a subject…</option>
                      {CONTACT_SUBJECTS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#0D1B2A] mb-1.5">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      rows={5}
                      className={`${fieldClass("message")} resize-none`}
                      placeholder="How can we help?"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-[#c0392b] text-[14px] font-medium">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-2 w-full py-3.5 rounded-full bg-[#B8962E] text-[#0D1B2A] text-[15px] font-bold hover:bg-[#9c7e26] transition-colors disabled:opacity-60"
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
    </div>
  );
}
