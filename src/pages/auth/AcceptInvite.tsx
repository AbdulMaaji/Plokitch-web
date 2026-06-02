import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, Lock, User, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { authClient, useSession } from "@/lib/auth-client";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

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
      <div className="min-h-screen flex items-center justify-center bg-dark-deep relative overflow-hidden">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 2. Active Session Warning Page (Mismatch Gating)
  if (session && inviteEmail && session.user.email !== inviteEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-deep relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md px-6 z-10"
          >
            <Card className="border-amber-500/20 bg-dark-surface/50 backdrop-blur-xl shadow-2xl">
              <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-500">
                    <AlertTriangle size={24} />
                  </div>
                </div>
                <CardTitle className="text-2xl font-heading font-bold tracking-tight text-white">Active Session Detected</CardTitle>
                <CardDescription className="text-muted-foreground font-body">
                  You are currently signed in with another account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 text-center">
                <div className="bg-dark-deep/40 rounded-xl p-4 border border-gold/5 space-y-2">
                  <p className="text-sm text-foreground/80 font-medium">Logged in as:</p>
                  <p className="text-base text-white font-semibold">{session.user.name}</p>
                  <p className="text-xs text-muted-foreground">{session.user.email}</p>
                  <span className="inline-block px-3 py-1 mt-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-gold/10 text-gold border border-gold/10">
                    {session.user.role}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  To accept this invitation and set up a new operator profile, please sign out first.
                </p>
              </CardContent>
              <CardFooter className="flex flex-col space-y-3 pt-6 border-t border-gold/5">
                <Button 
                  onClick={handleSignOutAndContinue} 
                  className="w-full bg-gold hover:bg-gold-light text-background font-semibold py-6 transition-all duration-300"
                  disabled={isSigningOut}
                >
                  {isSigningOut ? "Signing out..." : "Sign Out & Continue"}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = "/"}
                  className="w-full border-gold/20 hover:bg-gold/10 hover:text-white text-gold font-medium py-6 transition-all duration-300"
                >
                  Go to Active Dashboard
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      );
    }

  // 3. Warning Error State Page (Revoked / Expired / Used / Invalid)
  if (tokenError || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-deep relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md px-6 z-10"
        >
          <div className="mb-8 text-center">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors group"
            >
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>

          <Card className="border-amber-500/20 bg-dark-surface/50 backdrop-blur-xl shadow-2xl">
            <CardHeader className="space-y-1 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-500">
                  <AlertTriangle size={24} />
                </div>
              </div>
              <CardTitle className="text-2xl font-heading font-bold tracking-tight text-white">Invitation Inactive</CardTitle>
              <CardDescription className="text-muted-foreground font-body">
                We encountered an issue with your onboarding link.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center text-sm text-muted-foreground pt-4 leading-relaxed space-y-4">
              <div className="bg-dark-deep/40 rounded-xl p-4 border border-amber-500/10 text-amber-300 font-medium">
                {tokenError || "The secure invitation token is missing or malformed."}
              </div>
              <p className="text-xs">
                Please contact the platform administrator to generate and share a new invitation link.
              </p>
            </CardContent>
            <CardFooter className="flex justify-center border-t border-gold/10 pt-6">
              <Link to="/auth/login" className="text-gold font-semibold hover:underline decoration-gold/30 underline-offset-4 flex items-center gap-1">
                Go to Sign In <ArrowRight size={14} />
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    );
  }

  // 4. Normal Invitation Accept Form
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-deep relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md px-6 z-10"
      >
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors mb-8 group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <Card className="border-gold/20 bg-dark-surface/50 backdrop-blur-xl shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold">
                <Lock size={24} />
              </div>
            </div>
            <CardTitle className="text-3xl font-heading font-bold tracking-tight text-white">Accept Invitation</CardTitle>
            <CardDescription className="text-muted-foreground font-body">
              Onboarding as {inviteRole === "chef" ? "a Chef Vendor" : "a Fleet Rider"} ({inviteEmail})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground/90">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input 
                    id="name" 
                    type="text" 
                    placeholder="John Doe" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-dark-deep/50 border-gold/10 focus:border-gold transition-colors text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground/90">Password</Label>
                <PasswordInput 
                  id="password" 
                  placeholder="••••••••" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-dark-deep/50 border-gold/10 focus:border-gold transition-colors text-white"
                />
                <p className="text-[10px] text-muted-foreground leading-relaxed mt-1">
                  Password must be at least 8 characters long and include numbers or symbols.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground/90">Confirm Password</Label>
                <PasswordInput 
                  id="confirmPassword" 
                  placeholder="••••••••" 
                  required 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-dark-deep/50 border-gold/10 focus:border-gold transition-colors text-white"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gold hover:bg-gold-light text-background font-semibold py-6 transition-all duration-300 mt-2"
                disabled={isLoading}
              >
                {isLoading ? "Setting up account..." : "Complete Setup & Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 border-t border-gold/10 pt-6">
            <div className="text-center text-sm text-muted-foreground">
              Already accepted?{" "}
              <Link to="/auth/login" className="text-gold font-semibold hover:underline decoration-gold/30 underline-offset-4">
                Sign in instead
              </Link>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default AcceptInvite;
