import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-[#0D1B2A] border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        {/* Wordmark */}
        <Link
          to="/"
          className="text-[#B8962E] font-extrabold text-2xl tracking-tight"
          onClick={() => setOpen(false)}
        >
          Plokitch
        </Link>

        {/* Center links — desktop */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-[15px] font-medium transition-colors ${
                isActive(link.to)
                  ? "text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions — desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/join"
            className="px-5 py-2.5 rounded-full bg-[#1B6B72] hover:bg-[#155257] text-white text-[14px] font-semibold transition-colors"
          >
            Join Us
          </Link>
          <Link
            to="/auth/login"
            className="px-5 py-2.5 rounded-full border border-[#B8962E] text-[#B8962E] hover:bg-[#B8962E] hover:text-[#0D1B2A] text-[14px] font-semibold transition-colors"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile slide-out drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 z-50 h-full w-[78%] max-w-xs bg-[#0D1B2A] border-l border-white/10 p-6 flex flex-col md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="text-[#B8962E] font-extrabold text-xl">Plokitch</span>
                <button
                  className="text-white p-2 -mr-2"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`py-3 text-[16px] font-medium transition-colors ${
                      isActive(link.to) ? "text-white" : "text-white/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Link
                  to="/join"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-5 py-3 rounded-full bg-[#1B6B72] text-white text-[15px] font-semibold"
                >
                  Join Us
                </Link>
                <Link
                  to="/auth/login"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-5 py-3 rounded-full border border-[#B8962E] text-[#B8962E] text-[15px] font-semibold"
                >
                  Sign In
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
