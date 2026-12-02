import Link from "next/link";
import { Section, Badge, DemoNote, StatCard } from "@/components/ui";
import { taka, toBn } from "@/lib/bangla";
import { COST_CONVENTIONAL, COST_OPTIMIZED, GATEWAY_UNLOCKS } from "@/lib/mock-data";

const INNOVATIONS = [
  {
    tag: "MouzaVision",
    title: "ম্যাপ ইন্টেলিজেন্স",
    body:
      "স্ক্যান করা CS/RS/BS মৌজা নকশা — এবং অফিসিয়াল নকশা না থাকলে কৃষকের হাতে আঁকা স্কেচ — আধা-স্বয়ংক্রিয়ভাবে দাগ নম্বরসহ ডিজিটাল জমির পলিগনে রূপান্তর। শুধু ডিজিটাইজেশন নয়, নকশাকে একটি কার্যকর নেটওয়ার্কে পরিণত করা।",
  },
  {
    tag: "AccessGraph + HarvestMind",
    title: "গতিশীল প্রবেশযোগ্যতা",
    body:
      "একটি জমি কাটলে আরও জমিতে পৌঁছানোর পথ খুলে যায়। সিস্টেম জমিগুলোকে গ্রাফ হিসেবে মডেল করে এবং শুধু একটি পথ নয়, পুরো ফসল কাটার ক্রম অপ্টিমাইজ করে।",
  },
  {
    tag: "FairShare",
    title: "সমবায় ইন্টেলিজেন্স",
    body:
      "প্রতিটি অতিক্রম করা জমির জন্য অনুমতির অনুরোধ ও স্বচ্ছ ক্ষতিপূরণের প্রস্তাব, এবং একাধিক কৃষক উপকৃত হলে খরচ ভাগাভাগি। অনুমতি ছাড়া কখনো কোনো জমি অতিক্রম নয়।",
  },
];

export default function Landing() {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-b from-jomi-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="jomi">কৃষি · ক্যাটাগরি ২.১</Badge>
            <Badge tone="water">SDG লক্ষ্য ২.৩</Badge>
            <Badge tone="danger">জরুরি ফসল কাটা</Badge>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-snug text-jomi-900 sm:text-5xl">
            পুরোনো কাগজের মৌজা নকশাকে <span className="text-jomi-600">জীবন্ত ডিজিটাল কৃষি-নেটওয়ার্কে</span> রূপান্তর
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-jomi-700">
            বাংলাদেশে গড় জমির আয়তন আধা একরেরও কম, ছড়িয়ে-ছিটিয়ে খণ্ড খণ্ড। একজন কৃষক হারভেস্টার ভাড়া
            করেন, কিন্তু মেশিনটি তার জমিতে পৌঁছাতে পারে না — কারণ মাঝে ৩টি অন্য কৃষকের জমি। আমরা মেশিন ভাড়া
            দিই না, মালিকানায় হাত দিই না — আমরা জমিকে মেশিনের জন্য <b>প্রবেশযোগ্য</b> করি।
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/twin-map" className="btn-primary">ডিজিটাল টুইন ম্যাপ দেখুন</Link>
            <Link href="/map-intelligence" className="btn-ghost">নকশা যেভাবে পড়ি</Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <StatCard label="গেটওয়ে জমি — দাগ ১০৫" value={`${toBn(GATEWAY_UNLOCKS.length)}টি জমি খোলে`} hint="একটি জমি কাটলে যতগুলো জমিতে পৌঁছানো যায়" />
            <StatCard
              label="প্রতি বুকিং খরচ"
              value={
                <span>
                  <span className="text-jomi-400 line-through">{taka(COST_CONVENTIONAL)}</span> → {taka(COST_OPTIMIZED)}
                </span>
              }
              hint={<DemoNote />}
            />
            <StatCard label="অননুমোদিত জমি অতিক্রম" value={toBn(0)} hint="ডিজাইন অনুযায়ী সবসময় শূন্য" />
          </div>
        </div>
      </section>

      {/* STORY */}
      <Section>
        <div className="card p-6">
          <h2 className="text-xl font-bold text-jomi-900">সমস্যাটি যেভাবে শুরু হয়</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {[
              ["১", "অবরুদ্ধ জমি", "কৃষকের জমি রাস্তা থেকে বিচ্ছিন্ন — মাঝে অন্যের ৩টি জমি। হারভেস্টার ঘুরতে বা ঢুকতে পারে না।"],
              ["২", "অনানুষ্ঠানিক দরকষাকষি", "প্রতিবেশীর সাথে মুখে মুখে অনুমতি, ফসল নষ্ট, ঝগড়া — অথবা পুরো যান্ত্রিক কাটা বাদ।"],
              ["৩", "প্রচলিত সমাধান ব্যর্থ", "জমি একত্রীকরণ ও মেশিন-ভাড়া অ্যাপ আগে থেকেই আছে, কিন্তু কোনোটিই প্রবেশযোগ্যতা সমাধান করে না।"],
            ].map(([n, h, b]) => (
              <div key={n}>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-jomi-600 font-bold text-white">{n}</div>
                <h3 className="mt-3 font-semibold text-jomi-800">{h}</h3>
                <p className="mt-1 text-sm text-jomi-600">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3 INNOVATIONS */}
      <Section className="pt-0">
        <h2 className="text-xl font-bold text-jomi-900">আমাদের ৩টি উদ্ভাবন — একসাথে</h2>
        <p className="mt-1 text-jomi-600">এই তিনটি মিলেই আমাদের নতুনত্ব; আলাদা করে নয়।</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {INNOVATIONS.map((it, i) => (
            <div key={it.tag} className="card p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-jomi-100 text-sm font-bold text-jomi-700">
                  {toBn(i + 1)}
                </span>
                <span className="text-xs font-medium text-jomi-500">{it.tag}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-jomi-900">{it.title}</h3>
              <p className="mt-2 text-sm text-jomi-700">{it.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* GATEWAY METRIC */}
      <Section className="pt-0">
        <div className="card bg-jomi-900 p-6 text-white">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="gateway">নতুন মেট্রিক</Badge>
            <span className="text-sm text-jomi-100">Gateway Plot Access Value (AV)</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold">গেটওয়ে জমির মান — কোন জমি কাটলে সবচেয়ে বেশি জমি খোলে?</h2>
          <p className="mt-2 max-w-3xl text-jomi-100">
            AV<sub>i</sub> = দাগ i কাটলে/অতিক্রম করলে যেসব জমিতে পৌঁছানো যায় তাদের অর্থনৈতিক উপকারের যোগফল।
            প্রতিটি কাজের পর পুনঃগণনা হয়; দুই পথে খোলা জমি দুইবার গোনা হয় না। প্রকৃত গণনা বিল্ড পর্বে (১১–২০
            ডিসেম্বর) তৈরি হবে।
          </p>
        </div>
      </Section>

      {/* PRICING */}
      <Section className="pt-0" >
        <h2 className="text-xl font-bold text-jomi-900">মূল্য পরিকল্পনা</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <PriceCard title="কৃষক" price="বিনামূল্যে" items={["জমি যোগ করুন", "করিডোর খুঁজুন", "অনুমতি দিন / নিন", "ন্যায্য ক্ষতিপূরণ"]} />
          <PriceCard
            title="অপারেটর — প্রতি বুকিং"
            price={taka(250)}
            highlight
            items={["সফল সমন্বিত বুকিং প্রতি", "ফসল কাটার ক্রম পরিকল্পনা", "অনুমতির অবস্থা ট্র্যাকিং", "আয়ের হিসাব"]}
          />
          <PriceCard title="অপারেটর — সিজন" price={`${taka(2999)}/সিজন`} items={["পুরো সিজন আনলিমিটেড", "ড্যাশবোর্ড ও রিপোর্ট", "জরুরি মোড", "অগ্রাধিকার সহায়তা"]} />
        </div>
        <p className="mt-3 text-sm text-jomi-600">যে কৃষকের জমি অতিক্রম করা হয় তিনি ক্ষতিপূরণ পান — কখনো টাকা দেন না।</p>
      </Section>
    </>
  );
}

function PriceCard({
  title,
  price,
  items,
  highlight,
}: {
  title: string;
  price: string;
  items: string[];
  highlight?: boolean;
}) {
  return (
    <div className={`card p-5 ${highlight ? "ring-2 ring-jomi-500" : ""}`}>
      <div className="text-sm font-medium text-jomi-500">{title}</div>
      <div className="mt-1 text-2xl font-bold text-jomi-900">{price}</div>
      <ul className="mt-4 space-y-2 text-sm text-jomi-700">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2">
            <span className="mt-0.5 text-jomi-500">✓</span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
