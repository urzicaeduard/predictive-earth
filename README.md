# Predictive Earth — Concept Landing Page

A 3D scroll-driven B2B landing page concept. Palantir-dark intelligence aesthetic. Predictive-first positioning ("we don't show you the past, we show you tomorrow"). Built as a single static HTML page — no framework, no build step.

## Structure

```
ai-satelite/
├── research/                       Research deliverables
│   ├── 01-positioning.md           Positioning brief
│   ├── 02-competitor-analysis.md   Top-5 competitor scrape + patterns
│   ├── 03-build-brief.md           Locked build decisions (REV 2)
│   ├── 3d-asset-prompts.html       Image + video prompts for the hero asset
│   └── raw/                        Raw Firecrawl JSON
└── site/                           The landing page
    ├── index.html
    ├── css/styles.css
    ├── js/main.js
    └── assets/                     Drop hero-earth.mp4 here when generated
```

## Run locally

Any static server works. From this directory:

```powershell
# Python 3
cd site
python -m http.server 5173

# OR Node
cd site
npx --yes serve -p 5173

# OR just open the file
start site/index.html
```

Then visit `http://localhost:5173`.

## Deploy

Vercel-ready. From the repo root:

```powershell
vercel deploy
```

The site is `site/`. Set output directory to `site` in your Vercel project settings, or add a `vercel.ts`:

```ts
import type { VercelConfig } from '@vercel/config/v1';
export const config: VercelConfig = {
  outputDirectory: 'site',
};
```

## Drop in the 3D hero asset

The hero currently uses a CSS-animated placeholder Earth. To upgrade:

1. Open `research/3d-asset-prompts.html` and copy the 3 prompts.
2. Generate Prompt A in Higgsfield/Midjourney/GPT Image (16:9).
3. Generate Prompt B referencing A's output for visual consistency.
4. Feed A and B as start/end frames into Runway/Kling/Pika with Prompt C.
5. Save the 5-second MP4 as `site/assets/hero-earth.mp4`.
6. In `site/index.html`, replace the contents of `<div class="hero__earth" aria-hidden="true">` with:

```html
<video class="hero__video" autoplay muted loop playsinline poster="assets/hero-poster.jpg">
  <source src="assets/hero-earth.mp4" type="video/mp4" />
</video>
```

Add the matching CSS:

```css
.hero__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
```

## Concept origin

Built collaboratively from the `/website-intelligence` skill output (research + brief),
the `/3d-website-asset-generator` skill (asset prompts), and a major creative pivot mid-project:
*4 Access Levels narrative · Earth-as-hero · Firecrawl as the Open-Web Signal Collector pillar*.
See `research/01-positioning.md` REVISION section.

Open-web intelligence concept powered by [Firecrawl](https://firecrawl.dev).
