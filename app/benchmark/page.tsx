import { Section, PageHeader, Badge, MockTag, DemoNote } from "@/components/ui";
import { taka, toBn } from "@/lib/bangla";
import { BENCHMARK } from "@/lib/mock-data";

const METRICS: { key: keyof (typeof BENCHMARK)[number]; label: string; fmt?: (v: number) => string }[] = [
  { key: "reached", label: "খামারে পৌঁছানো %", fmt: (v) => `${toBn(v)}%` },
  { key: "cost", label: "মোট খরচ", fmt: (v) => taka(v) },
  { key: "deadlines", label: "ডেডলাইন পূরণ %", fmt: (v) => `${toBn(v)}%` },
  { key: "unlocked", label: "করিডোর খুলেছে", fmt: (v) => toBn(v) },
  { key: "unauthorized", label: "অননুমোদিত অতিক্রম", fmt: (v) => toBn(v) },
  { key: "ms", label: "সময় (মিলিসেকেন্ড)", fmt: (v) => toBn(v) },
];

export default function Benchmark() {
  return (
    <Section>
      <PageHeader
        eyebrow="প্রমাণ · এআই ইন্টিগ্রেশন"
        title="বেঞ্চমার্ক — ৫টি অ্যালগরিদম, একই দৃশ্যপট"
        sub="একই সিমুলেটেড দৃশ্যপটে একই অনুমতি ও নিরাপত্তা শর্তে ৪টি বেসলাইনের সাথে JomiPass-এর তুলনা। অননুমোদিত জমি অতিক্রম আমাদের ক্ষেত্রে সবসময় শূন্য।"
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MockTag />
        <DemoNote>সিন্থেটিক ফলাফল · বাস্তব সাশ্রয় নয়</DemoNote>
      </div>

      <div className="overflow-x-auto card">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-jomi-50 text-left text-jomi-600">
            <tr>
              <th className="p-3">অ্যালগরিদম</th>
              {METRICS.map((m) => (
                <th key={m.key} className="p-3 whitespace-nowrap">{m.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BENCHMARK.map((row) => (
              <tr key={row.name} className={`border-t border-jomi-100 ${row.ours ? "bg-jomi-50" : ""}`}>
                <td className="p-3 font-medium text-jomi-900">
                  {row.name}
                  {row.ours && <Badge tone="jomi">আমাদের</Badge>}
                </td>
                {METRICS.map((m) => {
                  const v = row[m.key] as number;
                  const isUnauth = m.key === "unauthorized";
                  return (
                    <td
                      key={m.key}
                      className={`p-3 ${
                        isUnauth
                          ? v === 0
                            ? "font-bold text-jomi-700"
                            : "text-orange-700"
                          : row.ours
                          ? "font-semibold text-jomi-800"
                          : "text-jomi-700"
                      }`}
                    >
                      {m.fmt ? m.fmt(v) : toBn(v)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card p-4">
          <h3 className="font-semibold text-jomi-900">কেন এটি "বেসিক র‍্যাপার" নয়</h3>
          <p className="mt-1 text-sm text-jomi-600">
            আমাদের মূল বুদ্ধিমত্তা নিজস্ব — OpenCV এক্সট্রাকশন, গ্রাফ নির্মাণ, খরচ-ভিত্তিক সার্চ ও ক্রম
            অপ্টিমাইজেশন, ক্ষতিপূরণ ইঞ্জিন। কোনো LLM মূল ইঞ্জিন নয়।
          </p>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold text-jomi-900">সত্যতা নোট</h3>
          <p className="mt-1 text-sm text-jomi-600">
            এই ফলাফল সিন্থেটিক দৃশ্যপটে সিমুলেটেড অনুমানের অধীনে কর্মক্ষমতা দেখায় — বাস্তব মাঠের মাপা সাশ্রয়
            নয়। ডেক, README ও ডেমোতে এটি স্পষ্ট বলা থাকে।
          </p>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold text-jomi-900">মাপকাঠি</h3>
          <p className="mt-1 text-sm text-jomi-600">
            এক্সট্রাকশন নির্ভুলতা (পলিগন IoU + দাগ শনাক্তকরণ) Dataset A/C-তে মাপা হবে; অ্যালগরিদম Dataset B-তে।
          </p>
        </div>
      </div>
    </Section>
  );
}
