"use client";

import { motion } from "framer-motion";
import { Clapperboard, Code2, Film, GitBranch, Mountain, Plane } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { creatorJourney, developerJourney } from "@/lib/site";

const devIcons = [Code2, GitBranch, Mountain, Plane];
const creatorIcons = [Film, Clapperboard, Plane, Mountain];

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative z-10 scroll-mt-28 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Dual Narrative"
          title="Creator + Developer—two journeys, one voice."
          subtitle="The timeline is split, but the story converges: technology as a vessel for human wonder."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
          >
            <GlassPanel glow className="relative h-full overflow-hidden p-8">
              <div className="absolute right-0 top-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-200/90">
                  Left channel
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                  Developer Journey
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Precision, systems, and the quiet thrill of a build that feels
                  inevitable in the hand.
                </p>

                <ol className="relative mt-10 space-y-8 border-l border-white/10 pl-8">
                  {developerJourney.map((item, i) => {
                    const Icon = devIcons[i % devIcons.length];
                    return (
                      <motion.li
                        key={item.title}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: i * 0.06 }}
                        className="relative"
                      >
                        <span className="absolute -left-[39px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.18)]">
                          <Icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <h4 className="text-base font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {item.body}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <GlassPanel className="relative h-full overflow-hidden p-8">
              <div className="absolute left-0 bottom-0 h-44 w-44 -translate-x-10 translate-y-10 rounded-full bg-fuchsia-500/10 blur-3xl" />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-fuchsia-200/90">
                  Right channel
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                  Creator Journey
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Frames, sound, and the emotional geography of places that refuse
                  to be “content.”
                </p>

                <ol className="relative mt-10 space-y-8 border-l border-white/10 pl-8">
                  {creatorJourney.map((item, i) => {
                    const Icon = creatorIcons[i % creatorIcons.length];
                    return (
                      <motion.li
                        key={item.title}
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: i * 0.06 }}
                        className="relative"
                      >
                        <span className="absolute -left-[39px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 text-fuchsia-100 shadow-[0_0_30px_rgba(232,121,249,0.16)]">
                          <Icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <h4 className="text-base font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {item.body}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
