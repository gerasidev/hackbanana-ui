import * as React from "react";
import { Code2, Lock, User } from "lucide-react";

import { cn } from "../../lib/cn";
import { HardwareMediaFrame } from "./hardware-media-frame";

export type RoboMapCardData = {
  id?: string;
  slug: string;
  name: string;
  creator: string;
  category: string;
  summary?: string;
  description?: string;
  imageUrl?: string;
  stage?: string | null;
  badges?: string[];
  highlights?: string[];
  isOpenSource: boolean;
  priceTag?: string | null;
};

export type RoboMapLinkComponent = React.ComponentType<{
  href: string;
  className?: string;
  children: React.ReactNode;
}>;

export type RoboMapCardProps = {
  robot: RoboMapCardData;
  href?: string;
  LinkComponent?: RoboMapLinkComponent;
  assetVersion?: string;
  media?: React.ReactNode;
  className?: string;
};

const hiddenStageTags = new Set(["creator outreach", "editorial spotlight"]);
const bodyBadgeStoplist = new Set(["commercial", "open-source", "open source"]);

const cardFraming: Record<string, { scale: number; position: string }> = {
  "openarm.webp": { scale: 1.02, position: "center 44%" },
  "asimov.webp": { scale: 1.06, position: "center 46%" },
  "booster-k1.webp": { scale: 1.16, position: "center 26%" },
  "engineai-t800.webp": { scale: 1.16, position: "center 24%" },
  "figure-03.webp": { scale: 1.02, position: "center 42%" },
  "neo-x1.webp": { scale: 1.16, position: "center 24%" },
  "rotaku.webp": { scale: 1.02, position: "center 50%" },
  "sesame.webp": { scale: 1.04, position: "center 48%" },
  "lerobot.webp": { scale: 1.08, position: "center 44%" },
  "unitree-g1.webp": { scale: 1.14, position: "center 24%" },
  "unitree-h2.webp": { scale: 1.14, position: "center 24%" },
  "unitree-r1.webp": { scale: 1.14, position: "center 24%" },
  "vibe-k1.webp": { scale: 1.08, position: "center 42%" },
  "xiaomi-cyber-one.webp": { scale: 1.16, position: "center 24%" },
};

function DefaultLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function RoboMapCard({
  robot,
  href = `/robo-map/${robot.slug}`,
  LinkComponent = DefaultLink,
  assetVersion = "raw-v1",
  media,
  className,
}: RoboMapCardProps) {
  const imageSrc = robot.imageUrl
    ? robot.imageUrl.includes("?")
      ? robot.imageUrl
      : `${robot.imageUrl}?v=${assetVersion}`
    : null;
  const imageName = robot.imageUrl?.split("/").pop()?.split("?")[0]?.toLowerCase() || "";
  const framing = cardFraming[imageName] || { scale: 1.1, position: "center 34%" };
  const previewBadges = (robot.badges ?? [])
    .filter((badge) => !bodyBadgeStoplist.has(badge.trim().toLowerCase()))
    .slice(0, 2);
  const previewHighlights = (robot.highlights ?? []).slice(0, 2);
  const stageTag = hiddenStageTags.has(robot.stage?.trim().toLowerCase() || "") ? null : robot.stage;
  const description = robot.description || robot.summary || "";

  return (
    <LinkComponent
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border-2 border-black bg-[var(--hb-paper)] shadow-[4px_4px_0_rgba(0,0,0,0.14)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none [contain-intrinsic-size:430px] [content-visibility:auto]",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        {media ?? (imageSrc ? (
          <img
            src={imageSrc}
            alt={robot.name}
            loading="lazy"
            decoding="async"
            className="relative z-10 h-full w-full object-contain"
            style={{
              objectPosition: framing.position,
              transform: `scale(${framing.scale})`,
              transformOrigin: "center center",
            }}
          />
        ) : (
          <HardwareMediaFrame
            eyebrow={robot.category}
            title={robot.name}
            subtitle={robot.summary ?? robot.description}
            meta={robot.isOpenSource ? "open source" : "commercial"}
            className="h-full border-0 shadow-none"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        <span className="absolute left-3 top-3 z-20 rounded-md border border-black bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
          {robot.category}
        </span>

        <div className="absolute right-3 top-3 z-20">
          {robot.isOpenSource ? (
            <span className="flex items-center gap-1 rounded-md border border-black bg-white px-2.5 py-1 text-[10px] font-bold text-black">
              <Code2 className="h-3 w-3" />
              Open Source
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded-md bg-gray-900 px-2.5 py-1 text-[10px] font-bold text-white">
              <Lock className="h-3 w-3" />
              Commercial
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-4 z-20">
          {stageTag || robot.priceTag ? (
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              {stageTag ? (
                <span className="rounded-md border border-black bg-white px-2 py-0.5 text-[10px] font-medium text-black">
                  {stageTag}
                </span>
              ) : null}
              {robot.priceTag ? (
                <span className="rounded-md border border-black bg-white px-2 py-0.5 font-mono text-[10px] font-black text-black shadow-[1px_1px_0_rgba(0,0,0,0.14)]">
                  {robot.priceTag}
                </span>
              ) : null}
            </div>
          ) : null}
          <h2 className="text-xl font-black leading-tight text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
            {robot.name}
          </h2>
          <div className="mt-1 flex items-center gap-2 text-xs font-medium text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            <User className="h-3 w-3" />
            <span>{robot.creator}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col bg-[var(--hb-paper)] p-3.5">
        {previewBadges.length > 0 ? (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {previewBadges.map((badge) => (
              <span
                key={badge}
                className="max-w-full truncate border border-black bg-white px-2 py-1 font-mono text-[9px] font-black uppercase tracking-[0.08em] text-black shadow-[1px_1px_0_rgba(0,0,0,0.12)]"
              >
                {badge}
              </span>
            ))}
          </div>
        ) : null}

        {description ? (
          <p className="mb-3 line-clamp-2 border-l-2 border-black/70 pl-3 font-mono text-[12px] font-medium leading-5 text-zinc-700">
            {description}
          </p>
        ) : null}

        {previewHighlights.length > 0 ? (
          <ul className="mb-1 space-y-1.5 font-mono text-[11px] font-medium text-zinc-800">
            {previewHighlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-[5px] h-2.5 w-2.5 shrink-0 border border-white bg-black shadow-[1px_1px_0_rgba(0,0,0,0.28)]" />
                <span className="line-clamp-2 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </LinkComponent>
  );
}
