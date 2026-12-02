# JomiPass 2.0 — Master Timeline & Action Plan
**Aethermind 2026 (BUCC) · verified against the Official Rulebook (18 pp.) + aethermind.bracucc.org**

> Today is **2 December 2026**. All dates below are the **official rulebook dates** — cross-checked and identical to the V7 plan. Times are **Asia/Dhaka**.

---

## 0. The non-negotiable gates (from the rulebook)

| Gate | Date / Time | Rulebook § | What it means for us |
|---|---|---|---|
| Repo must be created **on/after** | **25 Nov 2026** | 5.3 | Create fresh; a repo dated earlier = **disqualified**. |
| Static-only window | until **11 Dec, 12:00 PM** | 3.2, 5.3 | **No backend / DB / API / AI / CV / graph code** before this. Round 1 repo = static frontend + docs only. |
| **Team registration deadline** | **4 Dec 2026** | 3.1 | Leader registers all members. **2 days from today.** |
| **Round 1 submission deadline** | **5 Dec 2026** | 3.1–3.2 | 4 public links submitted. **3 days from today.** |
| Top 50 announced | **9 Dec 2026** | 3.1 | Judging done on Round 1 rubric. |
| Fee window (pay to confirm) | **9 Dec 12:00 PM → 11 Dec 11:59 AM** | 4.1, 4.3 | **40-team cap, first-come-first-confirmed.** Pay within hours on Dec 9. |
| Build phase | **11 Dec 12:00 PM → 20 Dec 11:59 PM** | 5.1 | All functional code here. Commits on **≥8 of 10 days**, each member from **own account**. |
| Demo Day | **21 Dec 2026**, BRAC University Multipurpose Hall, Merul Badda | 6.0 | Code freeze **2:00 PM**. Min **2 members** present. |

**Fees (Rulebook 4.1):** 2 members ৳1,500 · 3 members ৳2,000 · **4 members ৳2,500** (our team). No refunds (4.3).

---

## 1. Where we are RIGHT NOW (2 Dec) — Round 1 sprint

Round 1 is scored on this rubric (Rulebook 3.4) — optimise everything for it:

| Weight | Criterion | Our main evidence |
|---|---|---|
| **30%** | Problem Statement & Solution Fit | Landing page story + `MARKET_RESEARCH.md` + deck slide 1 |
| **25%** | Market Research & Target Audience | `MARKET_RESEARCH.md` competitor table + 15+ interviews |
| **20%** | Business Model & Scalability | Pricing page + deck slide 5 unit economics |
| **15%** | Technical Feasibility & Frontend Mockup | This deployed mockup (7 pages) + `ARCHITECTURE.md` |
| **10%** | UN SDG Alignment | SDG 2.3 badge + `DATASETS.md` impact note |

### The 4 links due 5 Dec (Rulebook 3.2 — all must be PUBLIC)
1. **Lean Canvas / Pitch Deck** — Google Drive PDF, ≤7 slides, "Anyone with the link can view".
2. **Video Pitch** — public/unlisted YouTube, **≤3:00**, following the Rulebook 3.3 time plan.
3. **Code Repository** — public GitHub, created on/after 25 Nov, **static mockup + docs only**.
4. **Frontend Mockup** — deployed link (Vercel) of this app.

---

## 2. Day-by-day critical path (2 Dec → 5 Dec submission)

> ✅ = done in this working session · ⬜ = team action

### **Tue 2 Dec — TODAY**
- ⬜ **M1 (Leader):** Create **public GitHub repo** (name `jomipass`), push this scaffold, MIT license already included. Start team registration form.
- ✅ **M2 + M3 (with Claude):** Static mockup scaffolded — 7 Bangla pages build & deploy-ready.
- ⬜ **M4:** Start phone interviews (target 15+: harvester operators + farmers). Use the 9 questions in `MARKET_RESEARCH.md`.

### **Wed 3 Dec**
- ⬜ **M2:** Review/commit **Map Intelligence** + **Twin Map** pages from own account; tune sample map.
- ⬜ **M3:** Review/commit **Landing + Sequence + Permission** pages from own account; run the Bangla audit (see `README.md`).
- ⬜ **M4:** Commit `/docs` from own account (docs commits allowed in Phase 1).

### **Thu 4 Dec — ⚠ TEAM REGISTRATION DEADLINE**
- ⬜ **M1:** **Complete team registration today — do not wait.** Finish 7-slide deck → export PDF → Google Drive ("Anyone with the link can view").
- ⬜ **M2:** Deploy mockup to **Vercel** (free tier). Confirm all 7 routes load.
- ⬜ **M4:** Film + edit the **3-min video** (script in `VIDEO_SCRIPT.md`).

### **Fri 5 Dec — ⚠ ROUND 1 SUBMISSION DEADLINE**
- ⬜ **M4:** Upload video to YouTube (public/unlisted) → send link to M1.
- ⬜ **M3:** Re-check **all 4 links in an incognito window** (deck opens, video plays, repo public, Vercel live).
- ⬜ **M1 alone:** Submit the official form — **Drive PDF + YouTube + GitHub + Vercel**.

---

## 3. If we make Top 50 (announced 9 Dec)

> **The 40-team cap is real (Rulebook 4.3): only the first 40 of the Top 50 who PAY keep a slot.**

- **Tue 9 Dec (fee window opens 12:00 PM):** **M1 pays ৳2,500 by bKash/Bank within hours**, then submits the Finalist Confirmation Google Form with **TrxID / Bank reference + sender details + receipt screenshot**. An invalid/duplicate/unverified entry = disqualification (4.2).
- **No member changes after 9 Dec** (Rulebook 1.3) — lock the roster now.

---

## 4. Build phase (11 Dec 12:00 PM → 20 Dec 11:59 PM)

**The static fence lifts at 11 Dec 12:00 PM.** Only from then do we write backend/CV/graph/AI code.

| Date | M1 (Leader) | M2 (Map & CV) | M3 (UI/Graph/Bangla) | M4 (Research/Data/Video) |
|---|---|---|---|---|
| 11 Dec (12pm) | Supabase schema + auth | Map upload + image enhancement/perspective | Plot-correction UI | — |
| 12 Dec | (support) | perspective finish | correction UI finish | — |
| 13–14 Dec | — | Contour/polygon extraction + Dag OCR suggestion | AccessGraph builder | Synthetic map generator (Dataset A) |
| 15–16 Dec | HarvestMind sequence + Gateway AV | ReRoute | HarvestMind (with M1) | — |
| 17 Dec | — | — | FairShare + permission flow | Farm-network simulator (Dataset B) |
| 18 Dec | Operator dashboard (real data) | benchmark harness | — | benchmark harness (5 algos) |
| 19 Dec | Emergency Mode + offline fallback + demo seed | fixes | fixes | fixes |
| 20 Dec | Finalize README + screenshots | polish | polish | **Record backup demo video** |

**Rules to never break in build phase (Rulebook 5.2, 7.2):**
- Commits on **≥8 of 10 days**; **every coding member commits from their own GitHub account**; never fake timestamps/authors; never commit for another member.
- No bulk-upload of pre-written code; no existing/old product (Rulebook 5.3) → **immediate disqualification**.
- README.md lists **every AI tool, API, open-source library**; any fully AI-generated image/video is labelled.
- No "basic AI wrapper" — our AI is our own OpenCV + graph + optimization + benchmark. No LLM as the core (Rulebook 7.2).

---

## 5. Demo Day — 21 Dec (Rulebook 6.0–6.3)

Event runs 7:00 AM–8:00 PM; our judging is in the **20-minute parallel-panel slot** (8 min demo · 5 min business · 5 min Q&A · 2 min transition).

- **10:00 AM–12:30 PM:** onsite setup + UI polish only.
- **2:00 PM:** **strict code freeze** across all repos — no further commits.
- **2:00–5:00 PM:** judging (5 panels, 20 min/team).
- **Roles:** M2 live demo · M1 business pitch · M3 + M4 Q&A + run backup recording.
- **Final rubric (6.3):** Working Product **35%** · Business/Scalability **30%** · AI Integration **15%** · Problem+SDG **10%** · Presentation **10%**. Tie-breaker: Working Product → Business → AI.

---

## 6. Standing honesty rules (Rulebook 3 r.8 + 7.2)
- Every money/benchmark figure is labelled **"prototype demo estimate" (প্রোটোটাইপ ডেমো অনুমান)** — already enforced in the UI.
- Synthetic results prove performance under simulated assumptions, **not** real-world savings — stated in deck, README, demo.
- JomiPass is **coordination only** — not a legal land record, ownership untouched; unauthorized crossings always **0**.
