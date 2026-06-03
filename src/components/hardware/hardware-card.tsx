import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/cn";

export const hardwareCardVariants = cva(
  "rounded-[8px] border border-[var(--hb-line)] bg-white text-[var(--hb-ink)]",
  {
    variants: {
      variant: {
        default: "shadow-[var(--hb-shadow-card)]",
        flat: "shadow-none",
        paper: "bg-[var(--hb-paper)] shadow-[var(--hb-shadow-card)]",
        muted: "bg-[var(--hb-paper-muted)] shadow-[3px_3px_0_rgba(0,0,0,0.14)]",
        panel: "border-2 bg-[var(--hb-paper-muted)] shadow-[6px_6px_0_#111]",
        detail: "bg-white shadow-[2px_2px_0_rgba(0,0,0,0.14)]",
      },
      padding: {
        none: "p-0",
        sm: "p-3",
        md: "p-5",
        lg: "p-6",
      },
      shape: {
        rounded: "rounded-[8px]",
        sharp: "rounded-none",
        square: "rounded-[2px]",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
      shape: "rounded",
    },
  },
);

export type HardwareCardProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof hardwareCardVariants>;

export function HardwareCard({ className, variant, padding, shape, ...props }: HardwareCardProps) {
  return <div className={cn(hardwareCardVariants({ variant, padding, shape, className }))} {...props} />;
}

export function HardwareCardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex items-start justify-between gap-4", className)} {...props} />;
}

export function HardwareCardEyebrow({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-[10px] font-black uppercase tracking-[0.18em] text-black/50", className)}
      {...props}
    />
  );
}

export function HardwareCardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-2xl font-black leading-none tracking-tight text-black", className)} {...props} />;
}

export function HardwareCardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm leading-6 text-black/68", className)} {...props} />;
}
