import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  glow?: boolean;
};

export function GlassPanel({
  className,
  glow,
  children,
  ...rest
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass-panel relative overflow-hidden rounded-3xl",
        glow && "glow-ring",
        className,
      )}
      {...rest}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {children}
    </div>
  );
}
