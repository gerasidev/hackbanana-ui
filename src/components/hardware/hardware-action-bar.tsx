import * as React from "react";

import { cn } from "../../lib/cn";

export type HardwareActionBarProps = React.HTMLAttributes<HTMLDivElement>;

export function HardwareActionBar({ className, ...props }: HardwareActionBarProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 border border-black bg-white p-2 shadow-[3px_3px_0_rgba(0,0,0,0.14)] sm:flex-row sm:flex-wrap sm:items-center",
        className,
      )}
      {...props}
    />
  );
}
