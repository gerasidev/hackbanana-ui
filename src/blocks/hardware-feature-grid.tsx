import * as React from "react";
import type { LucideIcon } from "lucide-react";

import {
  HardwareCard,
  HardwareCardDescription,
  HardwareCardEyebrow,
  HardwareCardHeader,
  HardwareCardTitle,
} from "../components/hardware/hardware-card";
import { HardwareSectionLabel } from "../components/hardware/hardware-panel";
import { cn } from "../lib/cn";

export type HardwareFeature = {
  eyebrow?: string;
  title: string;
  body: string;
  icon?: LucideIcon;
};

export type HardwareFeatureGridProps = React.HTMLAttributes<HTMLElement> & {
  label?: React.ReactNode;
  title: string;
  body?: string;
  features: HardwareFeature[];
};

export function HardwareFeatureGrid({
  label,
  title,
  body,
  features,
  className,
  ...props
}: HardwareFeatureGridProps) {
  return (
    <section className={cn("bg-[var(--hb-paper-muted)] px-4 py-8 text-[var(--hb-ink)] md:py-10", className)} {...props}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 max-w-3xl md:mb-7">
          {label ? <HardwareSectionLabel>{label}</HardwareSectionLabel> : null}
          <h2 className="text-3xl font-black leading-[0.95] tracking-tight text-black md:text-5xl">{title}</h2>
          {body ? <p className="mt-4 max-w-2xl text-sm leading-6 text-black/68 md:text-base">{body}</p> : null}
        </div>

        <div
          className={cn(
            "grid gap-4",
            features.length === 1 ? "md:grid-cols-1" : features.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
          )}
        >
          {features.map(({ eyebrow, title: featureTitle, body: featureBody, icon: Icon }) => (
            <HardwareCard key={featureTitle}>
              <HardwareCardHeader>
                <div>
                  {eyebrow ? <HardwareCardEyebrow>{eyebrow}</HardwareCardEyebrow> : null}
                  <HardwareCardTitle className="mt-2">{featureTitle}</HardwareCardTitle>
                </div>
                {Icon ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-black bg-[var(--hb-yellow)] shadow-[var(--hb-shadow-hard)]">
                    <Icon className="h-5 w-5 text-black" />
                  </div>
                ) : null}
              </HardwareCardHeader>
              <HardwareCardDescription>{featureBody}</HardwareCardDescription>
            </HardwareCard>
          ))}
        </div>
      </div>
    </section>
  );
}
