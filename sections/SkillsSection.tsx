"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-28 border-y border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Interactive craft—tuned for product realities."
          subtitle="Hover the cards. Each cluster is a living toolkit—not a keyword dump."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
            >
              <GlassPanel className="group h-full p-6 transition duration-500 hover:border-cyan-400/25 hover:shadow-[0_0_50px_rgba(34,211,238,0.08)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-200/90">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden />
                      Stack
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-white md:text-2xl">
                      {cat.title}
                    </h3>
                  </div>
                  <motion.span
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 transition group-hover:border-cyan-400/30 group-hover:text-cyan-100"
                    whileHover={{ y: -2 }}
                  >
                    {cat.skills.length} skills
                  </motion.span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {cat.description}
                </p>

                <ul className="mt-6 space-y-4">
                  {cat.skills.map((s) => (
                    <li key={s.name}>
                      <div className="flex items-center justify-between gap-3 text-sm text-slate-200">
                        <span>{s.name}</span>
                        <span className="text-xs text-slate-500">{s.level}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          className={cn(
                            "h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400",
                          )}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
