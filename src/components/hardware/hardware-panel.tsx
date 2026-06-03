import * as React from "react";

import { cn } from "../../lib/cn";

export type HardwarePanelProps = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "article";
};

export function HardwarePanel({ as: Comp = "section", className, ...props }: HardwarePanelProps) {
  return (
    <Comp
      className={cn(
        "border-y border-black/10 bg-[var(--hb-paper-muted)] px-4 py-8 text-[var(--hb-ink)] md:py-10",
        className,
      )}
      {...props}
    />
  );
}

export function HardwarePanelInner({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-6xl", className)} {...props} />;
}

export function HardwareSectionLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mb-3 inline-flex items-center gap-2 border border-black bg-[var(--hb-yellow)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-black shadow-[var(--hb-shadow-hard)]",
        className,
      )}
      {...props}
    />
  );
}
