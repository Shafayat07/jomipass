import { ReactNode } from "react";

export function PageHeader({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      {eyebrow && <div className="mb-1 text-sm font-medium text-jomi-500">{eyebrow}</div>}
      <h1 className="text-2xl font-bold text-jomi-900 sm:text-3xl">{title}</h1>
      {sub && <p className="mt-2 max-w-3xl text-jomi-700">{sub}</p>}
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-4 py-8 ${className}`}>{children}</section>;
}

/** Mandatory honesty label on every money/benchmark figure (Section 3, rule 8). */
export function DemoNote({ children = "প্রোটোটাইপ ডেমো অনুমান" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
      <span aria-hidden>ⓘ</span>
      {children}
    </span>
  );
}

export function Badge({
  children,
  tone = "jomi",
}: {
  children: ReactNode;
  tone?: "jomi" | "gateway" | "danger" | "water" | "gray";
}) {
  const tones: Record<string, string> = {
    jomi: "bg-jomi-100 text-jomi-800 ring-jomi-200",
    gateway: "bg-amber-100 text-amber-800 ring-amber-300",
    danger: "bg-orange-100 text-orange-800 ring-orange-300",
    water: "bg-sky-100 text-sky-800 ring-sky-200",
    gray: "bg-gray-100 text-gray-700 ring-gray-200",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="card p-4">
      <div className="text-sm text-jomi-600">{label}</div>
      <div className="mt-1 text-2xl font-bold text-jomi-900">{value}</div>
      {hint && <div className="mt-1 text-xs text-jomi-500">{hint}</div>}
    </div>
  );
}

export function MockTag() {
  return (
    <span className="rounded bg-gray-900/80 px-2 py-0.5 text-[11px] font-semibold text-white">
      মকআপ · রাউন্ড ১
    </span>
  );
}
