# Hackbanana UI

Hackbanana UI is a neo-brutalist theme and component registry based on shadcn/ui, with hardware-inspired components and blocks.

This repo is being shaped as a shadcn theme and block registry, not as a generic independent UI library.

## What this is

It has a Vite preview site plus shadcn registry output. After deployment, people can install components into their own shadcn apps with `shadcn add <url>`.

The theme keeps three layers separate:

- `src/styles/theme.css`: shadcn-compatible design tokens and Hackbanana brand tokens.
- `src/components/ui`: base primitives that stay close to shadcn.
- `src/components/hardware`: themed primitives and product components such as hardware buttons, cards, badges, panels, filters, stats, detail lists, data tables, media frames, and robo map cards.
- `src/blocks`: ready-made compositions similar to shadcn blocks.

## Registry Usage

In a shadcn project, install from the deployed Vercel URLs:

```bash
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hackbanana-theme.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-button.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-kit.json
```

Local development works the same way while `npm run dev` is running:

```bash
pnpm dlx shadcn@latest add http://localhost:5173/r/hardware-button.json
```

Then import installed components from the consuming app:

```tsx
import { HardwareButton } from "@/components/hardware/hardware-button"

export function Example() {
  return <HardwareButton>Fund Hardware</HardwareButton>
}
```

## Preview Usage

The preview site imports from local source:

```tsx
import "@hackbanana/theme/styles.css";
import { HardwareButton, HardwareFeatureGrid, RoboMapCard } from "@hackbanana/theme";
```

Credit language:

> Built on shadcn/ui primitives with the custom Hackbanana neo-brutalist theme.

## Build

```bash
npm run build
```

This runs `shadcn build` first and writes registry files to `public/r`, then Vite copies them to `dist/r` for Vercel.
