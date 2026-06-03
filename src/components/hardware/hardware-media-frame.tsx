import * as React from "react";

import { cn } from "../../lib/cn";

export type HardwareMediaFrameProps = React.HTMLAttributes<HTMLDivElement> & {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  variant?: "blueprint" | "terminal" | "paper";
};

const mediaVariantClass = {
  blueprint:
    "bg-[linear-gradient(rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(135deg,#f8fafc,#e0f2fe)] bg-[size:18px_18px,18px_18px,100%_100%]",
  terminal: "bg-black text-white",
  paper: "bg-[var(--hb-paper)] text-black",
};

export function HardwareMediaFrame({
  eyebrow,
  title,
  subtitle,
  meta,
  variant = "blueprint",
  className,
  ...props
}: HardwareMediaFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden border border-black p-4 shadow-[3px_3px_0_rgba(0,0,0,0.18)]",
        mediaVariantClass[variant],
        className,
      )}
      {...props}
    >
      <div className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-current opacity-50" />
      <div className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-current opacity-50" />
      <div className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-current opacity-50" />
      <div className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-current opacity-50" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          {eyebrow ? (
            <div className="mb-3 inline-flex border border-current bg-white px-2 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-black shadow-[1px_1px_0_rgba(0,0,0,0.18)]">
              {eyebrow}
            </div>
          ) : null}
          <div className="max-w-[12ch] text-4xl font-black uppercase leading-none tracking-tight md:text-5xl">
            {title}
          </div>
        </div>

        <div className="grid gap-2">
          {subtitle ? <div className="max-w-sm font-mono text-xs font-bold leading-5 opacity-78">{subtitle}</div> : null}
          {meta ? (
            <div className="w-fit border border-current bg-[var(--hb-yellow)] px-2 py-1 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-black">
              {meta}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
