"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { categoryBreakdown, spendingChart, transactions } from "@/lib/data";

const summary = [
  { label: "Total Balance", value: "$24,580.00", trend: null },
  { label: "Monthly Income", value: "+$8,420", trend: "up" },
  { label: "Monthly Spending", value: "-$3,280", trend: "down" },
  { label: "Savings", value: "$12,450", trend: null },
];

export default function Analytics() {
  const max = Math.max(...spendingChart);

  return (
    <section id="analytics" className="relative py-28 lg:py-36 bg-base-900/40 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-emerald-glow/80">
            Analytics
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mt-4 leading-tight">
            A clear, real-time view of your money.
          </h2>
        </motion.div>

        {/* Summary row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {summary.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-line bg-base-950/60 p-5"
            >
              <div className="text-xs text-white/45 mb-2">{s.label}</div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xl sm:text-2xl font-semibold numeric">
                  {s.value}
                </span>
                {s.trend === "up" && (
                  <ArrowUpRight className="h-4 w-4 text-emerald-glow" />
                )}
                {s.trend === "down" && (
                  <ArrowDownRight className="h-4 w-4 text-white/40" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main dashboard grid */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 rounded-2xl border border-line bg-base-950/60 p-6"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-sm text-white/60">Spending overview</span>
              <span className="text-xs text-white/40">Last 12 weeks</span>
            </div>
            <div className="flex items-end gap-2 sm:gap-3 h-44">
              {spendingChart.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(v / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
                  className="flex-1 rounded-md bg-gradient-to-t from-emerald-deep/30 to-emerald-glow/90 hover:from-emerald-deep/50 hover:to-emerald-glow transition-colors"
                />
              ))}
            </div>
          </motion.div>

          {/* Category breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-line bg-base-950/60 p-6"
          >
            <span className="text-sm text-white/60">By category</span>
            <div className="mt-6 space-y-4">
              {categoryBreakdown.map((c, i) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-white/60">{c.label}</span>
                    <span className="font-mono text-white/50 numeric">{c.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: c.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 rounded-2xl border border-line bg-base-950/60 p-6"
        >
          <span className="text-sm text-white/60">Recent transactions</span>
          <div className="mt-5 divide-y divide-line">
            {transactions.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-xs font-medium text-white/70">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <div className="text-sm text-white/85">{t.name}</div>
                    <div className="text-xs text-white/40">{t.category}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-white/85 numeric">
                    -${Math.abs(t.amount).toFixed(2)}
                  </div>
                  <div className="text-xs text-white/35">{t.date}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
