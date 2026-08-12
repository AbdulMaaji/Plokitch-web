import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUp } from "@/lib/auth";
import { toast } from "sonner";
import { AuthShell, AuthFooterLink } from "@/components/app/AuthShell";
import { ROUTES } from "@/lib/routes";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    setLoading(true);
    const name = `${form.firstName} ${form.lastName}`.trim();
    const { error } = await signUp.email({
      email: form.email,
      password: form.password,
      name,
      phone: form.phone,
      role: "customer",
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Could not create your account.");
      return;
    }
    toast.success("Your account is ready!");
    navigate("/discover");
  };

  return (
    <AuthShell
      kicker="Join"
      title="Create your account"
      subtitle="Discover and order from verified local kitchens in Gombe."
      heroTitle="Start Exploring"
      heroCopy="You bring the appetite, we bring the kitchens. Create a free account to save favorites, track orders, and checkout seamlessly."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="pk-label" htmlFor="firstName">
              First name
            </label>
            <input id="firstName" required className="pk-input" value={form.firstName} onChange={set("firstName")} placeholder="Ada" />
          </div>
          <div>
            <label className="pk-label" htmlFor="lastName">
              Last name
            </label>
            <input id="lastName" required className="pk-input" value={form.lastName} onChange={set("lastName")} placeholder="Okafor" />
          </div>
        </div>

        <div>
          <label className="pk-label" htmlFor="email">
            Email address
          </label>
          <input id="email" type="email" required autoComplete="email" className="pk-input" value={form.email} onChange={set("email")} placeholder="you@example.com" />
        </div>

        <div>
          <label className="pk-label" htmlFor="phone">
            Phone number
          </label>
          <input id="phone" type="tel" className="pk-input" value={form.phone} onChange={set("phone")} placeholder="+234 800 000 0000" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="pk-label" htmlFor="password">
              Password
            </label>
            <input id="password" type="password" required className="pk-input" value={form.password} onChange={set("password")} placeholder="••••••••" />
          </div>
          <div>
            <label className="pk-label" htmlFor="confirm">
              Confirm
            </label>
            <input id="confirm" type="password" required className="pk-input" value={form.confirm} onChange={set("confirm")} placeholder="••••••••" />
          </div>
        </div>

        <button type="submit" disabled={loading} className="pk-btn pk-btn-primary w-full">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <div className="pk-auth-callout">
        <strong className="font-semibold">Kitchen or rider?</strong> Operator accounts are created by invitation after your application is approved.{" "}
        <Link to={ROUTES.join} className="pk-auth-link">
          Apply to join
        </Link>{" "}
        or use your invitation link.
      </div>

      <AuthFooterLink>
        Already have an account?{" "}
        <Link to={ROUTES.login} className="pk-auth-link">
          Sign in
        </Link>
      </AuthFooterLink>
    </AuthShell>
  );
}
