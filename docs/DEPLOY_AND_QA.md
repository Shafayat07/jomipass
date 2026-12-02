# JomiPass 2.0 — Deploy + GitHub + QA Checklist (Round 1)

## A. GitHub (Member 1) — do today (2 Dec)
- [ ] Create a **public** repo named `jomipass` under M1's account (**created on/after 25 Nov 2026** — Rulebook §5.3).
- [ ] MIT `LICENSE` present (already in this scaffold).
- [ ] Push this scaffold:
  ```bash
  cd jomipass
  git init && git add . && git commit -m "Round 1 static Bangla mockup + docs"
  git branch -M main
  git remote add origin https://github.com/<M1-username>/jomipass.git
  git push -u origin main
  ```
- [ ] Repo is **public** (Settings → General → Danger Zone shows "public").
- [ ] From 3 Dec, each member reviews their own pages and **commits from their own GitHub account**.

## B. Vercel deploy (Member 2) — by 4 Dec
- [ ] Sign in to vercel.com with GitHub (free tier).
- [ ] **Add New → Project → import `jomipass`.** Framework preset auto-detects **Next.js**. No env vars needed.
- [ ] Deploy → copy the `*.vercel.app` URL.
- [ ] Paste the URL into `README.md` (Live demo) and into `docs/TIMELINE.md` if useful.
- [ ] Open the URL on a phone to confirm Bangla font + mobile layout.

> Build command `next build` / output auto. If a build ever fails on Vercel, run `npm run build` locally first — it must be green (it currently is: 10/10 static routes).

## C. Incognito QA (Member 3) — on 5 Dec before submission
Open a fresh **incognito** window (no logins) and verify the **4 public links**:
- [ ] **GitHub** repo loads and is public; README renders; `/docs` visible.
- [ ] **Vercel** live link loads; click every nav item:
  - [ ] `/` landing — story, 3 innovations, SDG 2.3 badge, pricing, all Bangla.
  - [ ] `/map-intelligence` — 3-stage visual + upload UI.
  - [ ] `/twin-map` — map loads, 25 plots, gateway দাগ ১০৫ gold, corridor + sequence badges, cost panel.
  - [ ] `/sequence` — job list + Emergency Mode toggle works.
  - [ ] `/permission` — offers + gateway cost-sharing split.
  - [ ] `/benchmark` — 5-algorithm table, unauthorized crossings = ০ for ours.
  - [ ] `/dashboard` — stats + pricing.
- [ ] **Pitch deck (Drive PDF)** opens with "Anyone with the link can view".
- [ ] **Video (YouTube)** plays, is ≤ 3:00, public/unlisted.
- [ ] Language spot-check: no stray English except "JomiPass", module names, and map attributions.

## D. Submit (Member 1 alone) — 5 Dec
- [ ] Official form submitted with: **Drive PDF + YouTube + GitHub + Vercel** links.
- [ ] Screenshot the submission confirmation.
