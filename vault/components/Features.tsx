"use client";

import { motion } from "framer-motion";
import { Wallet, LineChart, BellRing, ShieldCheck, LucideIcon } from "lucide-react";
import { features } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Wallet,
  LineChart,
  BellRing,
  ShieldCheck,
};

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-emerald-glow/80">
            Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mt-4 leading-tight">
            Everything you need to stay financially ahead.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-line bg-base-900/60 p-7 overflow-hidden transition-colors hover:border-emerald-glow/30"
              >
                <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-emerald-glow/0 group-hover:bg-emerald-glow/10 blur-3xl transition-all duration-500" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-glow/10 border border-emerald-glow/20 mb-6">
                    <Icon className="h-5 w-5 text-emerald-glow" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
