"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, ExternalLink, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates, type Certificate } from "@/lib/site";
import { cn } from "@/lib/utils";

const accentGlow: Record<Certificate["accent"], string> = {
  cyan: "from-cyan-500/25 via-sky-500/10 to-transparent group-hover:border-cyan-400/30",
  violet: "from-fuchsia-500/20 via-violet-500/10 to-transparent group-hover:border-fuchsia-400/30",
  emerald:
    "from-emerald-500/25 via-teal-500/10 to-transparent group-hover:border-emerald-400/30",
  amber: "from-amber-500/25 via-orange-500/10 to-transparent group-hover:border-amber-400/30",
};

export function CertificatesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const openAt = useCallback((index: number) => setActiveIndex(index), []);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => {
      if (i === null || certificates.length === 0) return i;
      return (i - 1 + certificates.length) % certificates.length;
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((i) => {
      if (i === null || certificates.length === 0) return i;
      return (i + 1) % certificates.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, goNext, goPrev]);

  if (certificates.length === 0) return null;

  const active = activeIndex !== null ? certificates[activeIndex] : null;

  return (
    <section
      id="certificates"
      className="relative z-10 scroll-mt-28 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates—proof of craft, opened in light."
          subtitle="Tap any card to open a full lightbox view. Esc closes · arrows navigate."
        />

        <div
          className={cn(
            "grid gap-5",
            certificates.length === 1 && "mx-auto max-w-xl md:max-w-2xl",
            certificates.length === 2 && "sm:grid-cols-2",
            certificates.length >= 3 && "sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {certificates.map((cert, index) => (
            <motion.button
              key={cert.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => openAt(index)}
              className="group text-left"
              aria-label={`Open certificate: ${cert.title}`}
            >
              <GlassPanel
                className={cn(
                  "h-full overflow-hidden border transition duration-500",
                  accentGlow[cert.accent],
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-80",
                      accentGlow[cert.accent],
                    )}
                    aria-hidden
                  />
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/20 to-transparent" />
                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-cyan-100 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden />
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/90">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white md:text-xl">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">Issued {cert.issued}</p>
                </div>
              </GlassPanel>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <CertificateLightbox
            cert={active}
            index={activeIndex}
            total={certificates.length}
            onClose={close}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function CertificateLightbox({
  cert,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  cert: Certificate;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} — certificate lightbox`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
    >
      <button
        type="button"
        aria-label="Close lightbox"
        className="absolute inset-0 bg-abyss/85 backdrop-blur-xl"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[min(92vh,920px)] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#070b14]/95 shadow-[0_0_80px_rgba(34,211,238,0.12)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-5 py-4 md:px-6">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/90">
              {cert.issuer} · {cert.issued}
            </p>
            <h3 className="mt-1 truncate font-display text-lg font-semibold text-white md:text-xl">
              {cert.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200 transition hover:border-cyan-400/35 hover:text-white"
              >
                {cert.credentialUrl.endsWith(".pdf") ? (
                  <Download className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                )}
                Credential
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-400/35 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/40 p-3 md:p-6">
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:border-cyan-400/40 md:left-4"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:border-cyan-400/40 md:right-4"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="relative mx-auto aspect-[4/3] w-full max-h-[min(70vh,720px)] overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-[0_0_60px_rgba(0,0,0,0.45)]">
            <Image
              src={cert.image}
              alt={cert.title}
              fill
              className="object-contain bg-[#0a0f1a]"
              sizes="(max-width:1024px) 100vw, 960px"
              priority
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3 text-xs text-slate-500 md:px-6">
          <span>
            {index + 1} / {total}
          </span>
          <span className="hidden sm:inline">Esc to close · ← → to navigate</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
