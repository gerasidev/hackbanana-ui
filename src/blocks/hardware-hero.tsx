"use client";

import * as React from "react";

import { cn } from "../lib/cn";

export type HardwareHeroProps = React.HTMLAttributes<HTMLElement> & {
  badge?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  showPixelWave?: boolean;
};

const heroBackground = [
  "radial-gradient(ellipse 64% 48% at 50% 0%, rgba(246, 217, 74, 0.16), transparent)",
  "radial-gradient(ellipse 42% 32% at 88% 18%, rgba(16, 185, 129, 0.08), transparent)",
  "radial-gradient(ellipse 18% 18% at 50% 22%, rgba(0, 0, 0, 0.03), transparent)",
  "linear-gradient(180deg, #ffffff 0%, #fbfaf4 54%, #f7f4ef 100%)",
].join(", ");

function hashNoise(x: number, y: number) {
  const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

function HardwareHeroPixelWave() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let disposed = false;
    let visible = true;
    let lastWidth = 0;
    let lastHeight = 0;
    let lastDpr = 0;
    let lastDraw = 0;

    const render = (time: number) => {
      if (disposed) return;

      if (!visible) {
        raf = window.requestAnimationFrame(render);
        return;
      }

      if (time - lastDraw < 1000 / 24) {
        raf = window.requestAnimationFrame(render);
        return;
      }
      lastDraw = time;

      const width = canvas.clientWidth || 0;
      const height = canvas.clientHeight || 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!width || !height) {
        raf = window.requestAnimationFrame(render);
        return;
      }

      if (width !== lastWidth || height !== lastHeight || dpr !== lastDpr) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastWidth = width;
        lastHeight = height;
        lastDpr = dpr;
      } else {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, width, height);

      const cell = isMobile ? 16 : 10;
      const gap = isMobile ? 4 : 3;
      const step = cell + gap;
      const cols = Math.ceil(width / step) + 2;
      const rows = Math.ceil(height / step) + 2;
      const t = reducedMotion ? 0 : time * 0.00035;
      const amp = isMobile ? height * 0.055 : height * 0.1;
      const band = isMobile ? height * 0.09 : height * 0.15;
      const sweep = isMobile ? height * 0.1 : height * 0.16;
      const baseYPhase = isMobile ? 0.95 : 1.15;

      for (let row = 0; row < rows; row += 1) {
        const y = row * step;
        for (let col = 0; col < cols; col += 1) {
          const x = col * step;
          const nx = x / Math.max(width, 1);
          const ny = y / Math.max(height, 1);
          const centerLine =
            height * 0.45 +
            Math.sin(nx * Math.PI * 5.5 + t * 1.7) * amp +
            Math.cos(nx * Math.PI * 2.2 - t * 1.3) * (amp * 0.28) +
            Math.sin((nx + ny * 0.5) * Math.PI * 7 + t * 0.9) * (isMobile ? 5 : 8);
          const distance = Math.abs(y - centerLine);
          const wave = Math.max(0, 1 - distance / band);
          const wake = Math.max(
            0,
            1 - Math.abs(y - (height * 0.5 + Math.sin(t * baseYPhase) * sweep)) / (band * 1.3),
          );
          const noise = hashNoise(col, row);
          const texture = noise > 0.78 ? 1 : noise > 0.58 ? 0.72 : 0.48;
          const alpha = Math.pow(Math.max(wave, wake * 0.42), 1.4) * texture;

          if (alpha < 0.03) continue;

          const accent = noise > 0.84;
          ctx.fillStyle = accent
            ? `rgba(16, 185, 129, ${alpha * (isMobile ? 0.16 : 0.22)})`
            : `rgba(17, 24, 39, ${alpha * (isMobile ? 0.18 : 0.26)})`;
          ctx.fillRect(x, y, cell, cell);
        }
      }

      raf = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !raf) {
          raf = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(canvas);
    raf = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      observer.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80 [image-rendering:pixelated]"
    />
  );
}

export function HardwareHero({
  badge,
  title,
  subtitle,
  actions,
  meta,
  showPixelWave = true,
  className,
  children,
  ...props
}: HardwareHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[8px] border border-black bg-white px-5 py-8 text-black shadow-[var(--hb-shadow-card)] md:px-8 md:py-10",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0" style={{ background: heroBackground }} aria-hidden="true" />
      {showPixelWave ? <HardwareHeroPixelWave /> : null}

      <div className="pointer-events-none absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-4 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-black/35 md:text-xs">
        <span>get physical</span>
        <span>the real thing</span>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl pt-7 text-center">
        {badge ? <div className="mb-5 flex justify-center">{badge}</div> : null}
        <h1 className="text-4xl font-black leading-none tracking-tight text-black md:text-6xl">{title}</h1>
        {subtitle ? <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-black/68 md:text-base">{subtitle}</p> : null}
        {actions ? <div className="mt-6 flex justify-center">{actions}</div> : null}
        {meta ? <div className="mt-6 text-[10px] font-mono font-black uppercase tracking-[0.24em] text-black/40">{meta}</div> : null}
        {children}
      </div>
    </section>
  );
}
