import * as React from "react";

import { cn } from "../../lib/cn";

export type HardwareDetailItem = {
  label: React.ReactNode;
  value: React.ReactNode;
};

export type HardwareDetailListProps = React.HTMLAttributes<HTMLDListElement> & {
  items: HardwareDetailItem[];
};

export function HardwareDetailList({ items, className, ...props }: HardwareDetailListProps) {
  return (
    <dl
      className={cn(
        "divide-y divide-black/10 overflow-hidden border border-black bg-[#fffdf6] shadow-[2px_2px_0_rgba(0,0,0,0.08)]",
        className,
      )}
      {...props}
    >
      {items.map((item, index) => (
        <div key={index} className="grid gap-2 px-3 py-3 md:grid-cols-[180px_minmax(0,1fr)]">
          <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">{item.label}</dt>
          <dd className="min-w-0 text-sm font-semibold leading-5 text-black/78">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
