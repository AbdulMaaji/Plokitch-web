import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { User, AlertTriangle, ArrowRight, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import { authClient, useSession } from "@/lib/auth-client";
import { ROUTES } from "@/lib/routes";
import { usePageTitle } from "@/components/landing/usePageTitle";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

// Brand palette (light theme — mirrors the public landing / join pages).
const NAVY = "#0D1B2A";
const TEAL = "#1B6B72";
const GOLD = "#B8962E";

const labelCls = "block text-[13px] font-medium text-[#0D1B2A] mb-1.5";
const fieldCls =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] text-[#0D1B2A] outline-none transition-colors focus:border-[#1B6B72]";

/** Maps an invite role to a customer-facing badge label + onboarding subtitle. */
const getRoleMeta = (role: string | null) => {
  switch (role) {
    case "chef":
      return {
        badge: "Vendor",
        subtitle: "Set your credentials to open your kitchen on Plokitch",
      };
    case "rider":
      return {
        badge: "Delivery Partner",
        subtitle: "Set your credentials to start accepting deliveries",
      };
    case "company":
    case "company_rider":
      return {
        badge: "Fleet Company",
        subtitle: "Set your credentials to access your fleet console",
      };
    default:
      return {
        badge: "Team Member",
        subtitle: "Set your credentials to access Plokitch",
      };
  }
};

/** After invite acceptance, users install and sign in via the Android app. */
const postInviteDestination = () => `${ROUTES.download}?onboarded=1`;

/** Light-themed page shell — beige background, centered white card. */
const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="plokitch-landing min-h-screen flex items-center justify-center bg-[#FAF6EC] px-4 py-12">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <div className="bg-white rounded-3xl border border-black/5 shadow-[0_24px_60px_-20px_rgba(13,27,42,0.35)] p-8">
        {children}
      </div>
    </motion.div>
  </div>
);

const Wordmark = () => (
  <span className="font-extrabold text-2xl tracking-tight" style={{ color: NAVY }}>
    Plokitch
  </span>
);

const AcceptInvite = () => {
  usePageTitle("Accept Invite");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { data: session } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [verifyingToken, setVerifyingToken] = useState(true);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState<string | null>(null);
  const [inviteRole, setInviteRole] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setVerifyingToken(false);
      return;
    }

    const verifyToken = async () => {
      try {
        const res = await fetch(`${baseURL}/api/auth/verify-invite?token=${token}`);
        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          setTokenError(payload.error || "This invitation link is invalid.");
        } else {
          setInviteEmail(payload.email);
          setInviteRole(payload.role);
        }
      } catch {
        setTokenError("Failed to verify invitation due to a network connection issue.");
      } finally {
        setVerifyingToken(false);
      }
    };

    verifyToken();
  }, [token]);

  // Auto-redirect if active session email matches the invite target email
  useEffect(() => {
    if (session && inviteEmail && session.user.email === inviteEmail) {
      window.location.href = postInviteDestination();
    }
  }, [session, inviteEmail]);

  const handleSignOutAndContinue = async () => {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Successfully signed out. You can now accept the invitation.");
      window.location.reload();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      toast.error("Missing invitation token.");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch(`${baseURL}/api/auth/accept-invite`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, name, password }),
      });

      const result = await res.json().catch(() => ({}));
      setIsLoading(false);

      if (!res.ok || !result.success) {
        toast.error(result.error || "Failed to set up credentials.");
        return;
      }

      toast.success("Welcome to Plokitch! Your account is ready.");

      setTimeout(() => {
        window.location.href = result.redirectTo || postInviteDestination();
      }, 800);
    } catch {
      setIsLoading(false);
      toast.error("An error occurred while accepting invitation.");
    }
  };

  // 1. Loading screen
  if (verifyingToken) {
    return (
      <div className="plokitch-landing min-h-screen flex items-center justify-center bg-[#FAF6EC]">
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: TEAL, borderTopColor: "transparent" }}
        />
      </div>
    );
  }

  // 2. Active Session Warning Page (Mismatch Gating)
  if (session && inviteEmail && session.user.email !== inviteEmail) {
    return (
      <Shell>
        <div className="text-center">
          <Wordmark />
          <div className="flex justify-center my-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${GOLD}1a`, color: GOLD }}
            >
              <AlertTriangle size={22} />
            </div>
          </div>
          <h1 className="text-lg font-bold" style={{ color: NAVY }}>
            Active session detected
          </h1>
          <p className="text-sm text-[#475569] mt-1">You're currently signed in with another account.</p>
        </div>

        <div className="my-6 h-px bg-black/5" />

        <div className="rounded-2xl p-4 text-center space-y-1.5 bg-[#FAF6EC] border border-black/5">
          <p className="text-sm font-medium" style={{ color: NAVY }}>
            Logged in as
          </p>
          <p className="text-base font-bold" style={{ color: NAVY }}>
            {session.user.name}
          </p>
          <p className="text-xs text-[#475569]">{session.user.email}</p>
          <span
            className="inline-block px-3 py-1 mt-1 text-xs font-semibold uppercase tracking-wider rounded-full"
            style={{ backgroundColor: `${TEAL}1a`, color: TEAL }}
          >
            {(session.user as any).role}
          </span>
        </div>
        <p className="text-xs text-[#475569] leading-relaxed text-center mt-4">
          To accept this invitation and set up your account, please sign out first.
        </p>

        <div className="flex flex-col gap-3 mt-6">
          <button
            onClick={handleSignOutAndContinue}
            disabled={isSigningOut}
            className="w-full py-3.5 rounded-full text-[15px] font-bold text-white transition-colors disabled:opacity-60"
            style={{ backgroundColor: TEAL }}
          >
            {isSigningOut ? "Signing out…" : "Sign Out & Continue"}
          </button>
          <button
            onClick={() => (window.location.href = ROUTES.download)}
            className="w-full py-3.5 rounded-full text-[15px] font-bold border transition-colors"
            style={{ borderColor: `${NAVY}33`, color: NAVY }}
          >
            Get the App
          </button>
        </div>
      </Shell>
    );
  }

  // 3. Warning Error State Page (Revoked / Expired / Used / Invalid)
  if (tokenError || !token) {
    return (
      <Shell>
        <div className="text-center">
          <Wordmark />
          <div className="flex justify-center my-4">
            <div className="w-12 h-12 rounded-full bg-[#c0392b]/10 flex items-center justify-center text-[#c0392b]">
              <AlertTriangle size={22} />
            </div>
          </div>
          <h1 className="text-lg font-bold" style={{ color: NAVY }}>
            Invitation inactive
          </h1>
          <p className="text-sm text-[#475569] mt-1">We encountered an issue with your onboarding link.</p>
        </div>

        <div className="my-6 h-px bg-black/5" />

        <div className="rounded-2xl p-4 border border-[#c0392b]/20 bg-[#c0392b]/5 text-center">
          <p className="text-sm text-[#c0392b] font-medium">
            {tokenError || "The secure invitation token is missing or malformed."}
          </p>
        </div>
        <p className="text-xs text-[#475569] text-center mt-4 leading-relaxed">
          Please contact the Plokitch team to generate a new invitation link.
        </p>

        <div className="mt-6 text-center">
          <Link
            to={ROUTES.download}
            className="inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
            style={{ color: TEAL }}
          >
            Get the App <ArrowRight size={14} />
          </Link>
        </div>
      </Shell>
    );
  }

  // 4. Normal Invitation Accept Form — secure onboarding handshake
  const meta = getRoleMeta(inviteRole);

  return (
    <Shell>
      {/* Wordmark + invitation header */}
      <div className="text-center">
        <Wordmark />
        <div className="flex justify-center my-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${TEAL}1a`, color: TEAL }}
          >
            <ShieldCheck size={22} />
          </div>
        </div>
        <h1 className="text-lg font-bold" style={{ color: NAVY }}>
          You've been invited to join Plokitch
        </h1>
        <div className="mt-3 flex justify-center">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide"
            style={{ backgroundColor: `${TEAL}1a`, color: TEAL }}
          >
            {meta.badge}
          </span>
        </div>
        <p className="text-sm text-[#475569] mt-3">{meta.subtitle}</p>
        {inviteEmail && <p className="text-xs text-[#475569] mt-1">{inviteEmail}</p>}
      </div>

      <div className="my-6 h-px bg-black/5" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className={labelCls}>
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={18} />
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`${fieldCls} pl-10`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className={labelCls}>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${fieldCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#1B6B72] transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed mt-1">
            At least 8 characters, including numbers or symbols.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirmPassword" className={labelCls}>
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={fieldCls}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 rounded-full text-[15px] font-bold transition-colors disabled:opacity-60"
          style={{ backgroundColor: GOLD, color: NAVY }}
        >
          {isLoading ? "Setting up account…" : "Complete Setup & Sign In"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-[#475569]">
        Already accepted?{" "}
        <Link
          to={ROUTES.download}
          className="font-semibold underline-offset-4 hover:underline"
          style={{ color: TEAL }}
        >
          Get the app
        </Link>
      </div>
    </Shell>
  );
};

export default AcceptInvite;
