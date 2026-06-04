# Hackbanana UI

Hackbanana UI is a shadcn-style component registry for hardware, robotics, and launchpad interfaces.

It contains a Vite preview site and installable registry files. The preview shows the components. The registry lets another app install those components with `shadcn add`.

## What's Included

- `src/components/hardware`: buttons, cards, badges, filters, stats, data tables, detail lists, media frames, modals, and RoboMap cards.
- `src/blocks`: larger compositions such as the hardware hero, feature grid, CTA row, and RoboMap filter bar.
- `src/styles/theme.css`: Hackbanana visual styling for the preview and consuming apps.
- `public/r`: generated registry JSON files served by the deployed site.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run typecheck
npm run build
```

`npm run build` runs `shadcn build` first, writes registry files to `public/r`, then builds the Vite site into `dist`.

## Install Components From The Registry

After the site is deployed, install components into another shadcn project:

```bash
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hackbanana-theme.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-button.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-hero.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-modal.json
pnpm dlx shadcn@latest add https://hackbanana-ui.vercel.app/r/hardware-kit.json
```

For local testing while `npm run dev` is running:

```bash
pnpm dlx shadcn@latest add http://localhost:5173/r/hardware-kit.json
```

Example import in the consuming app:

```tsx
import { HardwareButton } from "@/components/hardware/hardware-button";

export function Example() {
  return <HardwareButton>Fund Hardware</HardwareButton>;
}
```

## Deploy To Vercel

1. Push this repo to GitHub.

```bash
git remote add origin git@github.com:YOUR_USER/hackbanana-ui.git
git push -u origin main
```

If `origin` already exists, use:

```bash
git remote -v
git push
```

2. In Vercel, click **New Project**.
3. Import the GitHub repo.
4. Use these project settings:

```text
Framework Preset: Vite
Root Directory: ./
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

5. Deploy.

After the first deploy, Vercel will give you a URL like:

```text
https://hackbanana-ui.vercel.app
```

Your registry files should then be available at:

```text
https://hackbanana-ui.vercel.app/r/registry.json
https://hackbanana-ui.vercel.app/r/hardware-kit.json
```

## Deployment Notes

- Every push to the connected GitHub branch creates a new Vercel deployment.
- Pull requests create preview deployments.
- If the repo is inside a monorepo, set Vercel's root directory to this package folder instead of `./`.
- No environment variables are required for the current preview site.

