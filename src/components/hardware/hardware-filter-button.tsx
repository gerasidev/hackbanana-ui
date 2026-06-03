import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "../../lib/cn";

export type HardwareFilterButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  count?: number;
  icon?: LucideIcon;
};

export function HardwareFilterButton({
  active = false,
  count,
  icon: Icon,
  className,
  children,
  ...props
}: HardwareFilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-10 min-w-0 items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-black transition-colors hover:border-black md:px-3",
        active
          ? "border-black bg-[var(--hb-yellow)] text-black shadow-[var(--hb-shadow-hard)]"
          : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-white",
        className,
      )}
      {...props}
    >
      {Icon ? (
        <span
          className={cn(
            "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border",
            active ? "border-black/20 bg-black text-white" : "border-zinc-200 bg-white",
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {typeof count === "number" ? (
        <span
          className={cn(
            "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-black tabular-nums leading-none",
            active ? "border-black/20 bg-black text-white" : "border-zinc-200 bg-white text-zinc-500",
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
