// Bangla numeral + formatting helpers.
// Every number shown to the user MUST pass through these (Language Rule, Section 2).

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Convert any Latin-digit string/number to Bangla numerals. */
export function toBn(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** Group a number with thousands separators, then Banglaify. e.g. 3500 -> "৩,৫০০" */
export function bnNumber(value: number): string {
  return toBn(value.toLocaleString("en-US"));
}

/** Taka amount in Bangla. e.g. 3500 -> "৳৩,৫০০" */
export function taka(value: number): string {
  return "৳" + bnNumber(value);
}

/** Bangla date, e.g. new Date(2026,11,21) -> "২১ ডিসেম্বর ২০২৬" */
const BN_MONTHS = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];
export function bnDate(d: Date): string {
  return `${toBn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${toBn(d.getFullYear())}`;
}
