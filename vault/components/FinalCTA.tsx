"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

export default function FinalCTA() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-70" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-gradient"
        >
          Take control of your money.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-white/55"
        >
          Everything you need to make smarter financial decisions, in one place.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-9"
        >
          <button
            onClick={() => scrollToSection("pricing")}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-base-950 font-medium hover:bg-white/90 transition-all active:scale-95"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
