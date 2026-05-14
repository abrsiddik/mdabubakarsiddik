"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function AcademicTreeSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const growth = useSpring(
    useTransform(scrollYProgress, [0.05, 0.95], reduce ? [1, 1] : [0, 1]),
    { stiffness: 70, damping: 26 },
  );

  const glow = useTransform(scrollYProgress, [0.2, 0.85], [0.25, 1]);
  const sway = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  const rootLabel = useTransform(scrollYProgress, [0.15, 0.28], [0, 1]);
  const trunkLabel = useTransform(scrollYProgress, [0.32, 0.45], [0, 1]);
  const branchLabel = useTransform(scrollYProgress, [0.48, 0.62], [0, 1]);
  const leafLabel = useTransform(scrollYProgress, [0.62, 0.76], [0, 1]);
  const fruitLabel = useTransform(scrollYProgress, [0.76, 0.9], [0, 1]);

  return (
    <section
      id="academic"
      ref={ref}
      className="relative z-10 scroll-mt-28 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Growth System"
          title="Academic journey tree—roots, trunk, branches, leaves, fruit."
          subtitle="A living metaphor: curiosity anchors, education stabilizes, skills branch, projects leaf out, and the future ripens."
        />

        <motion.div
          style={{ rotateZ: reduce ? 0 : sway }}
          className="relative mx-auto mt-6 max-w-4xl"
        >
          <div className="absolute -inset-10 -z-10 rounded-[40px] bg-gradient-to-b from-cyan-500/10 via-transparent to-emerald-500/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-transparent p-6 shadow-[0_0_80px_rgba(34,211,238,0.08)] backdrop-blur-2xl md:p-10">
            <TreeSvg growth={growth} glow={glow} />
            <TreeLabels
              root={rootLabel}
              trunk={trunkLabel}
              branch={branchLabel}
              leaf={leafLabel}
              fruit={fruitLabel}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TreeSvg({
  growth,
  glow,
}: {
  growth: MotionValue<number>;
  glow: MotionValue<number>;
}) {
  const s1 = useTransform(growth, [0.55, 1], [0.2, 1]);
  const s2 = useTransform(growth, [0.62, 1], [0.2, 1]);
  const s3 = useTransform(growth, [0.72, 1], [0.2, 1]);
  const s4 = useTransform(growth, [0.78, 1], [0.2, 1]);
  const s5 = useTransform(growth, [0.82, 1], [0.2, 1]);
  const sTrunk = useTransform(growth, [0.35, 1], [0.2, 1]);

  return (
    <svg
      viewBox="0 0 900 640"
      className="h-auto w-full"
      role="img"
      aria-label="Animated academic journey tree"
    >
      <defs>
        <linearGradient id="trunkGrad" x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#0b1220" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="branchGrad" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#34d399" />
        </linearGradient>
        <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.path
        d="M450 610 L450 360"
        stroke="url(#trunkGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        filter="url(#softGlow)"
        style={{ pathLength: growth }}
      />
      <motion.path
        d="M450 520 C330 470 220 430 140 300"
        stroke="url(#branchGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={0.95}
        style={{ pathLength: growth }}
      />
      <motion.path
        d="M450 470 C560 420 680 380 780 260"
        stroke="url(#branchGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={0.95}
        style={{ pathLength: growth }}
      />
      <motion.path
        d="M450 380 C520 300 520 220 450 150"
        stroke="url(#branchGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity={0.9}
        style={{ pathLength: growth }}
      />
      <motion.path
        d="M450 360 C360 300 300 220 210 170"
        stroke="url(#branchGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity={0.85}
        style={{ pathLength: growth }}
      />
      <motion.path
        d="M450 340 C560 280 650 220 720 150"
        stroke="url(#branchGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity={0.85}
        style={{ pathLength: growth }}
      />

      <motion.circle
        cx="450"
        cy="610"
        r="14"
        fill="#0f172a"
        stroke="rgba(148,163,184,0.35)"
        strokeWidth="2"
        style={{ opacity: glow }}
      />
      <motion.circle
        cx="140"
        cy="300"
        r="12"
        fill="#064e3b"
        stroke="rgba(52,211,153,0.55)"
        strokeWidth="2"
        style={{ scale: s1 }}
      />
      <motion.circle
        cx="780"
        cy="260"
        r="12"
        fill="#0e7490"
        stroke="rgba(34,211,238,0.55)"
        strokeWidth="2"
        style={{ scale: s2 }}
      />
      <motion.circle
        cx="450"
        cy="150"
        r="13"
        fill="#1e3a8a"
        stroke="rgba(129,140,248,0.55)"
        strokeWidth="2"
        style={{ scale: s3 }}
      />
      <motion.circle
        cx="210"
        cy="170"
        r="11"
        fill="#14532d"
        stroke="rgba(74,222,128,0.55)"
        strokeWidth="2"
        style={{ scale: s4 }}
      />
      <motion.circle
        cx="720"
        cy="150"
        r="11"
        fill="#713f12"
        stroke="rgba(250,204,21,0.55)"
        strokeWidth="2"
        style={{ scale: s5 }}
      />

      <motion.circle
        cx="450"
        cy="360"
        r="18"
        fill="rgba(34,211,238,0.12)"
        stroke="rgba(34,211,238,0.55)"
        strokeWidth="2"
        style={{ scale: sTrunk }}
      />
    </svg>
  );
}

function TreeLabels({
  root,
  trunk,
  branch,
  leaf,
  fruit,
}: {
  root: MotionValue<number>;
  trunk: MotionValue<number>;
  branch: MotionValue<number>;
  leaf: MotionValue<number>;
  fruit: MotionValue<number>;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 text-[11px] font-semibold uppercase tracking-[0.22em] md:text-xs">
      <motion.div
        style={{ opacity: root }}
        className="absolute bottom-[10%] left-[46%] max-w-[220px] -translate-x-1/2 rounded-full border border-white/10 bg-black/40 px-3 py-2 text-center text-slate-200 backdrop-blur-md"
      >
        Roots — curiosity & creativity
      </motion.div>
      <motion.div
        style={{ opacity: trunk }}
        className="absolute bottom-[38%] left-1/2 max-w-[240px] -translate-x-1/2 rounded-full border border-cyan-500/25 bg-black/45 px-3 py-2 text-center text-cyan-100 backdrop-blur-md shadow-[0_0_40px_rgba(34,211,238,0.12)]"
      >
        Trunk — education & CSE foundation
      </motion.div>
      <motion.div
        style={{ opacity: branch }}
        className="absolute left-[8%] top-[44%] max-w-[220px] rounded-full border border-emerald-500/25 bg-black/45 px-3 py-2 text-emerald-100 backdrop-blur-md"
      >
        Branches — technical skills
      </motion.div>
      <motion.div
        style={{ opacity: leaf }}
        className="absolute right-[6%] top-[34%] max-w-[220px] rounded-full border border-sky-500/25 bg-black/45 px-3 py-2 text-sky-100 backdrop-blur-md"
      >
        Leaves — projects shipped
      </motion.div>
      <motion.div
        style={{ opacity: fruit }}
        className="absolute left-1/2 top-[14%] max-w-[260px] -translate-x-1/2 rounded-full border border-amber-400/30 bg-black/50 px-4 py-2 text-center text-amber-100 backdrop-blur-md shadow-[0_0_55px_rgba(250,204,21,0.12)]"
      >
        Fruits — future goals
      </motion.div>
    </div>
  );
}
