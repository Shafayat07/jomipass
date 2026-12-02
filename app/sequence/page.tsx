"use client";

import { useState } from "react";
import { Section, PageHeader, Badge, MockTag, DemoNote } from "@/components/ui";
import { toBn } from "@/lib/bangla";
import { PLOTS, RISK_LABEL, type RiskLevel } from "@/lib/mock-data";

type Perm = "accepted" | "pending" | "asked";
const PERM_LABEL: Record<Perm, string> = { accepted: "গৃহীত", pending: "অপেক্ষমাণ", asked: "আরও চাওয়া হয়েছে" };
const PERM_TONE: Record<Perm, "jomi" | "gray" | "danger"> = { accepted: "jomi", pending: "gray", asked: "danger" };

interface Job {
  order: number; // normal order
  dag: number;
  deadlineHours: number;
  perm: Perm;
  risk: RiskLevel;
}

// Two PRE-DEFINED orders (no optimizer runs here — Round 1 fence). Normal = by readiness/corridor,
// Emergency = flood-risk-first. Both hand-set.
const JOBS: Job[] = [
  { order: 1, dag: 105, deadlineHours: 48, perm: "accepted", risk: "medium" },
  { order: 2, dag: 152, deadlineHours: 36, perm: "pending", risk: "medium" },
  { order: 3, dag: 221, deadlineHours: 24, perm: "pending", risk: "high" },
  { order: 4, dag: 161, deadlineHours: 30, perm: "asked", risk: "high" },
  { order: 5, dag: 112, deadlineHours: 60, perm: "accepted", risk: "low" },
  { order: 6, dag: 170, deadlineHours: 20, perm: "pending", risk: "high" },
];
const RISK_RANK: Record<RiskLevel, number> = { high: 0, medium: 1, low: 2 };

export default function Sequence() {
  const [emergency, setEmergency] = useState(false);
  const jobs = emergency
    ? [...JOBS].sort((a, b) => RISK_RANK[a.risk] - RISK_RANK[b.risk] || a.deadlineHours - b.deadlineHours)
    : [...JOBS].sort((a, b) => a.order - b.order);

  return (
    <Section>
      <PageHeader
        eyebrow="HarvestMind"
        title="ফসল কাটার ক্রম"
        sub="একটি হারভেস্টার, একাধিক পাকা জমি, ডেডলাইন ও অনুমতি — কোন ক্রমে কাটলে সবচেয়ে বেশি জমি সময়মতো কাটা যায়। জরুরি মোডে বন্যা-ঝুঁকিপূর্ণ জমি আগে।"
      />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MockTag />
          <DemoNote>ক্রম পূর্ব-নির্ধারিত · প্রকৃত অপ্টিমাইজার বিল্ড পর্বে</DemoNote>
        </div>
        <button
          onClick={() => setEmergency((v) => !v)}
          className={`btn ${emergency ? "bg-orange-600 text-white hover:bg-orange-700" : "btn-ghost"}`}
        >
          {emergency ? "⚠ জরুরি মোড চালু — হাওরে বন্যা ২৪ ঘণ্টায়" : "জরুরি ফসল কাটা চালু করুন"}
        </button>
      </div>

      {emergency && (
        <div className="mb-4 rounded-xl bg-orange-50 p-4 text-sm text-orange-800 ring-1 ring-orange-200">
          <b>দৃশ্যপট:</b> হাওর অঞ্চলে আকস্মিক বন্যার পূর্বাভাস — কার্যকর সময় মাত্র ২৪ ঘণ্টা। উচ্চ-ঝুঁকির জমিগুলো
          আগে কাটার জন্য ক্রম পুনর্বিন্যাস করা হয়েছে, তবে প্রবেশ-নির্ভরতা ও অনুমতি বজায় রেখে।
        </div>
      )}

      <div className="overflow-hidden card">
        <table className="w-full text-sm">
          <thead className="bg-jomi-50 text-left text-jomi-600">
            <tr>
              <th className="p-3">ক্রম</th>
              <th className="p-3">দাগ নম্বর</th>
              <th className="p-3">জমির মালিক</th>
              <th className="p-3">ফসল / অবস্থা</th>
              <th className="p-3">ডেডলাইন</th>
              <th className="p-3">ঝুঁকি</th>
              <th className="p-3">অনুমতি</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j, i) => {
              const plot = PLOTS.find((p) => p.dag === j.dag)!;
              return (
                <tr key={j.dag} className="border-t border-jomi-100">
                  <td className="p-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-jomi-700 text-xs font-bold text-white">
                      {toBn(i + 1)}
                    </span>
                  </td>
                  <td className="p-3 font-medium text-jomi-900">
                    দাগ {toBn(j.dag)}
                    {plot.isTarget && <span className="ml-1 text-xs text-orange-700">লক্ষ্য</span>}
                    {plot.isGateway && <span className="ml-1 text-xs text-amber-700">গেটওয়ে</span>}
                  </td>
                  <td className="p-3 text-jomi-700">{plot.owner}</td>
                  <td className="p-3 text-jomi-700">{plot.crop} — {plot.statusLabel}</td>
                  <td className="p-3 text-jomi-700">{toBn(j.deadlineHours)} ঘণ্টা</td>
                  <td className="p-3">
                    <Badge tone={j.risk === "high" ? "danger" : j.risk === "medium" ? "gateway" : "jomi"}>
                      {RISK_LABEL[j.risk]}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <Badge tone={PERM_TONE[j.perm]}>{PERM_LABEL[j.perm]}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-sm text-jomi-600">
        কোনো জমির অনুমতি বাতিল হলে, আবহাওয়া বদলালে বা জমি "এখনো পাকেনি" হলে করিডোর ও ক্রম তাৎক্ষণিক পুনর্গণনা
        হবে (ReRoute) — বিল্ড পর্বে।
      </p>
    </Section>
  );
}
