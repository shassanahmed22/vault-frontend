"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { pricingPlans } from "@/lib/data";

export default function Pricing() {
  const [toastOpen, setToastOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSelect = useCallback(() => {
    setToastOpen(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setToastOpen(false), 3200);
  }, []);

  return (
    <section id="pricing" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-emerald-glow/80">
            Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mt-4 leading-tight">
            Simple plans. No surprises.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 flex flex-col ${
                plan.highlighted
                  ? "border border-emerald-glow/40 bg-gradient-to-b from-emerald-glow/[0.08] to-base-900/60 shadow-glow"
                  : "border border-line bg-base-900/50"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-emerald-glow px-3 py-1 text-[11px] font-medium text-base-950">
                  <Sparkles className="h-3 w-3" /> Most Popular
                </span>
              )}

              <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
              <p className="text-xs text-white/45 mt-2 leading-relaxed h-8">
                {plan.description}
              </p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-semibold numeric">
                  {plan.price}
                </span>
                <span className="text-sm text-white/40">{plan.period}</span>
              </div>

              <ul className="mt-7 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                    <Check className="h-4 w-4 text-emerald-glow shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleSelect}
                className={`mt-8 w-full py-3 rounded-xl font-medium text-sm transition-all active:scale-95 ${
                  plan.highlighted
                    ? "bg-emerald-glow text-base-950 hover:bg-emerald-glow/90"
                    : "glass text-white/90 hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Demo toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed bottom-6 left-1/2 z-[60] glass-strong border border-emerald-glow/25 rounded-xl px-5 py-3.5 shadow-card flex items-center gap-3"
            role="status"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-glow/15 shrink-0">
              <Sparkles className="h-3.5 w-3.5 text-emerald-glow" />
            </span>
            <span className="text-sm text-white/85">
              Demo only — Vault is a portfolio concept.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
