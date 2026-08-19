"use client";

import { motion } from "framer-motion";
import { Lock, KeyRound, Eye, ShieldCheck, LucideIcon } from "lucide-react";
import { securityPoints } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Lock,
  KeyRound,
  Eye,
  ShieldCheck,
};

export default function Security() {
  return (
    <section id="security" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Lock visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[340px] sm:h-[420px] flex items-center justify-center order-2 lg:order-1"
          >
            <motion.div
              className="absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-emerald-glow/10 blur-[80px]"
              animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.05, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                className="absolute rounded-full border border-emerald-glow/15"
                style={{
                  height: `${180 + ring * 70}px`,
                  width: `${180 + ring * 70}px`,
                }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: ring * 0.4,
                }}
              />
            ))}
            <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-3xl glass-strong border border-emerald-glow/25 shadow-glow">
              <Lock className="h-11 w-11 sm:h-12 sm:w-12 text-emerald-glow" strokeWidth={1.5} />
            </div>
          </motion.div>

          {/* Copy + points */}
          <div className="order-1 lg:order-2">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-glow/80">
              Security
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mt-4 leading-tight">
              Your money deserves serious protection.
            </h2>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {securityPoints.map((p, i) => {
                const Icon = iconMap[p.icon];
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-glow/10 border border-emerald-glow/20">
                      <Icon className="h-4 w-4 text-emerald-glow" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white/90">
                        {p.title}
                      </div>
                      <div className="text-xs text-white/50 mt-1 leading-relaxed">
                        {p.description}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
