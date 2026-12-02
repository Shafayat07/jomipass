# JomiPass 2.0 — Pitch Deck Outline (7 slides)
**Round 1 Lean Canvas / Pitch Deck · export to PDF → Google Drive ("Anyone with the link can view")**

> Keep to 7 slides (Rulebook 3.2). Optimise for the Round 1 rubric: Problem 30 · Market 25 · Business 20 · Tech+Mockup 15 · SDG 10.
> Every money figure on a slide carries the label **"prototype demo estimate"**.

---

### Slide 1 — Problem
- Bangladesh's average holding is **< 0.5 acre**, scattered in fragments.
- A farmer rents a combine harvester, but **the machine cannot reach his plot without crossing 3 other farmers' fields** — and cannot turn in a tiny plot.
- Result: crop left uncut, informal disputes, or the farmer gives up on mechanised harvesting.
- **One line:** "The machine exists, the crop is ready — but there is no *way in*."

### Slide 2 — Solution (+ the 3 innovations, presented together)
- Twin-map screenshot (the Digital Twin Map page: gateway plot lit, one corridor, sequence badges).
- We turn an old paper **Mouza map (মৌজা নকশা)** into a **living digital farmland network**.
- **1. Map Intelligence (MouzaVision)** · **2. Dynamic Accessibility (AccessGraph + HarvestMind)** · **3. Cooperative Intelligence (FairShare)**.
- We do **not** rent machines and do **not** touch ownership — we make farmland *accessible* to machines.

### Slide 3 — The Technology (why it's real AI, not a wrapper)
- MouzaVision: OpenCV extraction (denoise → perspective → contour → polygon) + Tesseract Bangla-digit OCR **suggestion** + mandatory human correction (semi-automatic).
- AccessGraph: plots + road points = nodes; shared boundaries/entrances = edges; cost = crossing distance × crop-damage + wetness.
- HarvestMind: cost-weighted A*/Dijkstra routes + greedy/OR-Tools-style **sequence** optimizer with **dynamic unlocking** (a harvested plot becomes a free corridor).
- **Gateway Plot Access Value:** `AV_i = Σ_{j∈R_i} B_j` — recalculated after every operation, no double-counting.

### Slide 4 — Market
- Target: harvester operators (primary paying customer) + fragmented smallholders.
- Seasons: **Boro & Aman** harvests, plus **haor flash-flood emergency** harvesting.
- TAM / SAM / SOM — **as estimates** (method shown, not invented): combine-harvester fleet × coordinated bookings/season × fee.
- Competitors do digitization (DLRS), machine rental, or road nav — **none does consent-aware cooperative sequencing** (see `MARKET_RESEARCH.md`).

### Slide 5 — Business Model & Unit Economics
- Operator pays **৳250 / successful coordinated booking** or **৳2,999 / season**; **farmers free**; crossed owners **receive** compensation, never pay.
- Unit economics (prototype demo estimate): ৳250 × ~42 bookings/operator/season ≈ ৳10,500 revenue/operator/season.
- Scales on free infra (Vercel/Supabase free tiers) → near-zero marginal cost per village added.

### Slide 6 — SDG 2.3 + Measurable Impact + Benchmark Plan
- Primary **SDG 2.3** (double productivity & income of small-scale producers); secondary **2.4**, **13.1** (flood-aware emergency harvesting).
- Measurable indicators: % farms reached, % deadlines met, corridors unlocked, cost/booking, **unauthorized crossings = 0**.
- Benchmark harness compares JomiPass vs 4 baselines on identical simulated scenarios (see Benchmark page).
- **Honesty note:** synthetic results prove performance under simulated assumptions, not measured field savings.

### Slide 7 — Roadmap, Team & Honest Data Note
- Roadmap: Round 1 mockup → 10-day build (extraction + optimizer + FairShare + benchmark) → pilot in one haor village.
- Team: 4 undergraduates (roles in README).
- **Honest data note:** we need no large training dataset because the core is **optimization + constraint search, not supervised ML**; we generate synthetic datasets with automatic ground truth (see `DATASETS.md`).
