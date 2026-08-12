import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { api, ApiError, roleLabel } from "@/lib/api";
import { toast } from "sonner";
import { AuthShell } from "@/components/app/AuthShell";
import { getDashboardPath, resolveUserRole } from "@/lib/routes";

type Status = "loading" | "error" | "ready";

export default function AcceptInvite() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const navigate = useNavigate();

  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const verify = useCallback(async () => {
    if (!token) {
      setStatus("error");
      setError("No invitation link detected. Please use the link from your email.");
      return;
    }
    try {
      const info = await api.verifyInvite(token);
      setEmail(info.email);
      setRole(info.role);
      setStatus("ready");
    } catch (err) {
      setStatus("error");
      setError(err instanceof ApiError ? err.message : "This invitation could not be verified.");
    }
  }, [token]);

  useEffect(() => {
    verify();
  }, [verify]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await api.acceptInvite({ token, name: name.trim(), password });
      toast.success("Your account is ready!");
      navigate(getDashboardPath(resolveUserRole(role, "/discover")), { replace: true });
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not set up your account.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <AuthShell heroTitle="Almost There" heroCopy="Verifying your invitation…">
        <div className="py-12 text-center">
          <p className="pk-auth-subtitle animate-pulse">Verifying your invitation…</p>
        </div>
      </AuthShell>
    );
  }

  if (status === "error") {
    return (
      <AuthShell
        kicker="Invitation"
        title="Something went wrong"
        heroTitle="Invalid Link"
        heroCopy="This invitation link may have expired or already been used."
      >
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-700/90">{error}</p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      kicker="Welcome"
      title="Set up your account"
      subtitle={`You've been invited to join as a ${roleLabel(role)}.`}
      heroTitle="You're Invited"
      heroCopy="Complete your profile to access your Plokitch workspace and start serving customers."
    >
      <div className="mb-6 rounded-xl border border-pk-divider bg-pk-cream/50 p-4 text-sm">
        <span className="font-semibold">{email}</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="pk-label" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            required
            className="pk-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="pk-label" htmlFor="pw">
              Password
            </label>
            <input id="pw" type="password" required className="pk-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <div>
            <label className="pk-label" htmlFor="pw2">
              Confirm
            </label>
            <input id="pw2" type="password" required className="pk-input" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" />
          </div>
        </div>
        <button type="submit" disabled={loading} className="pk-btn pk-btn-primary w-full">
          {loading ? "Setting up…" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
