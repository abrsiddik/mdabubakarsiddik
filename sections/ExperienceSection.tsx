"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-28 border-t border-white/[0.06] bg-gradient-to-b from-transparent to-white/[0.02] px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Field Notes"
          title="Experience—where digital craft meets real-world storytelling."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
            >
              <GlassPanel
                glow={exp.accent === "cyan"}
                className={cn(
                  "group h-full p-7 transition duration-500 hover:-translate-y-1",
                  exp.accent === "violet" &&
                    "hover:border-fuchsia-400/25 hover:shadow-[0_0_55px_rgba(232,121,249,0.10)]",
                  exp.accent === "cyan" &&
                    "hover:border-cyan-400/25 hover:shadow-[0_0_55px_rgba(34,211,238,0.10)]",
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl border bg-white/[0.03]",
                      exp.accent === "cyan" &&
                        "border-cyan-400/25 text-cyan-200 shadow-[0_0_35px_rgba(34,211,238,0.12)]",
                      exp.accent === "violet" &&
                        "border-fuchsia-400/25 text-fuchsia-100 shadow-[0_0_35px_rgba(232,121,249,0.12)]",
                    )}
                  >
                    <Briefcase className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                      {exp.role}
                    </h3>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${exp.company} website (opens in new tab)`}
                      className={cn(
                        "mt-2 inline-block text-sm font-semibold underline-offset-4 transition hover:underline",
                        exp.accent === "cyan" &&
                          "text-cyan-200/90 hover:text-cyan-100",
                        exp.accent === "violet" &&
                          "text-fuchsia-200/90 hover:text-fuchsia-100",
                      )}
                    >
                      {exp.company}
                    </a>
                  </div>
                </div>

                <ul className="mt-6 space-y-2 text-sm text-slate-400">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/60" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
                  style={{
                    background:
                      exp.accent === "cyan"
                        ? "radial-gradient(600px circle at 20% 0%, rgba(34,211,238,0.10), transparent 45%)"
                        : "radial-gradient(600px circle at 80% 0%, rgba(232,121,249,0.10), transparent 45%)",
                  }}
                />
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
