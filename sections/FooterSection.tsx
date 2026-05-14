"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/site";

export function FooterSection() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] px-5 py-14 md:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg"
        >
          {site.footerQuote}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="h-px w-40 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-xs text-slate-500"
        >
          © {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind
          CSS, and Framer Motion.
        </motion.p>
      </div>
    </footer>
  );
}
