// MOCK DATA - Round 1 only.
// Hand-authored sample village for the static Phase 1 mockup. NO algorithm, NO CV, NO graph
// search produces any of this — the corridor and harvest sequence below are PRE-DRAWN by hand,
// exactly as the Round 1 rules require. Real extraction + optimization are built in the Dec 11–20
// window only. All money figures are labelled "প্রোটোটাইপ ডেমো অনুমান" (prototype demo estimate).

export type PlotStatus = "ready" | "harvested" | "notready" | "fallow";
export type RiskLevel = "high" | "medium" | "low";

export interface Plot {
  id: number;
  dag: number;
  owner: string;
  crop: string;
  status: PlotStatus;
  statusLabel: string;
  area: number; // decimals (শতাংশ)
  risk: RiskLevel;
  hasRoad: boolean;
  isTarget: boolean;
  isGateway: boolean;
  polygon: [number, number][];
  center: [number, number];
}

export const STATUS_LABEL: Record<PlotStatus, string> = {
  ready: "ফসল পেকেছে",
  harvested: "কাটা হয়েছে",
  notready: "এখনো পাকেনি",
  fallow: "পতিত",
};

export const RISK_LABEL: Record<RiskLevel, string> = {
  high: "উচ্চ বন্যা ঝুঁকি",
  medium: "মাঝারি ঝুঁকি",
  low: "কম ঝুঁকি",
};

// Sample haor village near Kishoreganj (Boro season scenario).
const BASE_LAT = 24.4210;
const BASE_LNG = 90.9792;
const CELL = 0.0016;
const INSET = 0.00020;

// deterministic tiny jitter so plot edges look hand-drawn, not a perfect grid
function jit(seed: number): number {
  const s = Math.sin(seed * 12.9898) * 43758.5453;
  return (s - Math.floor(s) - 0.5) * 0.00042;
}

const DAGS = [
  101, 112, 118, 124, 130,
  103, 106, 105, 114, 119,
  140, 152, 158, 161, 170,
  205, 212, 221, 228, 233,
  240, 244, 251, 255, 260,
];

const OWNERS = [
  "রহিম উদ্দিন", "করিম মিয়া", "আব্দুল জলিল", "মফিজুর রহমান", "সুফিয়া বেগম",
  "হাসান আলী", "নূর মোহাম্মদ", "জয়নাল আবেদীন", "রাবেয়া খাতুন", "ইদ্রিস আলী",
  "মোসলেম উদ্দিন", "ফজলুল হক", "আমিনা বেগম", "সিরাজুল ইসলাম", "বেলাল হোসেন",
  "আনোয়ার হোসেন", "রশিদা বেগম", "কালাম মিয়া", "শাহ আলম", "মজিবুর রহমান",
  "হালিমা খাতুন", "তোফাজ্জল হোসেন", "নজরুল ইসলাম", "সাহেরা বেগম", "আলতাফ হোসেন",
];

const CROPS = [
  "বোরো ধান", "বোরো ধান", "আমন ধান", "বোরো ধান", "সরিষা",
  "বোরো ধান", "বোরো ধান", "বোরো ধান", "পাট", "বোরো ধান",
  "বোরো ধান", "বোরো ধান", "বোরো ধান", "ভুট্টা", "বোরো ধান",
  "বোরো ধান", "বোরো ধান", "বোরো ধান", "বোরো ধান", "সরিষা",
  "বোরো ধান", "আমন ধান", "বোরো ধান", "বোরো ধান", "পাট",
];

const STATUS: PlotStatus[] = [
  "harvested", "ready", "fallow", "ready", "notready",
  "ready", "harvested", "ready", "fallow", "ready",
  "ready", "ready", "ready", "notready", "ready",
  "ready", "ready", "ready", "ready", "notready",
  "ready", "notready", "ready", "ready", "fallow",
];

const RISK: RiskLevel[] = [
  "low", "low", "low", "low", "low",
  "low", "low", "medium", "medium", "medium",
  "medium", "medium", "medium", "high", "high",
  "medium", "high", "high", "high", "high",
  "high", "high", "high", "high", "high",
];

export const PLOTS: Plot[] = DAGS.map((dag, idx) => {
  const row = Math.floor(idx / 5); // 0 = south (road), 4 = north (far / water)
  const col = idx % 5;
  const south = BASE_LAT + row * CELL;
  const west = BASE_LNG + col * CELL;
  const n = south + CELL - INSET;
  const s = south + INSET;
  const w = west + INSET;
  const e = west + CELL - INSET;
  const polygon: [number, number][] = [
    [s + jit(idx + 1), w + jit(idx + 2)],
    [s + jit(idx + 3), e + jit(idx + 4)],
    [n + jit(idx + 5), e + jit(idx + 6)],
    [n + jit(idx + 7), w + jit(idx + 8)],
  ];
  const center: [number, number] = [(s + n) / 2, (w + e) / 2];
  return {
    id: idx,
    dag,
    owner: OWNERS[idx],
    crop: CROPS[idx],
    status: STATUS[idx],
    statusLabel: STATUS_LABEL[STATUS[idx]],
    area: 18 + ((idx * 7) % 22), // 18–39 decimals
    risk: RISK[idx],
    hasRoad: row === 0,
    isTarget: dag === 221,
    isGateway: dag === 105,
    polygon,
    center,
  };
});

export const byDag = (dag: number): Plot => PLOTS.find((p) => p.dag === dag)!;

// The road along the south edge + the single entry point the harvester can use.
export const ROAD: [number, number][] = [
  [BASE_LAT - 0.0005, BASE_LNG - 0.0010],
  [BASE_LAT - 0.0005, BASE_LNG + 5 * CELL + 0.0010],
];
export const ROAD_ENTRY: [number, number] = [BASE_LAT - 0.0005, byDag(105).center[1]];

// One water body (haor) on the NE corner — used in the three-layer truth check narrative.
export const WATER: [number, number][] = [
  [BASE_LAT + 4 * CELL + 0.0006, BASE_LNG + 4 * CELL],
  [BASE_LAT + 4 * CELL + 0.0006, BASE_LNG + 5 * CELL + 0.0014],
  [BASE_LAT + 5 * CELL + 0.0012, BASE_LNG + 5 * CELL + 0.0014],
  [BASE_LAT + 5 * CELL + 0.0012, BASE_LNG + 4 * CELL],
];

// ---- Gateway Plot Access Value (hand-set demo values; the real metric is computed in build phase) ----
// Dag 105, if harvested/crossed, becomes a free corridor that unlocks 4 otherwise-landlocked plots.
export const GATEWAY_DAG = 105;
export const GATEWAY_UNLOCKS = [152, 158, 221, 161]; // dag numbers reachable because of 105
export const GATEWAY_AV = 9600; // Σ benefit of unlocked plots — prototype demo estimate (৳)

// ---- The single PRE-DRAWN corridor (road -> gateway -> target). Hand-drawn, not computed. ----
export const CORRIDOR: [number, number][] = [
  ROAD_ENTRY,
  byDag(105).center,
  byDag(152).center,
  byDag(221).center,
];

// ---- The single PRE-DRAWN harvest sequence shown as 1 -> 2 -> 3 order badges. ----
export interface SeqStep {
  order: number;
  dag: number;
  note: string; // Bangla
}
export const HARVEST_SEQUENCE: SeqStep[] = [
  { order: 1, dag: 105, note: "গেটওয়ে জমি আগে কাটা হলে করিডোর খুলে যায়" },
  { order: 2, dag: 152, note: "কাটা জমি দিয়ে বিনা ক্ষতিতে পরের জমিতে পৌঁছানো" },
  { order: 3, dag: 221, note: "অবরুদ্ধ লক্ষ্য জমিতে হারভেস্টার পৌঁছে যায়" },
];

// ---- Cost panel (prototype demo estimate) ----
export const COST_CONVENTIONAL = 3500; // ad-hoc crossing + crop damage, ৳
export const COST_OPTIMIZED = 1200; // JomiPass coordinated corridor, ৳

// ---- FairShare: compensation offers for crossed plots (prototype demo estimate) ----
export type PermissionState = "accepted" | "pending" | "asked";
export const PERMISSION_LABEL: Record<PermissionState, string> = {
  accepted: "গৃহীত",
  pending: "অপেক্ষমাণ",
  asked: "আরও চাওয়া হয়েছে",
};

export interface CrossOffer {
  dag: number;
  owner: string;
  corridorArea: number; // decimals of the 3.5m corridor across this plot
  cropValue: number; // ৳ crop value at current growth stage for that strip
  inconvenience: number; // ৳ fixed inconvenience fee
  state: PermissionState;
}
export const CROSS_OFFERS: CrossOffer[] = [
  { dag: 105, owner: byDag(105).owner, corridorArea: 3.2, cropValue: 540, inconvenience: 150, state: "accepted" },
  { dag: 152, owner: byDag(152).owner, corridorArea: 2.8, cropValue: 470, inconvenience: 150, state: "pending" },
  { dag: 158, owner: byDag(158).owner, corridorArea: 2.5, cropValue: 420, inconvenience: 150, state: "asked" },
];
export const offerTotal = (o: CrossOffer) => o.cropValue + o.inconvenience;

// Gateway cost-sharing: 3 farmers benefit from gateway Dag 105, so its compensation is split.
export const GATEWAY_BENEFICIARIES = [
  { owner: byDag(152).owner, share: 0.4 },
  { owner: byDag(158).owner, share: 0.35 },
  { owner: byDag(221).owner, share: 0.25 },
];

// ---- Benchmark page: 5 algorithms on the same simulated scenario (MOCK numbers) ----
export interface BenchRow {
  name: string; // Bangla
  reached: number; // % farms reached
  cost: number; // ৳ total harvest + transport
  deadlines: number; // % deadlines met
  unlocked: number; // corridors unlocked
  unauthorized: number; // unauthorized crossings — MUST be 0 for ours
  ms: number; // execution time
  ours: boolean;
}
export const BENCHMARK: BenchRow[] = [
  { name: "যে আগে আসে (FCFS)", reached: 58, cost: 4200, deadlines: 47, unlocked: 0, unauthorized: 3, ms: 2, ours: false },
  { name: "নিকটতম আগে", reached: 66, cost: 3600, deadlines: 55, unlocked: 1, unauthorized: 2, ms: 3, ours: false },
  { name: "ডাইকস্ট্রা (শুধু পথ)", reached: 71, cost: 3100, deadlines: 60, unlocked: 2, unauthorized: 1, ms: 5, ours: false },
  { name: "ডেডলাইন আগে", reached: 74, cost: 2950, deadlines: 78, unlocked: 2, unauthorized: 2, ms: 4, ours: false },
  { name: "JomiPass (আমাদের)", reached: 93, cost: 1850, deadlines: 91, unlocked: 6, unauthorized: 0, ms: 38, ours: true },
];

// ---- Operator dashboard (MOCK) ----
export const OPERATOR = {
  name: "হারভেস্টার অপারেটর — বেলাল হোসেন",
  seasonJobs: 42,
  hoursSaved: 36,
  compensationPaid: 18400,
  earnings: 68500,
  perBooking: 250,
  seasonPlan: 2999,
};
