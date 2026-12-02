import { Section, PageHeader, Badge, MockTag, DemoNote } from "@/components/ui";
import { taka, toBn } from "@/lib/bangla";
import {
  CROSS_OFFERS,
  offerTotal,
  PERMISSION_LABEL,
  GATEWAY_BENEFICIARIES,
  GATEWAY_DAG,
  byDag,
  type PermissionState,
} from "@/lib/mock-data";

const TONE: Record<PermissionState, "jomi" | "gray" | "danger"> = {
  accepted: "jomi",
  pending: "gray",
  asked: "danger",
};

export default function Permission() {
  const gatewayComp = offerTotal(CROSS_OFFERS.find((o) => o.dag === GATEWAY_DAG)!);
  return (
    <Section>
      <PageHeader
        eyebrow="FairShare"
        title="অনুমতি ও ন্যায্য ক্ষতিপূরণ"
        sub="প্রতিটি অতিক্রম করা জমির জন্য স্বচ্ছ ক্ষতিপূরণের প্রস্তাব। একাধিক কৃষক উপকৃত হলে গেটওয়ে জমির খরচ ভাগাভাগি। অনুমতি দিন / গ্রহণ করুন / প্রত্যাখ্যান করুন / আরও চাই।"
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MockTag />
        <DemoNote />
        <Badge tone="jomi">এটি একবারের ডিজিটাল অনুমতি চুক্তি — আইনি ভূমি রেকর্ড নয়</Badge>
      </div>

      {/* offers */}
      <div className="grid gap-4 md:grid-cols-3">
        {CROSS_OFFERS.map((o) => (
          <div key={o.dag} className="card p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-jomi-900">দাগ {toBn(o.dag)}</h3>
              <Badge tone={TONE[o.state]}>{PERMISSION_LABEL[o.state]}</Badge>
            </div>
            <div className="mt-1 text-sm text-jomi-600">জমির মালিক: {o.owner}</div>

            <dl className="mt-4 space-y-1.5 text-sm">
              <Row k="করিডোর আয়তন (৩.৫ মি)" v={`${toBn(o.corridorArea)} শতাংশ`} />
              <Row k="ফসলের মূল্য (বর্তমান পর্যায়)" v={taka(o.cropValue)} />
              <Row k="অসুবিধা ফি" v={taka(o.inconvenience)} />
              <div className="my-2 border-t border-jomi-100" />
              <Row k="মোট প্রস্তাব" v={<span className="font-bold text-jomi-800">{taka(offerTotal(o))}</span>} />
            </dl>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="btn-primary text-sm">গ্রহণ করুন</button>
              <button className="btn-ghost text-sm">আরও চাই</button>
              <button className="btn text-sm bg-orange-50 text-orange-700 hover:bg-orange-100 col-span-2">প্রত্যাখ্যান করুন</button>
            </div>
            <p className="mt-2 text-xs text-jomi-400">(রাউন্ড ১ — বোতাম শুধু UI)</p>
          </div>
        ))}
      </div>

      {/* gateway cost sharing */}
      <div className="mt-6 card p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="gateway">গেটওয়ে খরচ ভাগাভাগি</Badge>
          <DemoNote />
        </div>
        <h3 className="mt-2 text-lg font-semibold text-jomi-900">
          দাগ {toBn(GATEWAY_DAG)} ({byDag(GATEWAY_DAG).owner}) — মোট ক্ষতিপূরণ {taka(gatewayComp)}
        </h3>
        <p className="mt-1 text-sm text-jomi-600">
          এই গেটওয়ে জমি দিয়ে {toBn(GATEWAY_BENEFICIARIES.length)}জন কৃষক উপকৃত হন, তাই খরচ তাদের মধ্যে ভাগ করা হয়:
        </p>
        <div className="mt-4 space-y-3">
          {GATEWAY_BENEFICIARIES.map((b) => (
            <div key={b.owner}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-jomi-700">{b.owner}</span>
                <span className="font-medium text-jomi-800">
                  {toBn(Math.round(b.share * 100))}% · {taka(Math.round(gatewayComp * b.share))}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-jomi-100">
                <div className="h-full rounded-full bg-jomi-500" style={{ width: `${b.share * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-jomi-600">{k}</dt>
      <dd className="text-jomi-800">{v}</dd>
    </div>
  );
}
