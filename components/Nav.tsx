"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "হোম" },
  { href: "/map-intelligence", label: "ম্যাপ ইন্টেলিজেন্স" },
  { href: "/twin-map", label: "ডিজিটাল টুইন ম্যাপ" },
  { href: "/sequence", label: "ফসল কাটার ক্রম" },
  { href: "/permission", label: "অনুমতি ও ক্ষতিপূরণ" },
  { href: "/benchmark", label: "বেঞ্চমার্ক" },
  { href: "/dashboard", label: "অপারেটর ড্যাশবোর্ড" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-[500] border-b border-jomi-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-jomi-600 text-white font-bold">জ</span>
          <span className="text-lg font-bold text-jomi-800">
            JomiPass <span className="text-sm font-medium text-jomi-500">২.০</span>
          </span>
        </Link>
        <nav className="flex flex-1 flex-wrap items-center gap-1 text-sm">
          {LINKS.slice(1).map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3 py-1.5 transition ${
                  active ? "bg-jomi-100 text-jomi-800 font-medium" : "text-jomi-700 hover:bg-jomi-50"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
