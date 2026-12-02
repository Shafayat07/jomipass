import { Section, PageHeader, Badge, MockTag, DemoNote, StatCard } from "@/components/ui";
import { taka, toBn } from "@/lib/bangla";
import { OPERATOR, PLOTS } from "@/lib/mock-data";

const JOBS = [
  { dag: 105, status: "সম্পন্ন", pay: 250, comp: 690 },
  { dag: 152, status: "চলমান", pay: 250, comp: 620 },
  { dag: 221, status: "নির্ধারিত", pay: 250, comp: 0 },
  { dag: 112, status: "সম্পন্ন", pay: 250, comp: 540 },
];

export default function Dashboard() {
  return (
    <Section>
      <PageHeader
        eyebrow="অপারেটর ড্যাশবোর্ড"
        title={OPERATOR.name}
        sub="কাজ, ক্রম পরিকল্পনা, অনুমতির অবস্থা, পরিশোধিত ক্ষতিপূরণ ও আয়। অপারেটর প্রতি সফল সমন্বিত বুকিংয়ে ৳২৫০, অথবা সিজন ৳২,৯৯৯। কৃষক বিনামূল্যে।"
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MockTag />
        <DemoNote />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="এই সিজনের কাজ" value={`${toBn(OPERATOR.seasonJobs)}টি`} />
        <StatCard label="সাশ্রয় হওয়া সময়" value={`${toBn(OPERATOR.hoursSaved)} ঘণ্টা`} />
        <StatCard label="পরিশোধিত ক্ষতিপূরণ" value={taka(OPERATOR.compensationPaid)} hint={<DemoNote />} />
        <StatCard label="মোট আয়" value={taka(OPERATOR.earnings)} hint={<DemoNote />} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden card">
          <div className="border-b border-jomi-100 p-4 font-semibold text-jomi-900">সাম্প্রতিক কাজ</div>
          <table className="w-full text-sm">
            <thead className="bg-jomi-50 text-left text-jomi-600">
              <tr>
                <th className="p-3">দাগ</th>
                <th className="p-3">মালিক</th>
                <th className="p-3">অবস্থা</th>
                <th className="p-3">বুকিং ফি</th>
                <th className="p-3">ক্ষতিপূরণ</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((j) => {
                const plot = PLOTS.find((p) => p.dag === j.dag)!;
                return (
                  <tr key={j.dag} className="border-t border-jomi-100">
                    <td className="p-3 font-medium text-jomi-900">দাগ {toBn(j.dag)}</td>
                    <td className="p-3 text-jomi-700">{plot.owner}</td>
                    <td className="p-3">
                      <Badge tone={j.status === "সম্পন্ন" ? "jomi" : j.status === "চলমান" ? "gateway" : "gray"}>
                        {j.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-jomi-700">{taka(j.pay)}</td>
                    <td className="p-3 text-jomi-700">{j.comp ? taka(j.comp) : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-jomi-900">মূল্য পরিকল্পনা</h3>
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-jomi-50 p-3">
                <span className="text-sm text-jomi-700">প্রতি সফল বুকিং</span>
                <span className="font-bold text-jomi-900">{taka(OPERATOR.perBooking)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-jomi-50 p-3">
                <span className="text-sm text-jomi-700">সিজন প্যাকেজ</span>
                <span className="font-bold text-jomi-900">{taka(OPERATOR.seasonPlan)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white p-3 ring-1 ring-jomi-200">
                <span className="text-sm text-jomi-700">কৃষক</span>
                <span className="font-bold text-jomi-700">বিনামূল্যে</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-jomi-500">
              যে কৃষকের জমি অতিক্রম করা হয় তিনি ক্ষতিপূরণ পান — কখনো টাকা দেন না।
            </p>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-jomi-900">ইউনিট ইকোনমিক্স (অনুমান)</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-jomi-700">
              <li className="flex justify-between"><span>প্রতি বুকিং রাজস্ব</span><span>{taka(250)}</span></li>
              <li className="flex justify-between"><span>সিজনে গড় বুকিং</span><span>{toBn(42)}টি</span></li>
              <li className="flex justify-between border-t border-jomi-100 pt-1.5 font-medium">
                <span>অপারেটর-প্রতি সিজন রাজস্ব</span><span>{taka(250 * 42)}</span>
              </li>
            </ul>
            <div className="mt-2"><DemoNote /></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
