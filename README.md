# ABYSS Mark II — Cinematic Scroll Site

A one-page, award-grade scroll cinematic for the fictional ABYSS Mark II titanium dive watch.

- **Framework:** TanStack Start + React + TypeScript + Tailwind CSS v4
- **Runtime target:** Vercel (Nitro `vercel` preset)
- **Asset pipeline:** Canvas image-sequence scrub (150 frames per clip) with looping MP4 fallback for mobile / reduced motion.

## What's in the box

```text
src/routes/index.tsx   # Full cinematic page (canvas scrubber, HUD, specs, CTA)
public/frames/         # 450 JPEG frames (drop, descent, lume) — 150 each
public/videos/         # MP4 fallbacks (drop.mp4, descent.mp4, lume.mp4)
vite.config.ts         # Vercel Nitro preset
vercel.json            # Vercel build settings
```

## Local development

Requires **Bun** (or any Node package manager — `npm`/`pnpm` work too).

```sh
bun install
bun run dev
```

Open `http://localhost:8080`.

## Deploy to Vercel

### Option A — Vercel CLI

```sh
npm i -g vercel
vercel --prod
```

The included `vercel.json` sets the build command and output directory automatically.

### Option B — Git import in Vercel Dashboard

1. Push this folder to a Git repository.
2. In Vercel, click **Add New Project** → import the repo.
3. Use these project settings:

| Setting | Value |
|---|---|
| **Framework Preset** | `Other` |
| **Build Command** | `bun run build` |
| **Output Directory** | `.vercel/output` |
| **Install Command** | `bun install` |

4. Click **Deploy**.

The build produces a Vercel-native output bundle under `.vercel/output` via Nitro's `vercel` preset.

## Performance notes

- The canvas scrubber repaints only when the active frame changes.
- Frames are served as static assets from `public/frames/`.
- MP4s are only loaded for mobile / `prefers-reduced-motion` users.

## Credits

Designed by [Lighthouse Web Design 2025](https://www.lighthousewebdesign.xyz)
