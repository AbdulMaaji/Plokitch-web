import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faKitchenSet } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import { API_URL, COMMUNITY_WHATSAPP, CUISINE_TYPES } from "@/components/landing/constants";

type JoinType = "vendor" | "home_chef";

const OPTIONS: { type: JoinType; icon: typeof faUtensils; title: string; desc: string }[] = [
  { type: "vendor", icon: faUtensils, title: "Vendor / Restaurant", desc: "Run a kitchen or restaurant and want more orders." },
  { type: "home_chef", icon: faKitchenSet, title: "Home Chef", desc: "Cook from home and ready to reach new customers." },
];

async function postApplication(path: string, body: Record<string, unknown>) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Submission failed. Please try again.");
  }
  return res.json();
}

const labelCls = "pk-label";
const fieldCls = (error: boolean) => `pk-field ${error ? "pk-field-error" : ""}`;

function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="pk-btn-primary w-full mt-2"
    >
      {loading ? "Submitting…" : "Submit Application"}
    </button>
  );
}

function SuccessBlock() {
  return (
    <div className="text-center py-8">
      <div className="pk-success-icon">
        <Check size={28} strokeWidth={2} />
      </div>
      <h3 className="pk-section-title mt-5" style={{ fontSize: "28px" }}>Application submitted!</h3>
      <p className="pk-body mt-2 max-w-md mx-auto">
        Our team will review and reach out within 2–3 business days. Once approved, you&apos;ll receive a one-time
        code by SMS or WhatsApp to verify your number, then your kitchen goes live and customer orders arrive
        straight in your WhatsApp.
      </p>
      <a
        href={COMMUNITY_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="pk-btn-primary inline-flex mt-6"
      >
        <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
        Join our WhatsApp Community
      </a>
    </div>
  );
}

function ChipMultiSelect({
  options,
  selected,
  onToggle,
  error,
  labelFor,
}: {
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
  error: boolean;
  labelFor?: (value: string) => string;
}) {
  return (
    <div
      className={`flex flex-wrap gap-2 ${error ? "rounded-lg p-2" : ""}`}
      style={error ? { outline: "1px solid var(--pk-orange)", borderRadius: "8px", padding: "8px" } : undefined}
    >
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`pk-shop-filter-tab${active ? " pk-shop-filter-tab-active" : ""}`}
            style={{ fontSize: "13px", textTransform: "none" }}
          >
            {labelFor ? labelFor(opt) : opt}
          </button>
        );
      })}
    </div>
  );
}

function VendorForm({ isHomeChef }: { isHomeChef: boolean }) {
  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    whatsapp: "",
    serviceArea: "",
    kitchenBio: "",
  });
  const [cuisineTypes, setCuisineTypes] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const miss = (k: keyof typeof form) => touched && !form[k].trim();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    setError("");
    if (!form.businessName.trim() || !form.contactName.trim() || !form.contactEmail.trim() || !form.contactPhone.trim() || !form.whatsapp.trim() || !form.serviceArea.trim()) {
      return;
    }
    setLoading(true);
    try {
      await postApplication("/api/apply/vendor", {
        businessName: form.businessName,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        whatsapp: form.whatsapp,
        serviceArea: form.serviceArea,
        cuisineTypes,
        kitchenBio: form.kitchenBio,
        isHomeChef,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (done) return <SuccessBlock />;

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4" noValidate>
      <div>
        <label className={labelCls}>{isHomeChef ? "Kitchen Name" : "Business Name"}</label>
        <input className={fieldCls(miss("businessName"))} value={form.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder={isHomeChef ? "e.g. Aisha's Home Kitchen" : "e.g. Gombe Grill House"} />
      </div>
      <div>
        <label className={labelCls}>Contact Name</label>
        <input className={fieldCls(miss("contactName"))} value={form.contactName} onChange={(e) => set("contactName", e.target.value)} placeholder="Full name" />
      </div>
      <div>
        <label className={labelCls}>Email Address</label>
        <input type="email" className={fieldCls(miss("contactEmail"))} value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="you@example.com" />
      </div>
      <div>
        <label className={labelCls}>Phone Number</label>
        <input className={fieldCls(miss("contactPhone"))} value={form.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} placeholder="080..." />
      </div>
      <div>
        <label className={labelCls}>WhatsApp Number</label>
        <input className={fieldCls(miss("whatsapp"))} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="e.g. 080..." />
        <p className="pk-body-muted mt-1.5" style={{ fontSize: "12px" }}>
          This is where your customer orders will arrive.
        </p>
      </div>
      <div>
        <label className={labelCls}>Service Area</label>
        <input className={fieldCls(miss("serviceArea"))} value={form.serviceArea} onChange={(e) => set("serviceArea", e.target.value)} placeholder="e.g. Gombe Central" />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Cuisine Type</label>
        <ChipMultiSelect options={CUISINE_TYPES} selected={cuisineTypes} error={false} onToggle={(v) => setCuisineTypes((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Tell us about your kitchen</label>
        <textarea rows={4} className={`${fieldCls(false)} resize-none`} value={form.kitchenBio} onChange={(e) => set("kitchenBio", e.target.value)} placeholder="What do you cook best? How long have you been cooking?" />
      </div>
      {error && <p className="sm:col-span-2 pk-body" style={{ color: "#c0392b", fontSize: "14px" }}>{error}</p>}
      <div className="sm:col-span-2"><SubmitButton loading={loading} /></div>
    </form>
  );
}

const STEPS = [
  { n: 1, title: "We review your application", body: "Our team reviews every submission within 2–3 business days." },
  { n: 2, title: "Verify your WhatsApp number", body: "We send a one-time code by SMS or WhatsApp (Termii OTP) to confirm your line." },
  { n: 3, title: "Go live on Plokitch", body: "Your kitchen is listed and customer orders arrive straight in your WhatsApp." },
];

export default function JoinUs() {
  const [selected, setSelected] = useState<JoinType | null>(null);

  const renderForm = () => {
    switch (selected) {
      case "vendor": return <VendorForm isHomeChef={false} />;
      case "home_chef": return <VendorForm isHomeChef />;
      default: return null;
    }
  };

  const activeTitle = OPTIONS.find((o) => o.type === selected)?.title;

  return (
    <LandingShell title="Join Us">
      <PageHero
        title="Your Kitchen. Explored by Customers."
        description="You bring the passion, we bring the customers. Home chefs and restaurants — apply to get listed on Plokitch and receive orders straight in your WhatsApp."
      />

      <section className="pk-page-inner">
        <div className="pk-page-wrap-full pk-page-stack">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
            {OPTIONS.map((opt) => {
              const active = selected === opt.type;
              return (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => setSelected(active ? null : opt.type)}
                  className={`pk-join-option${active ? " pk-join-option-active" : ""}`}
                >
                  <div className="text-[32px] leading-none">
                    <FontAwesomeIcon icon={opt.icon} />
                  </div>
                  <h3>{opt.title}</h3>
                  <p>{opt.desc}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pk-form-panel w-full"
              >
                <h2 className="pk-section-title mb-6" style={{ fontSize: "28px" }}>
                  {activeTitle} Application
                </h2>
                {renderForm()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="pk-section">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <h2 className="pk-section-title text-center">What Happens Next</h2>
          </Reveal>

          <div className="pk-page-grid-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="pk-step-card">
                  <div className="pk-step-num">{step.n}</div>
                  <h3>{step.title}</h3>
                  <p className="pk-body mt-2">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
