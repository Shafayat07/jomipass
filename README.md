# JomiPass 2.0 — Mouza Intelligence for Cooperative Agriculture

> **Aethermind 2026** — National Innovation Challenge by BRAC University Computer Club (BUCC).
> Category **2.1 Agriculture (Agro/Agritech)** · Primary **SDG Target 2.3** (secondary 2.4, 13.1).

JomiPass turns old paper **Mouza maps (মৌজা নকশা)** into a living digital farmland network: it extracts plots and Dag numbers from a scanned map, discovers which **harvest order** unlocks landlocked plots, and coordinates voluntary access permissions + fair compensation so a combine harvester can reach farms it could never reach alone.

**We do not rent machines and we do not touch ownership — we make farmland *accessible* to machines.**

---

## 🟢 Round 1 status (this repository)
This is the **static frontend mockup + documentation** for Round 1 only. Per the Rulebook (§3.2, §5.3) and the project brief, **no backend, database, API, computer-vision, or graph/optimization code exists before 11 Dec 2026, 12:00 PM**. All on-screen data is mock (`// MOCK DATA - Round 1 only`) and every money/benchmark figure is labelled **"prototype demo estimate" (প্রোটোটাইপ ডেমো অনুমান)**.

- **Live demo:** _<Vercel link — add after M2 deploys>_
- **Pitch deck (PDF):** _<Google Drive link>_
- **Video pitch (YouTube ≤3:00):** _<link>_
- **Timeline & action plan:** [`docs/TIMELINE.md`](docs/TIMELINE.md)

## The 3 innovations (always presented together)
1. **Map Intelligence (MouzaVision)** — semi-automatic conversion of scanned CS/RS/BS Mouza maps (and farmer sketches) into digital plot polygons with Dag numbers. *Never claimed fully automatic.*
2. **Dynamic Accessibility (AccessGraph + HarvestMind)** — harvesting one plot can unlock others; we optimise the **harvest sequence**, not just one route.
3. **Cooperative Intelligence (FairShare)** — permission requests + transparent compensation per crossed plot, with cost-sharing when several farmers benefit from one gateway plot.

**Gateway Plot Access Value:** `AV_i = Σ_{j ∈ R_i} B_j` — the economic benefit unlocked by harvesting/crossing plot *i*, recalculated after every operation, never double-counted.

## Language
The app UI is **100% Bangla** (Hind Siliguri / Noto Sans Bengali), Bangla numerals (০–৯), ৳ amounts, Bangla dates. Only the logo word "JomiPass", code identifiers, this README and `/docs` are in Latin script. A **language audit** is run before any page ships — see `docs/TIMELINE.md` §1.

## Pages
`/` landing · `/map-intelligence` 3-stage pipeline visual · `/twin-map` digital twin (hero) · `/sequence` harvest order + emergency mode · `/permission` FairShare · `/benchmark` 5-algorithm comparison · `/dashboard` operator dashboard + pricing.

## Tech stack (100% free, 0 BDT)
Next.js 14 · TypeScript · Tailwind CSS · React-Leaflet + OpenStreetMap + free Esri satellite tiles · deployed on Vercel free tier. Build phase adds: Supabase (free), OpenCV.js, Tesseract, d3-delaunay. No Google Maps API, no paid AI API, no paid services. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all routes prerender static)
```

## AI tools, APIs & libraries disclosure (Rulebook §7.2)
- **Open-source libraries (Round 1):** Next.js, React, React-Leaflet, Leaflet, Tailwind CSS, TypeScript. Map tiles: OpenStreetMap, Esri World Imagery.
- **Planned (build phase):** OpenCV / OpenCV.js, Tesseract OCR, d3-delaunay, Supabase.
- **AI assistance:** AI coding assistants were used to help scaffold and write code; all product logic is the team's own. This repo contains **no LLM as a core feature** and is **not a basic AI wrapper** — our AI is our own OpenCV extraction + graph construction + cost-weighted search/sequence optimization + compensation engine + benchmark harness (built in the Dec 11–20 window).
- Any fully AI-generated image/video will be clearly labelled here and in the video description.

## Team
| # | Role | Responsibilities |
|---|---|---|
| Member 1 | Leader | repo, registration, submissions, deck, business pitch (also codes in build phase) |
| Member 2 | Map & CV Lead | Map Intelligence + Twin Map, Vercel deploy; build: MouzaVision |
| Member 3 | UI, Graph & Bangla | Landing/Sequence/Permission pages, Bangla audit; build: AccessGraph + HarvestMind UI |
| Member 4 | Research, Data & Video | /docs, interviews, synthetic dataset plan, video + QA + backup demo |

> Commit rules (build phase): ≥8 of 10 days; **each coding member commits from their own GitHub account**; never fake authors/timestamps; never commit for another member.

## Honesty notes
- Demo figures (e.g. ৳3,500 → ৳1,200) are **prototype demo estimates**, never measured real savings.
- Synthetic experiments prove performance under **simulated assumptions**, not real-world savings.
- JomiPass is **coordination only** — not a legal land record or easement; ownership is untouched; unauthorized crossings are always **0** by design.

## License
[MIT](LICENSE) © 2026 JomiPass Team.

## Documentation
[`docs/TIMELINE.md`](docs/TIMELINE.md) · [`docs/PITCH_DECK_OUTLINE.md`](docs/PITCH_DECK_OUTLINE.md) · [`docs/VIDEO_SCRIPT.md`](docs/VIDEO_SCRIPT.md) · [`docs/MARKET_RESEARCH.md`](docs/MARKET_RESEARCH.md) · [`docs/DATASETS.md`](docs/DATASETS.md) · [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
