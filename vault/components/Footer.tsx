"use client";

import { ShieldCheck, Twitter, Linkedin, Github } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const productLinks = [
  { label: "Features", id: "features" },
  { label: "Security", id: "security" },
  { label: "Pricing", id: "pricing" },
  { label: "Analytics", id: "analytics" },
];

const companyLinks = [
  { label: "About", id: "about" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <button
              onClick={() => scrollToSection("top")}
              className="flex items-center gap-2"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-glow to-emerald-deep">
                <ShieldCheck className="h-4.5 w-4.5 text-base-950" size={18} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-semibold">VAULT</span>
            </button>
            <p className="mt-4 text-sm text-white/40 max-w-xs leading-relaxed">
              A premium fintech product concept — frontend portfolio piece
              only. No real accounts, payments, or data.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Social link (demo)"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-white/50 hover:text-white hover:border-emerald-glow/30 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-white/40 mb-4">
              Product
            </div>
            <ul className="space-y-3">
              {productLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToSection(l.id)}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-white/40 mb-4">
              Company
            </div>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToSection(l.id)}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-white/40 mb-4">
              Legal
            </div>
            <ul className="space-y-3">
              {["Privacy", "Terms", "Security"].map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-white/35">
            © {new Date().getFullYear()} Vault. Portfolio concept — not a real financial product.
          </span>
          <span className="text-xs text-white/35">
            Designed &amp; built as a frontend case study.
          </span>
        </div>
      </div>
    </footer>
  );
}
