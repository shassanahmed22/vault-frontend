"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Wifi, TrendingUp, Bell } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { spendingChart, transactions } from "@/lib/data";

export default function Hero() {
  const max = Math.max(...spendingChart);

  return (
    <section
      id="top"
      className="relative pt-40 pb-24 lg:pt-48 lg:pb-32 overflow-hidden"
    >
      {/* ambient glow background */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <motion.div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full bg-emerald-glow/10 blur-[120px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-white/70 mb-7"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow animate-pulse-glow" />
              Now managing $2.4B+ for 180K+ people
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-semibold leading-[1.05] tracking-tight text-gradient"
            >
              Your money.
              <br />
              Your control.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg text-white/60 max-w-md leading-relaxed"
            >
              Vault gives you a smarter way to manage your money, understand
              your spending, and make better financial decisions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollToSection("pricing")}
                className="group px-6 py-3.5 rounded-xl bg-white text-base-950 font-medium hover:bg-white/90 transition-all active:scale-95 flex items-center gap-2"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollToSection("analytics")}
                className="px-6 py-3.5 rounded-xl glass text-white/90 font-medium hover:bg-white/10 transition-all active:scale-95"
              >
                Explore Vault
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-14 flex items-center gap-8"
            >
              {[
                ["$2.4B+", "Managed"],
                ["180K+", "Users"],
                ["4.9/5", "Rating"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="font-mono text-xl font-semibold numeric">{value}</div>
                  <div className="text-xs text-white/45 mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: mockup */}
          <div className="relative h-[480px] sm:h-[560px] lg:h-[600px]">
            {/* Balance card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute top-0 right-0 w-[92%] sm:w-[85%] rounded-2xl glass-strong border border-line shadow-card p-6 animate-float"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-sm text-white/50">Total Balance</span>
                <span className="flex items-center gap-1 text-xs text-emerald-glow bg-emerald-glow/10 px-2 py-1 rounded-full">
                  <TrendingUp className="h-3 w-3" /> +12.4%
                </span>
              </div>
              <div className="font-mono text-4xl font-semibold numeric mb-6">
                $24,580.00
              </div>
              <div className="flex items-end gap-1.5 h-16">
                {spendingChart.map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(v / max) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.04, ease: "easeOut" }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-emerald-deep/40 to-emerald-glow"
                  />
                ))}
              </div>
            </motion.div>

            {/* Virtual card */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="absolute top-[210px] sm:top-[250px] left-0 w-[78%] sm:w-[70%] rounded-2xl p-5 shadow-glow animate-float-slow"
              style={{
                background:
                  "linear-gradient(135deg, #131619 0%, #0A0B0D 60%, #062018 100%)",
                border: "1px solid rgba(52,211,153,0.25)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm tracking-wide text-white/80">
                  VAULT
                </span>
                <Wifi className="h-4 w-4 text-white/50 rotate-90" />
              </div>
              <div className="mt-8 font-mono text-sm text-white/60 tracking-[0.2em] numeric">
                4291 •••• •••• 8823
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider">
                    Card holder
                  </div>
                  <div className="text-sm text-white/80 mt-0.5">H. Rahman</div>
                </div>
                <span className="h-6 w-6 rounded-full bg-emerald-glow/80" />
              </div>
            </motion.div>

            {/* Transactions card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-0 right-2 sm:right-6 w-[80%] sm:w-[70%] rounded-2xl glass-strong border border-line shadow-card p-5 animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="text-xs text-white/50 mb-3">Recent activity</div>
              <div className="space-y-3">
                {transactions.slice(0, 3).map((t) => (
                  <div key={t.id} className="flex items-center justify-between">
                    <span className="text-sm text-white/75">{t.name}</span>
                    <span className="font-mono text-sm text-white/60 numeric">
                      -${Math.abs(t.amount).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating notification chip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute top-[160px] sm:top-[190px] right-2 sm:right-8 glass-strong border border-line rounded-xl px-3.5 py-2.5 shadow-card flex items-center gap-2 animate-float"
              style={{ animationDelay: "0.8s" }}
            >
              <Bell className="h-3.5 w-3.5 text-emerald-glow" />
              <span className="text-xs text-white/80">Payment received</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
