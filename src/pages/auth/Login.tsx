import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Mail } from "lucide-react";
import { useSession, signIn } from "@/lib/auth-client";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { data, error } = await signIn.email({
      email,
      password,
    });

    setIsLoading(false);

    if (error) {
      toast.error(error.message || "Failed to sign in. Please check your credentials.");
      return;
    }

    if (data) {
      toast.success("Welcome back!");

      // Better Auth returns user in the data object
      // Using type assertion as role is an additional field
      const role = (data.user as any)?.role || "customer";

      if (role === "admin") {
        const adminUrl = import.meta.env.VITE_ADMIN_URL || "http://localhost:3001";
        window.location.href = adminUrl;
      } else if (role === "chef") {
        navigate("/chef");
      } else if (role === "rider") {
        navigate("/rider");
      } else if (role === "company_rider") {
        navigate("/fleet");
      } else {
        navigate("/customer");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="card-surface rounded-lg shadow-xl p-8">
          {/* Wordmark */}
          <div className="text-center">
            <Link to="/" className="font-heading text-2xl font-extrabold text-gold tracking-tight">
              Plokitch
            </Link>
            <h1 className="text-lg font-semibold text-foreground mt-5">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sign in to access your account
            </p>
          </div>

          <SectionDivider color="gold" className="my-6" />

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="space-y-2"
            >
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </Label>
                <Link
                  to="/auth/forgot-password"
                  className="text-sm text-gold hover:text-gold/80 underline-offset-4 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <Button type="submit" variant="teal" className="w-full h-11" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </motion.div>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              to="/auth/register"
              className="text-gold hover:text-gold/80 underline-offset-4 hover:underline font-medium"
            >
              Sign up
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-gold hover:text-gold/80 underline-offset-4 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
