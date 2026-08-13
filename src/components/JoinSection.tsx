import { useState } from "react";
import { motion } from "framer-motion";
import { ChefHat, Bike, Send, CheckCircle, Loader2, User, Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import SectionDivider from "./SectionDivider";

const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";

type RoleType = "chef" | "rider";

const JoinSection = () => {
  const [selectedRole, setSelectedRole] = useState<RoleType>("chef");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone) {
      toast.error("Please fill in your name, email, and phone number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/contact/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: selectedRole,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setIsSubmitted(true);
        toast.success("Application submitted!", {
          description: "We'll review your application and get back to you soon.",
        });
      } else {
        toast.error(data.error || "Failed to submit application.");
      }
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="join" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-deep pointer-events-none" />
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: `radial-gradient(circle at 30% 50%, hsl(var(--gold)) 0%, transparent 50%)` }}
        />
        <div className="relative container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-emerald-400" />
            </div>
            <h3 className="text-3xl font-heading font-bold text-white mb-4">Application Received!</h3>
            <p className="text-muted-foreground font-body leading-relaxed max-w-md mx-auto">
              Thank you for your interest in joining Plokitch. Our team will review your application and contact you within 24–48 hours.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ fullName: "", email: "", phone: "", location: "", message: "" });
              }}
              className="mt-8 text-gold text-sm font-body font-semibold hover:underline underline-offset-4"
            >
              Submit another application →
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="join" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-deep pointer-events-none" />
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle at 30% 50%, hsl(var(--gold)) 0%, transparent 50%)` }}
      />

      <div className="relative container mx-auto px-6">
        <SectionDivider label="Join Our Network" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading text-center mt-4 mb-4"
        >
          Become a <span className="italic text-gold">Partner</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-muted-foreground font-body max-w-2xl mx-auto mb-14"
        >
          Ready to turn your kitchen into a business or earn as a delivery rider? Apply below and our team will get you onboarded.
        </motion.p>

        <div className="max-w-2xl mx-auto">
          {/* Role Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex items-center justify-center gap-4 mb-10"
          >
            <button
              type="button"
              onClick={() => setSelectedRole("chef")}
              className={`flex items-center gap-3 px-7 py-4 rounded-2xl border transition-all duration-300 font-body font-semibold text-sm ${
                selectedRole === "chef"
                  ? "bg-gold/10 border-gold/40 text-gold shadow-lg shadow-gold/5"
                  : "bg-card/50 border-border/30 text-muted-foreground hover:border-border/60"
              }`}
            >
              <ChefHat size={20} />
              Join as Chef
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole("rider")}
              className={`flex items-center gap-3 px-7 py-4 rounded-2xl border transition-all duration-300 font-body font-semibold text-sm ${
                selectedRole === "rider"
                  ? "bg-gold/10 border-gold/40 text-gold shadow-lg shadow-gold/5"
                  : "bg-card/50 border-border/30 text-muted-foreground hover:border-border/60"
              }`}
            >
              <Bike size={20} />
              Join as Rider
            </button>
          </motion.div>

          {/* Form Card */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card/80 backdrop-blur-md border border-border/40 rounded-3xl p-8 md:p-10 space-y-6 shadow-2xl"
          >
            <div className="text-center mb-2">
              <p className="text-xs font-body text-gold uppercase tracking-[0.2em] font-bold">
                {selectedRole === "chef" ? "Chef / Vendor Application" : "Delivery Rider Application"}
              </p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label htmlFor="join-fullName" className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <User size={13} className="text-gold" /> Full Name <span className="text-red-400">*</span>
              </label>
              <input
                id="join-fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full h-12 px-4 rounded-xl bg-background/60 border border-border/30 text-white font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="join-email" className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <Mail size={13} className="text-gold" /> Email Address <span className="text-red-400">*</span>
              </label>
              <input
                id="join-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className="w-full h-12 px-4 rounded-xl bg-background/60 border border-border/30 text-white font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label htmlFor="join-phone" className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <Phone size={13} className="text-gold" /> Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                id="join-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+234 800 000 0000"
                className="w-full h-12 px-4 rounded-xl bg-background/60 border border-border/30 text-white font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label htmlFor="join-location" className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <MapPin size={13} className="text-gold" /> Location / Area
              </label>
              <input
                id="join-location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleInputChange}
                placeholder={selectedRole === "chef" ? "e.g. Federal Low Cost, Gombe" : "e.g. GRA, Gombe"}
                className="w-full h-12 px-4 rounded-xl bg-background/60 border border-border/30 text-white font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="join-message" className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <MessageSquare size={13} className="text-gold" /> 
                {selectedRole === "chef" ? "Tell us about your kitchen" : "Tell us about yourself"}
              </label>
              <textarea
                id="join-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleInputChange}
                placeholder={
                  selectedRole === "chef"
                    ? "What type of dishes do you cook? Any specialties?"
                    : "Do you have a vehicle? What areas can you cover?"
                }
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border/30 text-white font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 rounded-xl bg-gold text-background font-body font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-all duration-300 shadow-xl shadow-gold/10 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Submit Application
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-muted-foreground/60 font-body">
              By submitting, you agree to be contacted by the Plokitch team regarding your application.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
