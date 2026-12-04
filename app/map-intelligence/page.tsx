import { Section, PageHeader, Badge, MockTag } from "@/components/ui";
import { toBn } from "@/lib/bangla";

// Small illustrative village (7 plots) for the 3-stage pipeline visual.
type Shape = { pts: string; dag: number; cx: number; cy: number; gateway?: boolean };
const SHAPES: Shape[] = [
  { pts: "20,150 90,140 96,196 26,200", dag: 101, cx: 55, cy: 172 },
  { pts: "90,140 160,134 168,190 96,196", dag: 105, cx: 128, cy: 165, gateway: true },
  { pts: "160,134 232,128 240,184 168,190", dag: 118, cx: 200, cy: 160 },
  { pts: "26,96 96,88 90,140 20,150", dag: 140, cx: 58, cy: 118 },
  { pts: "96,88 168,82 160,134 90,140", dag: 152, cx: 128, cy: 110 },
  { pts: "168,82 240,76 232,128 160,134", dag: 161, cx: 200, cy: 105 },
  { pts: "96,40 168,34 168,82 96,88", dag: 221, cx: 132, cy: 60 },
];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [4, 6], [1, 6],
];
const CENTER = (s: Shape) => `${s.cx},${s.cy}`;

export default function MapIntelligence() {
  return (
    <Section>
      <PageHeader
        eyebrow="MouzaVision"
        title="নকশা যেভাবে পড়ি — ৩টি ধাপ"
        sub="স্ক্যান করা কাগজের মৌজা নকশা থেকে ডিজিটাল জমির পলিগন, তারপর কার্যকর নেটওয়ার্ক। এটি আধা-স্বয়ংক্রিয় — কখনো পুরোপুরি স্বয়ংক্রিয় দাবি করি না।"
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MockTag />
        <span className="text-sm text-jomi-600">নিচের ছবিগুলো নমুনা দৃশ্য · প্রকৃত এক্সট্রাকশন পাইপলাইন বিল্ড পর্বে (১১–২০ ডিসেম্বর) তৈরি হবে।</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Stage
          step={1}
          title="স্ক্যান করা মৌজা নকশা"
          desc="পুরোনো কাগজ, ভাঙা রেখা, দাগ নম্বর, দাগ-ছোপ, সামান্য বাঁকা।"
          svg={<RawMap />}
        />
        <Stage
          step={2}
          title="এক্সট্রাক্ট করা পলিগন"
          desc="কনট্যুর শনাক্ত → পলিগনে রূপান্তর → দাগ নম্বরের পরামর্শ (OCR)।"
          svg={<ExtractedMap />}
        />
        <Stage
          step={3}
          title="কার্যকর নেটওয়ার্ক"
          desc="জমি = নোড, সীমানা-ভাগাভাগি = এজ। গেটওয়ে জমি চিহ্নিত।"
          svg={<NetworkMap />}
        />
      </div>

      {/* Upload (UI only) */}
      <div className="mt-6 card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-jomi-900">মানচিত্র আপলোড করুন</h3>
            <p className="mt-1 text-sm text-jomi-600">
              নকশার ছবি বা স্ক্যান বেছে নিন। রাউন্ড ১-এ এটি শুধু UI — কোনো প্রসেসিং হয় না।
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-ghost cursor-not-allowed opacity-70" disabled>
              ছবি বেছে নিন
            </button>
            <button className="btn-primary cursor-not-allowed opacity-70" disabled>
              সীমানা ঠিক করুন
            </button>
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-jomi-300 bg-jomi-50 p-8 text-center text-jomi-500">
          এখানে নকশা টেনে আনুন অথবা উপরে "ছবি বেছে নিন" চাপুন <span className="block text-xs">(স্ট্যাটিক মকআপ)</span>
        </div>
      </div>

      {/* Three-layer truth */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["ঐতিহাসিক মৌজা নকশা", "প্রাথমিক জ্যামিতি — জমির আকার ও সীমানা।"],
          ["বর্তমান স্যাটেলাইট দৃশ্য", "ফ্রি Esri ইমেজ — রাস্তা, পানি, স্থাপনা যাচাই।"],
          ["কৃষক/অপারেটর যাচাই", "প্রবেশপথ, বর্তমান উপবিভাগ, ফসল নিশ্চিত করা।"],
        ].map(([h, b], i) => (
          <div key={h} className="card p-4">
            <Badge tone="water">স্তর {toBn(i + 1)}</Badge>
            <h4 className="mt-2 font-semibold text-jomi-800">{h}</h4>
            <p className="mt-1 text-sm text-jomi-600">{b}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-jomi-600">
        স্কেল না থাকা স্কেচ শুধু আপেক্ষিক সংযোগ পরিকল্পনায় ব্যবহৃত হয় এবং{" "}
        <span className="font-medium text-amber-700">স্কেল যাচাই হয়নি</span> হিসেবে চিহ্নিত থাকে।
      </p>
    </Section>
  );
}

function Stage({ step, title, desc, svg }: { step: number; title: string; desc: string; svg: React.ReactNode }) {
  return (
    <div className="card overflow-hidden">
      <div className="bg-jomi-50 p-3">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-jomi-600 text-sm font-bold text-white">
            {toBn(step)}
          </span>
          <h3 className="font-semibold text-jomi-900">{title}</h3>
        </div>
      </div>
      <div className="aspect-[4/3] bg-white">{svg}</div>
      <div className="p-3 text-sm text-jomi-600">{desc}</div>
    </div>
  );
}

function RawMap() {
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full">
      <defs>
        <filter id="rough"><feTurbulence baseFrequency="0.9" numOctaves="2" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" /></filter>
      </defs>
      <g transform="rotate(-2 130 110)">
        <rect x="6" y="6" width="248" height="208" fill="#e8dcc0" stroke="#b9a77e" />
        <rect x="6" y="6" width="248" height="208" fill="url(#paper)" opacity="0.4" />
        <circle cx="210" cy="40" r="22" fill="#cbb98f" opacity="0.5" />
        {SHAPES.map((s) => (
          <polygon key={s.dag} points={s.pts} fill="none" stroke="#6b5836" strokeWidth="1.1" strokeDasharray="4 2" filter="url(#rough)" />
        ))}
        {SHAPES.map((s) => (
          <text key={s.dag} x={s.cx} y={s.cy} fontSize="9" fill="#5a4a2c" textAnchor="middle" fontFamily="Noto Sans Bengali">
            {toBn(s.dag)}
          </text>
        ))}
      </g>
    </svg>
  );
}

function ExtractedMap() {
  const colors = ["#9fc98c", "#73ad5c", "#c6dfba", "#9fc98c", "#73ad5c", "#c6dfba", "#9fc98c"];
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full">
      <rect x="0" y="0" width="260" height="220" fill="#f3f8f0" />
      {SHAPES.map((s, i) => (
        <polygon key={s.dag} points={s.pts} fill={s.gateway ? "#e8a317" : colors[i]} stroke="#325b27" strokeWidth="1.3" fillOpacity="0.85" />
      ))}
      {SHAPES.map((s) => (
        <text key={s.dag} x={s.cx} y={s.cy} fontSize="9" fill="#243d1e" textAnchor="middle" fontFamily="Noto Sans Bengali" fontWeight="600">
          দাগ {toBn(s.dag)}
        </text>
      ))}
    </svg>
  );
}

function NetworkMap() {
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full">
      <rect x="0" y="0" width="260" height="220" fill="#111f12" />
      {EDGES.map(([a, b], i) => (
        <line key={i} x1={SHAPES[a].cx} y1={SHAPES[a].cy} x2={SHAPES[b].cx} y2={SHAPES[b].cy} stroke="#4b7a3c" strokeWidth="1.4" opacity="0.8" />
      ))}
      {SHAPES.map((s) => (
        <g key={s.dag}>
          <circle cx={s.cx} cy={s.cy} r={s.gateway ? 9 : 6} fill={s.gateway ? "#e8a317" : "#9fc98c"} stroke="#fff" strokeWidth="1" />
          <text x={s.cx} y={s.cy - 11} fontSize="8" fill="#d7e2a6" textAnchor="middle" fontFamily="Noto Sans Bengali">
            {toBn(s.dag)}
          </text>
        </g>
      ))}
      <text x="128" y="206" fontSize="9" fill="#e8a317" textAnchor="middle" fontFamily="Noto Sans Bengali">
        গেটওয়ে দাগ ১০৫ — ৪টি জমি খোলে
      </text>
    </svg>
  );
}
