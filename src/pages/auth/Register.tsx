import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ChevronLeft, User } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSession, signUp } from "@/lib/auth-client";
import { toast } from "sonner";

const Register = () => {
  const navigate = useNavigate();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState("customer");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    restaurantName: "",
    location: "",
    vehicleType: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match. Please try again.");
      return;
    }

    setIsLoading(true);

    const name = `${formData.firstName} ${formData.lastName}`.trim();

    // In a real app with Better Auth, you would pass these extra fields.
    // If the schema requires specific endpoints to create a Vendor or Rider,
    // you would call them here right after signUp.
    const { data, error } = await signUp.email({
      email: formData.email,
      password: formData.password,
      name,
      role,
      phone: formData.phone,
    });

    setIsLoading(false);

    if (error) {
      toast.error(error.message || "Failed to create account.");
      return;
    }

    if (data) {
      toast.success(`Welcome to Plokitch! Your ${role} account is ready.`);
      if (role === "chef") navigate("/chef");
      else if (role === "rider") navigate("/rider");
      else navigate("/customer");
    }
  };

  const roles = [
    { id: "customer", label: "Customer", icon: User, description: "Order delicious home-cooked meals" },
  ];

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
              {step === 1 ? "Create your account" : "A few details"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {step === 1
                ? "Join Gombe's local kitchens as a customer"
                : "Fill in your details to get started"}
            </p>
          </div>

          <SectionDivider color="gold" className="my-6" />

          {step === 1 ? (
            <div className="space-y-6">
              <RadioGroup value={role} onValueChange={setRole} className="grid grid-cols-1 gap-4">
                {roles.map((r) => (
                  <div key={r.id}>
                    <RadioGroupItem value={r.id} id={r.id} className="peer sr-only" />
                    <Label
                      htmlFor={r.id}
                      className="flex flex-col items-center justify-between rounded-lg border-2 border-border bg-transparent p-6 hover:border-teal/40 peer-data-[state=checked]:border-teal peer-data-[state=checked]:bg-teal/5 cursor-pointer transition-all h-full"
                    >
                      <r.icon className={`mb-4 h-10 w-10 ${role === r.id ? "text-teal" : "text-muted-foreground"}`} />
                      <span className="text-lg font-semibold text-foreground mb-2">{r.label}</span>
                      <span className="text-xs text-center text-muted-foreground leading-relaxed">{r.description}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="mt-6 rounded-lg border border-teal/30 bg-teal/5 p-4 text-center space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Want to join as a vendor or rider?
                </p>
                <p className="text-xs text-muted-foreground">
                  Whether you're a home chef, restaurant, independent rider, or delivery company — applications are reviewed and onboarded by our team.
                </p>
                <Link
                  to="/join"
                  className="inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-teal border border-teal/40 rounded-md px-4 py-2 hover:bg-teal hover:text-white transition-all duration-200"
                >
                  Join as a Vendor or Rider
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <Button onClick={() => setStep(2)} variant="teal" className="w-full h-11">
                Continue as {role.charAt(0).toUpperCase() + role.slice(1)}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Button
                type="button"
                variant="outline-gold"
                onClick={() => setStep(1)}
                className="h-9 px-4 text-sm"
              >
                <ChevronLeft size={16} />
                Back
              </Button>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+234 800 000 0000"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </motion.div>

              {role === "chef" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="space-y-2">
                    <Label htmlFor="restaurantName" className="text-sm font-medium text-foreground">Restaurant Name</Label>
                    <Input
                      id="restaurantName"
                      placeholder="e.g. Andre's Bistro"
                      required
                      value={formData.restaurantName}
                      onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium text-foreground">Location / City</Label>
                    <Input
                      id="location"
                      placeholder="e.g. Gombe"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {role === "rider" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleType" className="text-sm font-medium text-foreground">Vehicle Type</Label>
                    <Input
                      id="vehicleType"
                      placeholder="e.g. Bicycle, Scooter, Car"
                      required
                      value={formData.vehicleType}
                      onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium text-foreground">City / Area</Label>
                    <Input
                      id="location"
                      placeholder="e.g. Gombe"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-foreground">Password</Label>
                  <PasswordInput
                    id="password"
                    placeholder="••••••••"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">Confirm Password</Label>
                  <PasswordInput
                    id="confirmPassword"
                    placeholder="••••••••"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />
                </div>
              </motion.div>

              <Button type="submit" variant="teal" className="w-full h-11" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>

              <p className="text-xs text-muted-foreground leading-relaxed text-center">
                By creating an account, you agree to our{" "}
                <a href="/terms" className="text-gold hover:text-gold/80 underline-offset-4 hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="/privacy" className="text-gold hover:text-gold/80 underline-offset-4 hover:underline">Privacy Policy</a>.
              </p>
            </form>
          )}

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-gold hover:text-gold/80 underline-offset-4 hover:underline font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
