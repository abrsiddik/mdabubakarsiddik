"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/site";

const covers: Record<(typeof projects)[number]["slug"], string> = {
  airbridge:
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80",
  "qr-toolkit":
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
  "getway-generator":
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
  "way-to-adventure":
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
};

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-28 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Works"
          title="Featured projects—built like scenes, shipped like products."
          subtitle="Glass, depth, and motion—each build is a narrative arc with a launch plan."
        />

        <div className="space-y-10 md:space-y-14">
          {projects.map((p, index) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.65, delay: index * 0.05 }}
            >
              <GlassPanel className="group overflow-hidden p-2 md:p-3">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div
                    className={`relative overflow-hidden rounded-2xl lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className={`relative aspect-[16/10] w-full bg-gradient-to-br ${p.accent}`}
                    >
                      <Image
                        src={covers[p.slug]}
                        alt=""
                        fill
                        className="object-cover opacity-55 mix-blend-luminosity transition duration-700 group-hover:scale-[1.03] group-hover:opacity-70"
                        sizes="(max-width:1024px) 100vw, 60vw"
                        priority={index === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/20 to-transparent" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.25),transparent_45%)] opacity-60 mix-blend-screen" />
                      <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-100 backdrop-blur-md">
                        Case Study
                      </div>
                    </div>
                  </div>

                  <div
                    className={`px-4 py-4 md:px-6 md:py-6 lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-400 md:text-base">
                      {p.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-100/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <motion.a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                      >
                        Live demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </motion.a>
                      <motion.a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/35"
                      >
                        <Github className="h-4 w-4" aria-hidden />
                        GitHub
                      </motion.a>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
