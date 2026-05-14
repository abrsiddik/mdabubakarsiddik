"use client";

import type { ReactNode } from "react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-abyss text-slate-100">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative z-10">{children}</main>
    </div>
  );
}
