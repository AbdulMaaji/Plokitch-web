import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Mail, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate reset link sending
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      toast.success("Recovery link sent!", {
        description: "Please check your email for instructions.",
      });
    }, 1500);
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
            <h1 className="text-lg font-semibold text-foreground mt-5">
              {isSent ? "Check your email" : "Forgot password?"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isSent
                ? "We've sent a password recovery link to your email."
                : "Enter your email and we'll send you a reset link."}
            </p>
          </div>

          <SectionDivider color="gold" className="my-6" />

          {!isSent ? (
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
                    className="pl-10"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Button type="submit" variant="teal" className="w-full h-11" disabled={isLoading}>
                  {isLoading ? "Sending link..." : "Send Reset Link"}
                </Button>
              </motion.div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col items-center text-center gap-3 pb-2">
                <div className="w-12 h-12 rounded-full bg-teal/10 text-teal flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <p className="text-sm text-muted-foreground max-w-xs">
                  If an account exists for that email, you'll receive a reset link shortly.
                </p>
              </div>
              <Button onClick={() => navigate("/auth/login")} variant="teal" className="w-full h-11">
                Return to Login
              </Button>
              <button
                onClick={() => setIsSent(false)}
                className="w-full text-center text-sm text-gold hover:text-gold/80 underline-offset-4 hover:underline"
              >
                Didn't receive the email? Try again
              </button>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Remember your password?{" "}
            <Link
              to="/auth/login"
              className="text-gold hover:text-gold/80 underline-offset-4 hover:underline font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/auth/login"
            className="text-sm text-gold hover:text-gold/80 underline-offset-4 hover:underline"
          >
            ← Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
