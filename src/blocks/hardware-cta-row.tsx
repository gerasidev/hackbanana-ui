import * as React from "react";
import { ArrowRight } from "lucide-react";

import { HardwareButton } from "../components/hardware/hardware-button";
import { cn } from "../lib/cn";

export type HardwareCtaRowAction = {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "quiet" | "dark";
  icon?: React.ReactNode;
};

export type HardwareCtaRowProps = React.HTMLAttributes<HTMLDivElement> & {
  actions: HardwareCtaRowAction[];
};

export function HardwareCtaRow({ actions, className, ...props }: HardwareCtaRowProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-center", className)} {...props}>
      {actions.map((action, index) => {
        const icon = action.icon ?? (index === 0 ? <ArrowRight className="h-4 w-4" /> : null);
        const content = (
          <>
            {action.label}
            {icon}
          </>
        );

        if (action.href) {
          return (
            <HardwareButton
              key={`${action.label}-${index}`}
              as="a"
              href={action.href}
              variant={action.variant ?? (index === 0 ? "primary" : "secondary")}
            >
              {content}
            </HardwareButton>
          );
        }

        return (
          <HardwareButton
            key={`${action.label}-${index}`}
            type="button"
            onClick={action.onClick}
            variant={action.variant ?? (index === 0 ? "primary" : "secondary")}
          >
            {content}
          </HardwareButton>
        );
      })}
    </div>
  );
}
