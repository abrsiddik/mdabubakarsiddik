"use client";

import { motion } from "framer-motion";
import { MapPin, Orbit } from "lucide-react";
import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

const badges = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Figma",
  "Storytelling",
  "Cinematography",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-28 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Chapter I"
          title="A studio mindset—grounded in code, lifted by story."
          subtitle="Where engineering discipline meets creative intuition."
        />

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-cyan-500/25 via-indigo-500/10 to-transparent blur-2xl" />
            <GlassPanel glow className="group relative overflow-hidden rounded-[28px] p-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-slate-950">
                <Image
                  src={site.aboutProfileImage}
                  alt={site.name}
                  fill
                  className="object-cover object-[center_22%] transition duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/55 to-abyss/10"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_45%),radial-gradient(circle_at_80%_25%,rgba(99,102,241,0.12),transparent_42%)]"
                  aria-hidden
                />
                <motion.div
                  aria-hidden
                  className="absolute inset-0 opacity-35 mix-blend-screen"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 18, repeat: Infinity, repeatType: "mirror" }}
                  style={{
                    backgroundImage:
                      "linear-gradient(120deg, rgba(255,255,255,0.07) 0%, transparent 35%, rgba(255,255,255,0.05) 55%, transparent 80%)",
                    backgroundSize: "220% 220%",
                  }}
                />
                <div className="absolute inset-x-6 bottom-6">
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-xl">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <MapPin className="h-4 w-4 text-cyan-300" aria-hidden />
                      Bangladesh — crafting for the world
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Travel frames the eye; engineering sharpens the hand.
                    </p>
                  </div>
                </div>
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/90 backdrop-blur-md">
                  <Orbit className="h-3.5 w-3.5" aria-hidden />
                  {site.name}
                </div>
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-pretty text-lg leading-relaxed text-slate-300 md:text-xl">
              {site.about}
            </p>
            <p className="mt-6 text-pretty text-base leading-relaxed text-slate-400">
              From cinematic landing pages to resilient component systems, the
              work chases a single feeling: immersion. Motion is not decoration;
              it is punctuation. Color is not theme; it is temperature.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {badges.map((b, i) => (
                <motion.span
                  key={b}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.04 * i }}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 shadow-[0_0_0_1px_rgba(34,211,238,0.08)] backdrop-blur-md"
                >
                  {b}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
