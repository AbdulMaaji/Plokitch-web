import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faKitchenSet, faMotorcycle, faTruck } from "@fortawesome/free-solid-svg-icons";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import { API_URL, DELIVERY_ZONES, CUISINE_TYPES, ROUTES } from "@/components/landing/constants";

type JoinType = "vendor" | "home_chef" | "rider" | "fleet";

const OPTIONS: { type: JoinType; icon: typeof faUtensils; title: string; desc: string }[] = [
  { type: "vendor", icon: faUtensils, title: "Vendor / Restaurant", desc: "Run a kitchen or restaurant and want more orders." },
  { type: "home_chef", icon: faKitchenSet, title: "Home Chef", desc: "Cook from home and ready to reach new customers." },
  { type: "rider", icon: faMotorcycle, title: "Single Rider", desc: "Deliver orders around Gombe and earn per trip." },
  { type: "fleet", icon: faTruck, title: "Delivery Company", desc: "Operate a fleet and onboard your own riders." },
];

const ZONE_NAMES = DELIVERY_ZONES.map((z) => z.name);
const VEHICLE_TYPES = ["Motorcycle", "Bicycle", "Car"];

const zoneLabel = (zone: string) =>
  zone === "North-Eastern University" ? "North-Eastern University Area" : zone;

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
        Our team will review and reach out within 2–3 business days. Once approved, you&apos;ll receive an invite
        email and can sign in through the Plokitch Android app.
      </p>
      <Link to={ROUTES.download} className="pk-btn-primary inline-flex mt-6">
        Get the App
      </Link>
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
    location: "",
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
    if (!form.businessName.trim() || !form.contactName.trim() || !form.contactEmail.trim() || !form.contactPhone.trim() || !form.location.trim()) {
      return;
    }
    setLoading(true);
    try {
      await postApplication("/api/apply/vendor", {
        businessName: form.businessName,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        location: form.location,
        cuisineTypes,
        kitchenBio: form.kitchenBio,
        isHomeChef,
      });
      setDone(true);
    } catch (err: any) {
      setError(err.message);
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
        <label className={labelCls}>Location (Gombe zone)</label>
        <select className={fieldCls(miss("location"))} value={form.location} onChange={(e) => set("location", e.target.value)}>
          <option value="">Select a zone…</option>
          {ZONE_NAMES.map((z) => <option key={z} value={z}>{zoneLabel(z)}</option>)}
        </select>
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

function RiderForm() {
  const [form, setForm] = useState({
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    vehicleType: "",
    vehiclePlate: "",
    location: "",
  });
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
    if (!form.contactName.trim() || !form.contactEmail.trim() || !form.contactPhone.trim() || !form.vehicleType.trim() || !form.location.trim()) {
      return;
    }
    setLoading(true);
    try {
      await postApplication("/api/apply/rider", form);
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (done) return <SuccessBlock />;

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4" noValidate>
      <div>
        <label className={labelCls}>Full Name</label>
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
        <label className={labelCls}>Vehicle Type</label>
        <select className={fieldCls(miss("vehicleType"))} value={form.vehicleType} onChange={(e) => set("vehicleType", e.target.value)}>
          <option value="">Select…</option>
          {VEHICLE_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls}>Vehicle Plate Number</label>
        <input className={fieldCls(false)} value={form.vehiclePlate} onChange={(e) => set("vehiclePlate", e.target.value)} placeholder="e.g. GMB-123-AB" />
      </div>
      <div>
        <label className={labelCls}>Base Area (zone)</label>
        <select className={fieldCls(miss("location"))} value={form.location} onChange={(e) => set("location", e.target.value)}>
          <option value="">Select a zone…</option>
          {ZONE_NAMES.map((z) => <option key={z} value={z}>{zoneLabel(z)}</option>)}
        </select>
      </div>
      {error && <p className="sm:col-span-2 pk-body" style={{ color: "#c0392b", fontSize: "14px" }}>{error}</p>}
      <div className="sm:col-span-2"><SubmitButton loading={loading} /></div>
    </form>
  );
}

function FleetForm() {
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    rcNumber: "",
    declaredFleetSize: "",
  });
  const [operatingZones, setOperatingZones] = useState<string[]>([]);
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
    if (!form.companyName.trim() || !form.contactName.trim() || !form.contactEmail.trim() || !form.contactPhone.trim()) {
      return;
    }
    setLoading(true);
    try {
      const fleetSize = parseInt(form.declaredFleetSize, 10);
      await postApplication("/api/apply/fleet", {
        companyName: form.companyName,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        rcNumber: form.rcNumber || null,
        declaredFleetSize: Number.isFinite(fleetSize) ? fleetSize : null,
        operatingZones,
      });
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (done) return <SuccessBlock />;

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4" noValidate>
      <div>
        <label className={labelCls}>Company Name</label>
        <input className={fieldCls(miss("companyName"))} value={form.companyName} onChange={(e) => set("companyName", e.target.value)} placeholder="Registered company name" />
      </div>
      <div>
        <label className={labelCls}>Contact Person Name</label>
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
        <label className={labelCls}>RC Number</label>
        <input className={fieldCls(false)} value={form.rcNumber} onChange={(e) => set("rcNumber", e.target.value)} placeholder="CAC registration number" />
        <p className="pk-body-muted mt-1.5" style={{ fontSize: "12px" }}>
          Required for formal partnership agreements.
        </p>
      </div>
      <div>
        <label className={labelCls}>Estimated Fleet Size</label>
        <input type="number" min={0} className={fieldCls(false)} value={form.declaredFleetSize} onChange={(e) => set("declaredFleetSize", e.target.value)} placeholder="e.g. 8" />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Operating Zones</label>
        <ChipMultiSelect options={ZONE_NAMES} selected={operatingZones} error={false} labelFor={zoneLabel} onToggle={(v) => setOperatingZones((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])} />
      </div>
      {error && <p className="sm:col-span-2 pk-body" style={{ color: "#c0392b", fontSize: "14px" }}>{error}</p>}
      <div className="sm:col-span-2"><SubmitButton loading={loading} /></div>
    </form>
  );
}

const STEPS = [
  { n: 1, title: "We review your application", body: "Our team reviews every submission within 2–3 business days." },
  { n: 2, title: "You receive an invite", body: "We email you a secure onboarding link to set up your account." },
  { n: 3, title: "You go live on Plokitch", body: "Complete your profile and start receiving orders." },
];

export default function JoinUs() {
  const [selected, setSelected] = useState<JoinType | null>(null);

  const renderForm = () => {
    switch (selected) {
      case "vendor": return <VendorForm isHomeChef={false} />;
      case "home_chef": return <VendorForm isHomeChef />;
      case "rider": return <RiderForm />;
      case "fleet": return <FleetForm />;
      default: return null;
    }
  };

  const activeTitle = OPTIONS.find((o) => o.type === selected)?.title;

  return (
    <LandingShell title="Join Us">
      <PageHero
        title="Join the Plokitch Movement"
        description="Home chefs, restaurants, riders, and fleets — apply here, then run your work in the Plokitch Android app."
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
