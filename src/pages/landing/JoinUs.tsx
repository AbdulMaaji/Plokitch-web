import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";
import { API_URL, DELIVERY_ZONES, CUISINE_TYPES } from "@/components/landing/constants";

type JoinType = "vendor" | "home_chef" | "rider" | "fleet";

const OPTIONS: { type: JoinType; emoji: string; title: string; desc: string }[] = [
  { type: "vendor", emoji: "🍳", title: "Vendor / Restaurant", desc: "Run a kitchen or restaurant and want more orders." },
  { type: "home_chef", emoji: "👨‍🍳", title: "Home Chef", desc: "Cook from home and ready to reach new customers." },
  { type: "rider", emoji: "🛵", title: "Single Rider", desc: "Deliver orders around Gombe and earn per trip." },
  { type: "fleet", emoji: "🚚", title: "Delivery Company", desc: "Operate a fleet and onboard your own riders." },
];

const ZONE_NAMES = DELIVERY_ZONES.map((z) => z.name);
const VEHICLE_TYPES = ["Motorcycle", "Bicycle", "Car"];

// Display-only zone labels (option values are unchanged).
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

// ── shared field styling ──────────────────────────────────────
const labelCls = "block text-[13px] font-medium text-[#0D1B2A] mb-1.5";
const fieldCls = (error: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0D1B2A] outline-none transition-colors focus:border-[#1B6B72] ${
    error ? "border-[#B8962E] ring-1 ring-[#B8962E]" : "border-black/10"
  }`;

function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-2 w-full py-3.5 rounded-full bg-[#B8962E] text-[#0D1B2A] text-[15px] font-bold hover:bg-[#9c7e26] transition-colors disabled:opacity-60"
    >
      {loading ? "Submitting…" : "Submit Application"}
    </button>
  );
}

function SuccessBlock() {
  return (
    <div className="text-center py-10">
      <div className="w-14 h-14 rounded-full bg-[#1B6B72] flex items-center justify-center mx-auto">
        <Check size={28} className="text-white" />
      </div>
      <h3 className="text-[#0D1B2A] font-bold text-[20px] mt-5">Application submitted!</h3>
      <p className="text-[#475569] text-[15px] mt-2 max-w-md mx-auto">
        Our team will review and reach out within 2–3 business days.
      </p>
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
    <div className={`flex flex-wrap gap-2 ${error ? "ring-1 ring-[#B8962E] rounded-xl p-2" : ""}`}>
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors ${
              active
                ? "bg-[#1B6B72] text-white border-[#1B6B72]"
                : "bg-white text-[#475569] border-black/10 hover:border-[#1B6B72]/50"
            }`}
          >
            {labelFor ? labelFor(opt) : opt}
          </button>
        );
      })}
    </div>
  );
}

// ── Vendor / Home Chef form ───────────────────────────────────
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
      {error && <p className="sm:col-span-2 text-[#c0392b] text-[14px] font-medium">{error}</p>}
      <div className="sm:col-span-2"><SubmitButton loading={loading} /></div>
    </form>
  );
}

// ── Single rider form ─────────────────────────────────────────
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
      {error && <p className="sm:col-span-2 text-[#c0392b] text-[14px] font-medium">{error}</p>}
      <div className="sm:col-span-2"><SubmitButton loading={loading} /></div>
    </form>
  );
}

// ── Delivery company form ─────────────────────────────────────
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
        <p className="text-[12px] text-[#475569] mt-1.5">Required for formal partnership agreements.</p>
      </div>
      <div>
        <label className={labelCls}>Estimated Fleet Size</label>
        <input type="number" min={0} className={fieldCls(false)} value={form.declaredFleetSize} onChange={(e) => set("declaredFleetSize", e.target.value)} placeholder="e.g. 8" />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Operating Zones</label>
        <ChipMultiSelect options={ZONE_NAMES} selected={operatingZones} error={false} labelFor={zoneLabel} onToggle={(v) => setOperatingZones((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])} />
      </div>
      {error && <p className="sm:col-span-2 text-[#c0392b] text-[14px] font-medium">{error}</p>}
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
    <div className="plokitch-landing min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#0D1B2A] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <h1 className="text-white font-extrabold text-[34px] md:text-[50px] leading-[1.1]">
              Join the Plokitch Movement
            </h1>
            <p className="text-white/60 text-[16px] md:text-[18px] mt-5 leading-relaxed">
              Whether you're a home chef, a restaurant, a rider, or a delivery company —
              there's a place for you on Plokitch.
            </p>
          </Reveal>
        </div>
        <div className="h-1.5 w-full bg-[#B8962E] mt-2" />
      </section>

      {/* OPTION CARDS + INLINE FORM */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {OPTIONS.map((opt) => {
              const active = selected === opt.type;
              return (
                <button
                  key={opt.type}
                  onClick={() => setSelected(active ? null : opt.type)}
                  className={`text-left rounded-2xl border-2 p-6 transition-all duration-200 ${
                    active
                      ? "border-[#0D1B2A] bg-[#0D1B2A] shadow-[0_20px_50px_-15px_rgba(13,27,42,0.5)]"
                      : "border-[#1B6B72]/40 bg-white hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(13,27,42,0.35)] hover:border-[#1B6B72]"
                  }`}
                >
                  <div className="text-[32px] leading-none">{opt.emoji}</div>
                  <h3 className={`font-bold text-[19px] mt-4 ${active ? "text-white" : "text-[#0D1B2A]"}`}>{opt.title}</h3>
                  <p className={`text-[14px] mt-1.5 leading-relaxed ${active ? "text-white/65" : "text-[#475569]"}`}>{opt.desc}</p>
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
                className="mt-8 bg-[#FAF6EC] rounded-3xl p-7 md:p-9 border border-black/5"
              >
                <h2 className="text-[#0D1B2A] font-extrabold text-[22px] md:text-[26px] mb-6">
                  {activeTitle} Application
                </h2>
                {renderForm()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="bg-[#FAF6EC] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal>
            <h2 className="text-[#0D1B2A] font-extrabold text-[30px] md:text-[40px] text-center">
              What Happens Next
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-7 h-full border border-black/5 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#B8962E] text-[#0D1B2A] font-extrabold text-[18px] flex items-center justify-center mx-auto">
                    {step.n}
                  </div>
                  <h3 className="text-[#0D1B2A] font-bold text-[18px] mt-5">{step.title}</h3>
                  <p className="text-[#475569] text-[15px] leading-relaxed mt-2">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
