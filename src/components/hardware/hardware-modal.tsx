"use client";

import * as React from "react";
import { X } from "lucide-react";

import { cn } from "../../lib/cn";

export type HardwareModalProps = React.HTMLAttributes<HTMLDivElement> & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  visual?: React.ReactNode;
  footer?: React.ReactNode;
};

export function HardwareModal({
  open,
  onOpenChange,
  eyebrow,
  title,
  description,
  visual,
  footer,
  children,
  className,
  ...props
}: HardwareModalProps) {
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[420] flex items-center justify-center bg-black/55 px-3 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onOpenChange(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative flex max-h-[min(92vh,780px)] w-full max-w-3xl flex-col overflow-hidden rounded-[18px] border-2 border-black bg-[var(--hb-paper-muted)] text-black shadow-[8px_8px_0_#111]",
          className,
        )}
        {...props}
      >
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-black bg-white text-black transition hover:bg-[var(--hb-yellow)]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid min-h-0 overflow-y-auto md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="space-y-5 p-5 sm:p-7">
            <div className="max-w-xl pr-10">
              {eyebrow ? (
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-black/55">
                  {eyebrow}
                </p>
              ) : null}
              <h2 className="text-3xl font-black leading-none tracking-tight text-black">{title}</h2>
              {description ? <p className="mt-3 text-sm leading-6 text-black/70">{description}</p> : null}
            </div>

            {children}
          </div>

          {visual ? (
            <div className="border-t-2 border-black bg-white p-5 md:border-l-2 md:border-t-0">
              {visual}
            </div>
          ) : null}
        </div>

        {footer ? (
          <div className="flex flex-col gap-3 border-t-2 border-black bg-white p-4 sm:flex-row sm:justify-end">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
