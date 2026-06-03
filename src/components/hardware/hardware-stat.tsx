import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "../../lib/cn";

export type HardwareStatCardProps = React.HTMLAttributes<HTMLDivElement> & {
  label: React.ReactNode;
  value: React.ReactNode;
  helper?: React.ReactNode;
  icon?: LucideIcon;
};

export function HardwareStatCard({ label, value, helper, icon: Icon, className, ...props }: HardwareStatCardProps) {
  return (
    <div
      className={cn(
        "border border-black bg-white p-4 text-black shadow-[3px_3px_0_rgba(0,0,0,0.16)]",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-black/50">{label}</div>
          <div className="mt-2 truncate text-3xl font-black leading-none tracking-tight">{value}</div>
        </div>
        {Icon ? (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-black bg-[var(--hb-yellow)] shadow-[2px_2px_0_#111]">
            <Icon className="h-4 w-4" />
          </div>
        ) : null}
      </div>
      {helper ? <div className="mt-3 border-t border-black/15 pt-2 text-xs font-bold leading-5 text-black/58">{helper}</div> : null}
    </div>
  );
}

export type HardwareStatGridProps = React.HTMLAttributes<HTMLDivElement>;

export function HardwareStatGrid({ className, ...props }: HardwareStatGridProps) {
  return <div className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-4", className)} {...props} />;
}
