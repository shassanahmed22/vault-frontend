"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const navLinks = [
  { label: "Features", id: "features" },
  { label: "Security", id: "security" },
  { label: "Pricing", id: "pricing" },
  { label: "About", id: "about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500`}
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-500 ${
            scrolled
              ? "glass-strong border border-line py-2.5 shadow-card"
              : "border border-transparent py-2"
          }`}
        >
          <button
            onClick={() => handleNav("top")}
            className="flex items-center gap-2 group"
            aria-label="Vault home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-glow to-emerald-deep shadow-glow">
              <ShieldCheck className="h-4.5 w-4.5 text-base-950" strokeWidth={2.5} size={18} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              VAULT
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button className="px-4 py-2 text-sm text-white/80 hover:text-white transition-colors">
              Login
            </button>
            <button
              onClick={() => handleNav("pricing")}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-white text-base-950 hover:bg-white/90 transition-all active:scale-95"
            >
              Get Started
            </button>
          </div>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="mt-2 glass-strong border border-line rounded-2xl p-4 flex flex-col gap-1 shadow-card">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className="text-left px-3 py-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="h-px bg-line my-2" />
                <button className="text-left px-3 py-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors">
                  Login
                </button>
                <button
                  onClick={() => handleNav("pricing")}
                  className="mt-1 px-3 py-2.5 rounded-lg bg-white text-base-950 font-medium text-center"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
