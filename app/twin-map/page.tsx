"use client";

import dynamic from "next/dynamic";
import { Section, PageHeader, Badge, DemoNote, MockTag } from "@/components/ui";
import { taka, toBn } from "@/lib/bangla";
import {
  GATEWAY_DAG,
  GATEWAY_UNLOCKS,
  GATEWAY_AV,
  COST_CONVENTIONAL,
  COST_OPTIMIZED,
  HARVEST_SEQUENCE,
  byDag,
  PLOTS,
} from "@/lib/mock-data";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[520px] place-items-center rounded-2xl border border-jomi-200 bg-jomi-50 text-jomi-500">
      ম্যাপ লোড হচ্ছে…
    </div>
  ),
});

export default function TwinMap() {
  const saving = COST_CONVENTIONAL - COST_OPTIMIZED;
  const readyCount = PLOTS.filter((p) => p.status === "ready").length;
  return (
    <Section>
      <PageHeader
        eyebrow="ডিজিটাল টুইন ম্যাপ · নমুনা গ্রাম"
        title="একটি গ্রাম, ২৫টি জমি — গেটওয়ে জমি ও একটি করিডোর"
        sub="বাস্তব স্যাটেলাইট ও OpenStreetMap স্তরে নমুনা মৌজার জমিগুলো। অবরুদ্ধ লক্ষ্য জমি, গেটওয়ে জমি এবং একটি পূর্ব-আঁকা করিডোর ও ফসল কাটার ক্রম দেখানো হয়েছে।"
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MockTag />
        <Badge tone="gateway">গেটওয়ে দাগ {toBn(GATEWAY_DAG)} — {toBn(GATEWAY_UNLOCKS.length)}টি জমি খোলে</Badge>
        <Badge tone="jomi">পাকা জমি {toBn(readyCount)}টি</Badge>
        <Badge tone="danger">করিডোর প্রস্থ ৩.৫ মি</Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <MapView />

        <div className="space-y-4">
          {/* cost panel */}
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-jomi-900">খরচ প্যানেল</h3>
              <DemoNote />
            </div>
            <div className="mt-3 flex items-end gap-3">
              <div>
                <div className="text-xs text-jomi-500">প্রচলিত</div>
                <div className="text-xl font-bold text-jomi-400 line-through">{taka(COST_CONVENTIONAL)}</div>
              </div>
              <div className="pb-1 text-jomi-400">→</div>
              <div>
                <div className="text-xs text-jomi-500">JomiPass সমন্বিত</div>
                <div className="text-2xl font-bold text-jomi-700">{taka(COST_OPTIMIZED)}</div>
              </div>
            </div>
            <div className="mt-2 text-sm text-jomi-600">
              আনুমানিক সাশ্রয় <span className="font-semibold text-jomi-800">{taka(saving)}</span> প্রতি বুকিং।
            </div>
          </div>

          {/* gateway */}
          <div className="card p-5">
            <Badge tone="gateway">গেটওয়ে জমি</Badge>
            <h3 className="mt-2 font-semibold text-jomi-900">দাগ {toBn(GATEWAY_DAG)} — {byDag(GATEWAY_DAG).owner}</h3>
            <p className="mt-1 text-sm text-jomi-600">
              এই জমি কাটা/অতিক্রম করলে {toBn(GATEWAY_UNLOCKS.length)}টি জমিতে পৌঁছানো যায়:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {GATEWAY_UNLOCKS.map((d) => (
                <span key={d} className="rounded-md bg-jomi-50 px-2 py-0.5 text-xs text-jomi-700 ring-1 ring-jomi-200">
                  দাগ {toBn(d)}
                </span>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 ring-1 ring-amber-200">
              <span className="text-sm text-amber-800">Gateway AV মান</span>
              <span className="font-bold text-amber-800">{taka(GATEWAY_AV)} <DemoNote>অনুমান</DemoNote></span>
            </div>
          </div>

          {/* sequence quick */}
          <div className="card p-5">
            <h3 className="font-semibold text-jomi-900">ফসল কাটার ক্রম</h3>
            <ol className="mt-3 space-y-2">
              {HARVEST_SEQUENCE.map((s) => (
                <li key={s.order} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-jomi-700 text-xs font-bold text-white">
                    {toBn(s.order)}
                  </span>
                  <span className="text-sm text-jomi-700">
                    <b>দাগ {toBn(s.dag)}</b> — {s.note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
