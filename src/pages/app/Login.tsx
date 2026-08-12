import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn, useSession } from "@/lib/auth";
import { toast } from "sonner";
import { AuthShell, AuthFooterLink } from "@/components/app/AuthShell";
import { ROUTES, getDashboardPath, resolveUserRole } from "@/lib/routes";

export default function Login() {
  const navigate = useNavigate();
  const { data: session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    const role = resolveUserRole((session.user as { role?: string } | undefined)?.role, "/discover");
    const nextPath = getDashboardPath(role);
    if (window.location.pathname !== nextPath) {
      navigate(nextPath, { replace: true });
    }
  }, [session, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await signIn.email({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Could not sign you in.");
      return;
    }

    toast.success("Welcome back!");
    const role = resolveUserRole(
      (data?.user as { role?: string } | undefined)?.role ??
        (data as { role?: string } | undefined)?.role,
      "/discover"
    );
    const nextPath = getDashboardPath(role);
    if (window.location.pathname !== nextPath) {
      navigate(nextPath, { replace: true });
      window.location.assign(nextPath);
    }
  };

  return (
    <AuthShell
      kicker="Sign in"
      title="Welcome back"
      subtitle="Sign in to explore kitchens, track orders, and manage your account."
      heroTitle="Exploring Kitchens"
      heroCopy="Browse verified home kitchens and chefs near you. When you're ready, order and track your delivery all in one place."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="pk-label">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pk-input"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="pk-label mb-0">
              Password
            </label>
            <Link to="/auth/forgot-password" className="pk-auth-link text-xs">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pk-input"
            placeholder="••••••••"
          />
        </div>

        <button type="submit" disabled={loading} className="pk-btn pk-btn-primary w-full">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <AuthFooterLink>
        New to Plokitch?{" "}
        <Link to={ROUTES.register} className="pk-auth-link">
          Create an account
        </Link>
      </AuthFooterLink>
    </AuthShell>
  );
}
