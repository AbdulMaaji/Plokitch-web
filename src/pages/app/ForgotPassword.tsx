import { useState } from "react";
import { Link } from "react-router-dom";
import { authClient } from "@/lib/auth";
import { toast } from "sonner";
import { AuthShell, AuthFooterLink } from "@/components/app/AuthShell";
import { ROUTES } from "@/lib/routes";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await authClient.requestPasswordReset({ email });
      if (error) {
        toast.error(error.message || "Could not send a reset link.");
      } else {
        setSent(true);
        toast.success("Reset link sent.");
      }
    } catch {
      toast.error("Password reset is not configured yet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      kicker="Account"
      title="Reset password"
      subtitle="Enter the email linked to your account and we'll send you a reset link."
      heroTitle="Back On Track"
      heroCopy="We'll help you get back into your account so you can keep exploring local kitchens."
    >
      {sent ? (
        <div className="text-center">
          <p className="pk-auth-title text-2xl">Check your inbox</p>
          <p className="pk-auth-subtitle mt-3">
            If an account exists for <strong>{email}</strong>, you'll receive a password reset link shortly.
          </p>
          <Link to={ROUTES.login} className="pk-btn pk-btn-primary mt-8 inline-flex">
            Back to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="pk-label" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              className="pk-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <button type="submit" disabled={loading} className="pk-btn pk-btn-primary w-full">
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>
      )}

      {!sent && (
        <AuthFooterLink>
          Remembered it?{" "}
          <Link to={ROUTES.login} className="pk-auth-link">
            Back to sign in
          </Link>
        </AuthFooterLink>
      )}
    </AuthShell>
  );
}
