# JomiPass 2.0 — Architecture
**Round 1: design/diagram only (TEXT). No functional backend/CV/graph code before 11 Dec 12:00 PM.**

## System flow

```mermaid
flowchart LR
    A[মানচিত্র আপলোড<br/>Map / sketch upload] --> B[MouzaVision<br/>OpenCV extract + Tesseract Dag OCR]
    B --> C[সীমানা ঠিক করুন<br/>Human correction screen]
    C --> D[AccessGraph<br/>plots+roads = nodes, boundaries = edges]
    D --> E[HarvestMind<br/>cost-weighted routes + sequence optimizer]
    E -->|permission denied / weather / not-ready| R[ReRoute<br/>recalculate corridor + sequence]
    R --> E
    E --> F[FairShare<br/>compensation + cost-sharing + permission flow]
    F --> G[Operator Dashboard<br/>jobs, sequence, compensation, earnings]
    E --> H[Emergency Mode<br/>flood-risk + time budget]
    E --> I[Benchmark Harness<br/>5 algorithms vs our method]
```

## Module responsibilities
| Module | Input | Output | Core technique |
|---|---|---|---|
| MouzaVision | scanned map / sketch | plot polygons + Dag suggestions | OpenCV (denoise→perspective→contour→polygon) + Tesseract Bangla digits |
| Human correction | polygons + OCR | verified plots | Leaflet.draw boundary editing (mandatory step) |
| AccessGraph | verified plots + road points | weighted graph | shared-boundary edges; cost = distance × crop-damage + wetness |
| HarvestMind | graph + ready plots + deadlines | harvest **sequence** | cost-weighted A*/Dijkstra + greedy/OR-Tools-style scheduler; **Gateway AV** |
| ReRoute | changed permission/weather/status | updated plan | re-run on event |
| FairShare | crossed plots + crop stage | compensation offers + split | price table × corridor area + inconvenience fee |
| Emergency Mode | flood risk + time budget | risk-first plan | priority within access/permission constraints |
| Benchmark | simulated scenarios | metrics table | FCFS, Nearest, Dijkstra, Deadline-First vs JomiPass |

## Data model (TEXT only for Round 1 — built on Supabase in build phase)
- **plot**(id, dag_no, owner_id, polygon_geojson, area_decimals, crop, crop_status, road_access, risk_level, scale_verified)
- **edge**(id, plot_a, plot_b, crossing_distance_m, crop_damage_cost, wetness_penalty)
- **operation**(id, operator_id, scenario_id, sequence_json, total_cost, deadlines_met, unauthorized_crossings)
- **permission**(id, plot_id, requester_id, state[accept/pending/asked/reject], compensation, agreed_at)
- **gateway_value**(plot_id, av_value, unlocked_plot_ids[])

## Tech stack (100% free)
Next.js 14 + TypeScript + Tailwind (Vercel free) · Leaflet + OSM + free Esri satellite + Leaflet.draw · OpenCV (OpenCV.js in-browser **preferred** for the offline Demo-Day build; Python+Tesseract service only if justified) · graph/optimization reimplemented in **TypeScript** so everything deploys free on Vercel · Supabase free tier · d3-delaunay for synthetic Voronoi maps.

**CV choice (to justify in build phase, 2 lines):** default to **OpenCV.js in-browser** — the whole demo then runs offline on Demo Day with WiFi off and needs no paid server; fall back to a small Python+Tesseract service only if in-browser OCR accuracy on Bangla digits proves too low.
