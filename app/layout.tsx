import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "JomiPass ২.০ — সমবায় কৃষির জন্য মৌজা ইন্টেলিজেন্স",
  description:
    "পুরোনো কাগজের মৌজা নকশাকে জীবন্ত ডিজিটাল কৃষি-নেটওয়ার্কে রূপান্তর — গেটওয়ে জমি, ফসল কাটার ক্রম ও ন্যায্য ক্ষতিপূরণ।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="mt-12 border-t border-jomi-100 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-jomi-600">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-bold text-jomi-800">JomiPass ২.০</div>
                <div>সমবায় কৃষির জন্য মৌজা ইন্টেলিজেন্স</div>
              </div>
              <div className="text-right">
                <div>Aethermind ২০২৬ — BRAC University Computer Club</div>
                <div className="text-xs text-jomi-500">
                  এটি রাউন্ড ১-এর স্ট্যাটিক মকআপ · সব সংখ্যা প্রোটোটাইপ ডেমো অনুমান · এটি আইনি ভূমি রেকর্ড নয়
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
