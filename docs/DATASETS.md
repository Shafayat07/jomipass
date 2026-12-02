# JomiPass 2.0 — Data Strategy
**Round 1: TEXT plan only (no data code before 11 Dec 12:00 PM). Datasets are generated/collected in the build phase.**

## Why we need no large training dataset (say this proudly)
Our core intelligence is **graph search + constraint optimization**, not supervised ML. So we do not depend on a large labelled corpus. We create four purpose-built datasets:

### Dataset A — Synthetic Mouza maps (500–1,000)
- Generate irregular plot polygons via **Voronoi diagrams** (d3-delaunay, free), render as aged-paper map images: Bangla Dag numbers, broken lines, rotation, stains, blur, perspective distortion.
- Because we generate them, the **true polygons are automatic ground truth — zero manual labelling.**
- Use: measure extraction accuracy — **polygon IoU** + **Dag recognition accuracy**.

### Dataset B — Simulated farm networks (1,000–5,000 scenarios)
- Plots with area, crop-ready status, permission status, deadline, road access.
- Use: benchmark the 5 algorithms (see Benchmark page / Section 7 of the brief).

### Dataset C — Real maps (3–5 sheets)
- Manually annotated **real** Mouza sheets (DLRS portal purchase / public samples) to validate extraction on real paper.

### Dataset D — Survey (15+ participants)
- Harvester operators + farmers, phone interviews (questions in `MARKET_RESEARCH.md`) for market + practical validation.

## Three-layer truth model
1. **Historical Mouza map** = initial geometry (plot shapes & Dag numbers).
2. **Current satellite view** (free Esri imagery) = roads / water / structures check.
3. **Farmer / operator field verification** = entrances, current subdivision, crop.

> If a sketch has **no scale**, use it for **relative connectivity planning only** and mark it **"scale unverified" (স্কেল যাচাই হয়নি)** in the UI.

## Honesty note
Synthetic experiments prove performance under **simulated assumptions**, not real-world savings — stated in the deck, README and demo. Metrics on Dataset A/C are **extraction accuracy**, not field yield.
