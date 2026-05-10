# Build Brief — Predictive Earth Landing Page (REV 2)

**Date:** 2026-05-10
**Status:** ✅ Approved — major creative pivot integrated
**Concept:** Classified terminal narrative · 4 Access Levels unlock on scroll · Earth-as-hero, not satellite

---

## 1. Locked Decisions

| | |
|---|---|
| **Working name** | Predictive Earth |
| **Category descriptor** | The Tomorrow Layer / The Intelligence Layer Before Reality Updates |
| **Hero headline** | **B — "Forecast the planet."** |
| **Hero subhead** | *Earth moves before markets do.* |
| **Audience** | B2B — Trading · Insurance · Energy · Supply Chain |
| **Tone** | Palantir-dark, oracular, classified-terminal, gravitas |
| **Differentiator** | *Prediction, not observation. Temporal advantage, not data feeds.* |
| **Hidden killer** | Firecrawl positioned as **"Open-Web Signal Collector"** — the second pillar alongside satellites |

---

## 2. The Story Arc — 4 Access Levels (this is the core)

The whole LP is structured as an intelligence terminal. The user **unlocks** four access levels as they scroll, and each level corresponds to a stage of the 3D Earth deconstruction.

| Level | Label | What deconstructs | Copy lead |
|---|---|---|---|
| **01** | OBSERVATION | Optical layer reveals (visible imagery) | "We start with what's visible." |
| **02** | CORRELATION | Thermal + Moisture + **Web Signal** layers reveal | "We add what's said, written, and measured around it." |
| **03** | PREDICTION | Forecast layer reveals, anomaly zones glow orange | "We model what's about to happen." |
| **04** | ACTION | Beam fires, vertical-specific alerts trigger | "We tell you what to do — before the news does." |

**Killer insight:** the 3D Earth scroll-stop animation IS the narrative. Each layer that peels off = one access level unlocked. Visual + copy + scroll position move in lockstep.

---

## 3. Site Architecture (7 sections)

### Section 1 — HERO
- **Visual:** 3D Earth assembled (Prompt A asset), satellites orbiting, anomaly zones pulsing
- **Headline:** `Forecast the planet.`
- **Subhead:** `Earth moves before markets do.`
- **Body:** *We fuse satellite observation, public-web signals and AI forecasting into one live intelligence layer — built for teams who can't afford to find out late.*
- **Forecast Ticker:** sticky live-feed bar showing rotating predictions (mock data) — *"Wheat anomaly · Volgograd · 67% conviction · T-43d"*
- **CTA:** `[Run a mission demo]` (primary) · `[Request access]` (secondary)
- **Top-bar status:** `PREDICTIVE EARTH // CLASSIFIED // ACCESS LEVEL 00`

### Section 2 — THE PROBLEM (signal gap)
- **Headline:** `When reality changes, it leaves a signal.`
- **Body:** *Most teams see it after the report. We see it while it forms.*
- Two-column visual:
  - LEFT: "Markets react" — lagging indicator chart, gray
  - RIGHT: "We forecast" — leading indicator chart, signal-orange
- 60-180 day horizon callout

### Section 3 — THE 4 ACCESS LEVELS (scroll-pinned)
This is the centerpiece. Earth 3D is pinned. As user scrolls, the Earth deconstructs layer by layer. Copy on the right scrolls through the 4 levels in sync.

- **Header:** `Access protocol`
- Per-level card (synced to scroll):
  - **01 OBSERVATION** — Optical layer. *"We don't analyze pixels. We start with the photon."*
  - **02 CORRELATION** — Thermal + Moisture + Web Signal layers. *"We detect the chain reaction behind them. The sky gives us the image. The web gives us the context."*
  - **03 PREDICTION** — Forecast layer. *"We model the conditions that create events — before the events become public."*
  - **04 ACTION** — Beam. *"By the time disruption reaches the news, it has already crossed the planet."*

### Section 4 — VERTICALS (4 cards)
Cinematic, sparse cards. No long descriptions.

- **Trading.** *Before the crop report moves the market.* Detect vegetation stress, irrigation failure, regional yield anomalies weeks before public reports.
- **Insurance.** *Before the claim surge hits.* Forecast flood exposure, asset-level damage probability and portfolio risk while the event is still unfolding.
- **Energy.** *Before infrastructure fails.* Monitor pipelines, solar farms, transmission corridors and storm exposure from orbit.
- **Supply Chain.** *Before the delay is announced.* Detect port congestion, vessel anomalies and industrial slowdown signals before they reach dashboards.

### Section 5 — SIGNAL FUSION (the technical stack)
3-column, sparse, mono-typeset. This is where Firecrawl gets its credit.

| ORBITAL SIGNALS | OPEN-WEB SIGNALS | FORECAST MODELS |
|---|---|---|
| 5,000 satellites | 11M+ public sources | Risk scoring |
| 36 spectral bands | Port + government pages | Anomaly detection |
| Imagery · thermal · moisture | News · regional reports | Probability curves |
| Maritime · infrastructure | Disclosures · alerts | Action triggers |

**Tag-line under the table:**
> *The sky gives us the image. The web gives us the context. The model gives you tomorrow.*

(Open-Web column is **Firecrawl-powered** — credited in the footer / about page)

### Section 6 — COMMAND CENTER (live mock dashboard)
A faux-but-credible dashboard panel. Numbers update on scroll (animated count-up).

- `Crop stress anomaly: +31%`
- `Port dwell time risk: 78%`
- `Flood exposure: 12,840 assets`
- `Energy corridor risk: ELEVATED`
- `Forecast window: 14–90 days`
- `Active forecasts today: 3,421`

Bloomberg-terminal density. Pure mono font. Status pills color-coded.

### Section 7 — CTA (mission demo)
- **Headline:** `See tomorrow before it becomes a headline.`
- **Body:** *Run a predictive intelligence demo across agriculture, insurance, energy or supply chain risk.*
- **Form:** Name · Company · Industry (dropdown: Trading / Insurance / Energy / Supply Chain / Other) · Use case · Email
- **Button:** `[Launch mission demo]`
- **Footer micro-copy:** *Predictive Earth is rolled out under select-partner basis. We respond within 24h.*

---

## 4. Visual System (locked)

### Color
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0A0B0D` | Page background |
| `--surface` | `#13151A` | Cards, modals |
| `--surface-2` | `#1A1D24` | Elevated surface |
| `--border` | `#1F2329` | Hairlines, grid |
| `--text` | `#F5F5F0` | Primary copy |
| `--muted` | `#8B8E96` | Secondary copy |
| `--accent` | `#FF6B35` | Signal — predictions, alarms, actions |
| `--accent-2` | `#4A9EFF` | Charts only |
| `--success` | `#3DDC84` | Confirmed forecasts |

### Typography
- Display + monospace labels: `JetBrains Mono` (700, 500)
- Headings: `Inter` (300, 500) — light weights for elegance
- Body: `Inter` (400) — 16-18px
- Numerals (data): `JetBrains Mono` tabular

### Treatments
- Mono-uppercase labels with `+0.12em` letter-spacing for "classified" terminal feel
- Hairline 1px borders everywhere — like a printed circuit
- Pulsing dot motif for "LIVE" indicators
- Number count-ups on viewport entry (GSAP)
- Scroll-pinned hero (ScrollTrigger) for Access Levels section

### Animation
- GSAP + ScrollTrigger (CDN)
- Hero: Earth 3D video loop (idle) → scroll-pinned deconstruction (Access Levels section)
- Reveal animations: hairlines draw in on enter view
- `prefers-reduced-motion` → static images, no scroll-pin

---

## 5. Tech Stack

- HTML / CSS / vanilla JS — no framework
- GSAP + ScrollTrigger via CDN
- Three.js OR canvas frame-sequence for the Earth scroll-stop (frame-sequence preferred for performance — extracted from the user's video output)
- Google Fonts (Inter + JetBrains Mono)
- Vercel deployment ready (vercel.ts compatible)

---

## 6. Build Sequence

1. ✅ Research + competitor analysis
2. ✅ Positioning + brief (REV 2)
3. ✅ 3D asset prompts saved → `research/3d-asset-prompts.html`
4. ⏳ **User runs prompts in Higgsfield/Runway → drops video into `site/assets/hero-earth.mp4`**
5. **(IN PARALLEL)** Build the LP shell with placeholder hero (animated CSS Earth as fallback)
6. Wire scroll animations (GSAP/ScrollTrigger)
7. Wire Forecast Ticker + Command Center mock data
8. Quality audit → `research/04-quality-audit.md`

---

## 7. What Firecrawl Powers (in the demo narrative)

Firecrawl is presented as the **Open-Web Signal Collector** — the second pillar alongside satellites. In the LP:
- Section 5 (Signal Fusion) credits the open-web column visually
- Footer credit: *"Open-web intelligence powered by Firecrawl"*
- Optionally a backstage tooltip on Section 5 showing example sources scraped

This is honest (Firecrawl IS what we'd use in a real product) and turns a research tool into a product feature.
