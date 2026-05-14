"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Github, Linkedin, Mail, Send, Youtube } from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";
import { submitContactForm } from "@/lib/web3forms";
import { cn } from "@/lib/utils";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const canSend = useMemo(
    () =>
      name.trim().length > 1 &&
      email.includes("@") &&
      message.trim().length > 3 &&
      honeypot === "",
    [email, honeypot, message, name],
  );

  function resetFeedback() {
    if (state === "error") {
      setState("idle");
      setErrorMessage("");
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSend || state === "sending") return;

    setState("sending");
    setErrorMessage("");

    const result = await submitContactForm({
      name,
      email,
      message,
      botcheck: honeypot,
    });

    if (!result.ok) {
      setState("error");
      setErrorMessage(result.message);
      return;
    }

    setState("sent");
    setName("");
    setEmail("");
    setMessage("");
    setHoneypot("");
    window.setTimeout(() => {
      setState("idle");
    }, 5000);
  }

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-28 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s compose the next scene—together."
          subtitle="Tell me about the product, the story, or the impossible deadline. I answer with clarity and craft."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <GlassPanel glow className="relative h-full overflow-hidden p-8">
              <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="relative">
                <p className="text-sm leading-relaxed text-slate-400">
                  Prefer email? Reach out directly. For collaborations, attach
                  context—it helps me respond like a human, not a bot.
                </p>

                <a
                  href={site.links.email}
                  className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/30 hover:text-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-200">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 break-all">
                    {site.links.email.replace(/^mailto:/i, "")}
                  </span>
                </a>

                <div className="mt-8 flex flex-wrap gap-3">
                  <SocialPill href={site.links.github} label="GitHub">
                    <Github className="h-4 w-4" />
                  </SocialPill>
                  <SocialPill href={site.links.youtube} label="YouTube">
                    <Youtube className="h-4 w-4" />
                  </SocialPill>
                  <SocialPill href={site.links.linkedin} label="LinkedIn">
                    <Linkedin className="h-4 w-4" />
                  </SocialPill>
                </div>
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <GlassPanel className="p-7 md:p-8">
              <form onSubmit={onSubmit} className="relative space-y-5">
                <div className="sr-only" aria-hidden>
                  <label htmlFor="contact-website">Do not fill this out</label>
                  <input
                    id="contact-website"
                    name="botcheck"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-300">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                      Name
                    </span>
                    <input
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        resetFeedback();
                      }}
                      className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/40"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      minLength={2}
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                      Email
                    </span>
                    <input
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        resetFeedback();
                      }}
                      className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/40"
                      autoComplete="email"
                      inputMode="email"
                      type="email"
                      placeholder="you@domain.com"
                      required
                    />
                  </label>
                </div>

                <label className="block space-y-2 text-sm text-slate-300">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                    Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      resetFeedback();
                    }}
                    rows={6}
                    className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/40"
                    placeholder="What are we building—and why does it matter?"
                    required
                    minLength={4}
                  />
                </label>

                <AnimatePresence>
                  {state === "error" && errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-3 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-100/95"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <motion.button
                    type="submit"
                    disabled={!canSend || state === "sending"}
                    whileHover={canSend && state !== "sending" ? { y: -1 } : undefined}
                    whileTap={canSend && state !== "sending" ? { scale: 0.99 } : undefined}
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400 px-7 py-3 text-sm font-semibold text-slate-950 transition",
                      (!canSend || state === "sending") &&
                        "cursor-not-allowed opacity-50",
                    )}
                  >
                    <Send className="h-4 w-4" aria-hidden />
                    {state === "sending" ? "Sending…" : "Send message"}
                  </motion.button>

                  <AnimatePresence mode="popLayout">
                    {state === "sent" && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="text-sm text-emerald-200/90"
                      >
                        Message sent—thank you. I’ll get back to you soon.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialPill({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200 transition hover:border-cyan-400/35 hover:text-white"
    >
      <span className="text-cyan-200">{children}</span>
      {label}
    </a>
  );
}
