import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/cn";

export const hardwareButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 border border-[var(--hb-line)] px-4 font-black uppercase tracking-[0.12em] text-[var(--hb-ink)] outline-none transition focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-[var(--hb-yellow)] shadow-[var(--hb-shadow-hard)] hover:bg-[var(--hb-yellow-hover)]",
        secondary: "bg-white shadow-[3px_3px_0_rgba(0,0,0,0.18)] hover:bg-[var(--hb-paper-muted)]",
        quiet: "border-transparent bg-transparent px-2 shadow-none underline decoration-2 underline-offset-4 hover:text-black/60",
        dark: "bg-black text-white shadow-[var(--hb-shadow-hard)] hover:bg-zinc-800",
        profile: "bg-white text-black shadow-[2px_2px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:bg-zinc-100",
        commerce: "bg-black text-white shadow-[2px_2px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:bg-zinc-800",
      },
      size: {
        sm: "h-9 text-[11px]",
        md: "h-11 text-xs",
        lg: "h-12 px-5 text-sm",
        profile: "px-4 py-2.5 text-sm font-bold",
      },
      shape: {
        rounded: "rounded-[8px]",
        sharp: "rounded-none",
        square: "rounded-[2px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      shape: "rounded",
    },
  },
);

type HardwareButtonBaseProps = VariantProps<typeof hardwareButtonVariants> & {
  as?: "button" | "a";
};

export type HardwareButtonProps = HardwareButtonBaseProps &
  (
    | React.ButtonHTMLAttributes<HTMLButtonElement>
    | React.AnchorHTMLAttributes<HTMLAnchorElement>
  );

export function HardwareButton({
  as = "button",
  className,
  variant,
  size,
  shape,
  ...props
}: HardwareButtonProps) {
  const classes = cn(hardwareButtonVariants({ variant, size, shape, className }));

  if (as === "a") {
    return <a className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }

  return <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
