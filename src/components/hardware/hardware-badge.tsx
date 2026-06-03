import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/cn";

export const hardwareBadgeVariants = cva(
  "inline-flex max-w-full items-center gap-1.5 border border-[var(--hb-line)] font-black uppercase text-[var(--hb-ink)]",
  {
    variants: {
      variant: {
        yellow: "bg-[var(--hb-yellow)] shadow-[2px_2px_0_#111]",
        white: "bg-white shadow-[1px_1px_0_rgba(0,0,0,0.14)]",
        dark: "bg-black text-white shadow-[2px_2px_0_rgba(0,0,0,0.35)]",
        muted: "bg-[var(--hb-paper-muted)] text-black/72",
        outline: "bg-transparent shadow-none",
      },
      size: {
        sm: "px-2 py-0.5 text-[10px] tracking-[0.12em]",
        md: "px-2.5 py-1 text-[10px] tracking-[0.16em]",
        lg: "px-3 py-1.5 text-xs tracking-[0.14em]",
      },
      shape: {
        square: "rounded-none",
        rounded: "rounded-md",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "white",
      size: "md",
      shape: "rounded",
    },
  },
);

export type HardwareBadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof hardwareBadgeVariants>;

export function HardwareBadge({ className, variant, size, shape, ...props }: HardwareBadgeProps) {
  return <span className={cn(hardwareBadgeVariants({ variant, size, shape, className }))} {...props} />;
}
