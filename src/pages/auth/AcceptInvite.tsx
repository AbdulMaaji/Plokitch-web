import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { User, AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { authClient, useSession } from "@/lib/auth-client";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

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
        subtitle: "Set your credentials to access your fleet portal",
      };
    default:
      return {
        badge: "Team Member",
        subtitle: "Set your credentials to access Plokitch",
      };
  }
};

const AcceptInvite = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { data: session } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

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
      } catch (err) {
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
      const target = session.user.role === "chef" ? "/chef" : "/rider";
      window.location.href = target;
    }
  }, [session, inviteEmail]);

  const handleSignOutAndContinue = async () => {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Successfully signed out. You can now accept the invitation.");
      window.location.reload();
    } catch (err) {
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

      toast.success("Welcome to Plokitch! Credentials initialized successfully.");

      // Auto-login redirection. Hard redirect is cleaner for re-authenticating the Vite context.
      setTimeout(() => {
        window.location.href = result.redirectTo || "/";
      }, 800);
    } catch (err: any) {
      setIsLoading(false);
      toast.error("An error occurred while accepting invitation.");
    }
  };

  // 1. Loading screen
  if (verifyingToken) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 2. Active Session Warning Page (Mismatch Gating)
  if (session && inviteEmail && session.user.email !== inviteEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="card-surface rounded-lg shadow-xl p-8">
            <div className="text-center">
              <span className="font-heading text-2xl font-extrabold text-gold tracking-tight">Plokitch</span>
              <div className="flex justify-center my-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold">
                  <AlertTriangle size={22} />
                </div>
              </div>
              <h1 className="text-lg font-semibold text-foreground">Active session detected</h1>
              <p className="text-sm text-muted-foreground mt-1">
                You're currently signed in with another account.
              </p>
            </div>

            <SectionDivider color="gold" className="my-6" />

            <div className="card-surface rounded-lg p-4 text-center space-y-2 bg-background/40">
              <p className="text-sm text-foreground font-medium">Logged in as:</p>
              <p className="text-base text-foreground font-semibold">{session.user.name}</p>
              <p className="text-xs text-muted-foreground">{session.user.email}</p>
              <span className="inline-block px-3 py-1 mt-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-gold/10 text-gold border border-gold/20">
                {session.user.role}
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed text-center mt-4">
              To accept this invitation and set up your operator profile, please sign out first.
            </p>

            <div className="flex flex-col gap-3 mt-6">
              <Button
                onClick={handleSignOutAndContinue}
                variant="teal"
                className="w-full h-11"
                disabled={isSigningOut}
              >
                {isSigningOut ? "Signing out..." : "Sign Out & Continue"}
              </Button>
              <Button
                variant="outline-gold"
                onClick={() => (window.location.href = "/")}
                className="w-full h-11"
              >
                Go to Active Dashboard
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // 3. Warning Error State Page (Revoked / Expired / Used / Invalid)
  if (tokenError || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="card-surface rounded-lg shadow-xl p-8">
            <div className="text-center">
              <span className="font-heading text-2xl font-extrabold text-gold tracking-tight">Plokitch</span>
              <div className="flex justify-center my-4">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center border border-destructive/20 text-destructive">
                  <AlertTriangle size={22} />
                </div>
              </div>
              <h1 className="text-lg font-semibold text-foreground">Invitation inactive</h1>
              <p className="text-sm text-muted-foreground mt-1">
                We encountered an issue with your onboarding link.
              </p>
            </div>

            <SectionDivider color="gold" className="my-6" />

            <div className="rounded-lg p-4 border border-destructive/20 bg-destructive/5 text-center">
              <p className="text-sm text-destructive font-medium">
                {tokenError || "The secure invitation token is missing or malformed."}
              </p>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed">
              Please contact the platform administrator to generate a new invitation link.
            </p>

            <div className="mt-6 text-center">
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-1 text-sm text-gold hover:text-gold/80 underline-offset-4 hover:underline font-medium"
              >
                Go to Sign In <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // 4. Normal Invitation Accept Form — secure onboarding handshake
  const meta = getRoleMeta(inviteRole);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="card-surface rounded-lg shadow-xl p-8">
          {/* Wordmark + invitation header */}
          <div className="text-center">
            <span className="font-heading text-2xl font-extrabold text-gold tracking-tight">Plokitch</span>
            <div className="flex justify-center my-4">
              <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center border border-teal/30 text-teal">
                <ShieldCheck size={22} />
              </div>
            </div>
            <h1 className="text-lg font-semibold text-foreground">You've been invited to join Plokitch</h1>
            <div className="mt-3 flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/10 text-teal border border-teal/30 text-xs font-semibold uppercase tracking-wide">
                {meta.badge}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-3">{meta.subtitle}</p>
            {inviteEmail && (
              <p className="text-xs text-muted-foreground mt-1">{inviteEmail}</p>
            )}
          </div>

          <SectionDivider color="gold" className="my-6" />

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="space-y-2"
            >
              <Label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="space-y-2"
            >
              <Label htmlFor="password" className="text-sm font-medium text-foreground">Password</Label>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">
                At least 8 characters, including numbers or symbols.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="space-y-2"
            >
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">Confirm Password</Label>
              <PasswordInput
                id="confirmPassword"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Button type="submit" variant="teal" className="w-full h-11" disabled={isLoading}>
                {isLoading ? "Setting up account..." : "Complete Setup & Sign In"}
              </Button>
            </motion.div>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already accepted?{" "}
            <Link
              to="/auth/login"
              className="text-gold hover:text-gold/80 underline-offset-4 hover:underline font-medium"
            >
              Sign in instead
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AcceptInvite;
