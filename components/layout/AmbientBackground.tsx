"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function AmbientBackground() {
  const reduce = usePrefersReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-abyss to-[#020617]" />
      <div className="absolute -left-1/3 top-[-20%] h-[55vh] w-[55vh] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute -right-1/4 bottom-[-25%] h-[60vh] w-[60vh] rounded-full bg-indigo-600/10 blur-[140px]" />
      <div className="absolute left-1/3 top-1/2 h-[40vh] w-[40vh] -translate-y-1/2 rounded-full bg-teal-400/5 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_55%)]" />
      <div className="absolute inset-0 opacity-[0.22] mix-blend-overlay [background-image:url('https://grainy-gradients.vercel.app/noise.svg')]" />
      {!reduce && (
        <motion.div
          className="absolute inset-0 opacity-30 mix-blend-screen"
          animate={{
            background: [
              "radial-gradient(600px circle at 20% 20%, rgba(34,211,238,0.12), transparent 40%)",
              "radial-gradient(700px circle at 80% 30%, rgba(99,102,241,0.12), transparent 45%)",
              "radial-gradient(650px circle at 40% 80%, rgba(45,212,191,0.10), transparent 40%)",
              "radial-gradient(600px circle at 20% 20%, rgba(34,211,238,0.12), transparent 40%)",
            ],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}
