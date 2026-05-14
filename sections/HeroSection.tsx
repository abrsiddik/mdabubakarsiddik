"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ChevronDown,
  Compass,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { site } from "@/lib/site";

export function HeroSection() {
  const reduce = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollY, [0, 320], [1, reduce ? 1 : 0]);
  const scale = useTransform(scrollY, [0, 700], [1, reduce ? 1 : 0.97]);

  const routeProgress = useSpring(0, { stiffness: 60, damping: 22 });

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-32"
    >
      <RouteCanvas pathSpring={routeProgress} reduced={reduce} />

      <motion.div
        style={{ y, opacity: fade, scale }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100/90 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-200" aria-hidden />
          <span>{site.role}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-pretty text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="block bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            {site.tagline}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 md:text-lg"
        >
          {site.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02] active:scale-[0.99]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-300 via-emerald-300 to-sky-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative">View Projects</span>
            <ArrowDownRight className="relative h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href={site.cvPath}
            download
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/35 hover:bg-white/[0.07]"
          >
            Download CV
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-transparent px-7 py-3.5 text-sm font-semibold text-cyan-200/90 underline-offset-4 transition hover:text-white hover:underline"
          >
            Contact Me
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid w-full max-w-4xl gap-4 md:grid-cols-3"
        >
          <GlassPanel glow className="p-5 text-left">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/90">
              <Compass className="h-4 w-4" aria-hidden />
              Atlas
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Story-first interfaces shaped by miles traveled and frames captured.
            </p>
          </GlassPanel>
          <GlassPanel className="p-5 text-left">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Motion Language
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Parallax depth, staggered reveals, and tactile hover states—always
              purposeful.
            </p>
          </GlassPanel>
          <GlassPanel className="p-5 text-left">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Engineering Poise
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Typed, componentized, and ready for production realities—not demo
              fluff.
            </p>
          </GlassPanel>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-500"
        aria-hidden
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.35em]">
          Scroll
        </span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 opacity-70" />
        </motion.span>
      </motion.div>
    </section>
  );
}

function RouteCanvas({
  pathSpring,
  reduced,
}: {
  pathSpring: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  const { scrollY } = useScroll();
  const draw = useTransform(scrollY, [0, 420], [0, 1]);

  useEffect(() => {
    const unsub = draw.on("change", (v) => {
      pathSpring.set(reduced ? 1 : v);
    });
    pathSpring.set(reduced ? 1 : draw.get());
    return () => unsub();
  }, [draw, pathSpring, reduced]);

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full text-cyan-400/35"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="routeGrad" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="rgba(34,211,238,0.1)" />
          <stop offset="0.5" stopColor="rgba(45,212,191,0.55)" />
          <stop offset="1" stopColor="rgba(56,189,248,0.15)" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d="M-40,180 C120,40 260,260 420,120 S760,40 980,200 1220,60 1500,220"
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth="1.4"
        strokeLinecap="round"
        filter="url(#glow)"
        style={{ pathLength: pathSpring }}
      />
      <motion.path
        d="M40,520 C200,360 360,620 560,420 S900,300 1180,520 1400,360 1680,520"
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity={0.55}
        style={{ pathLength: pathSpring }}
      />
    </svg>
  );
}
