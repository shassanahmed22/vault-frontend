"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function TrustStrip() {
  return (
    <section className="relative border-y border-line py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <div className="font-mono text-2xl sm:text-3xl font-semibold numeric text-gradient">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm text-white/45 mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
