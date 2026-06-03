import * as React from "react";
import { ListFilter, type LucideIcon } from "lucide-react";

import { HardwareFilterButton } from "../components/hardware/hardware-filter-button";
import { cn } from "../lib/cn";

export type RoboMapFilterOption<TValue extends string = string> = {
  value: TValue;
  label: string;
  count?: number;
  icon?: LucideIcon;
};

export type RoboMapFilterBarProps<TValue extends string = string> = React.HTMLAttributes<HTMLDivElement> & {
  value: TValue;
  options: RoboMapFilterOption<TValue>[];
  onValueChange: (value: TValue) => void;
  label?: string;
};

export function RoboMapFilterBar<TValue extends string = string>({
  value,
  options,
  onValueChange,
  label = "Filter",
  className,
  ...props
}: RoboMapFilterBarProps<TValue>) {
  return (
    <div
      className={cn("w-full rounded-xl border border-black bg-white p-2 shadow-[4px_4px_0_rgba(0,0,0,0.12)]", className)}
      {...props}
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 px-2 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-zinc-500">
          <ListFilter className="h-3.5 w-3.5 text-black" />
          {label}
        </div>
        <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:justify-end">
          {options.map((option) => (
            <HardwareFilterButton
              key={option.value}
              active={value === option.value}
              count={option.count}
              icon={option.icon}
              onClick={() => onValueChange(option.value)}
            >
              {option.label}
            </HardwareFilterButton>
          ))}
        </div>
      </div>
    </div>
  );
}
