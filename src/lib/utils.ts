export const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "offer";
}
export function formatPrice(v: number | string, currency: string, locale: "ar" | "en") {
  return new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", { style: "currency", currency }).format(Number(v));
}
export function formatSize(bytes: bigint | number | null | undefined, locale: "ar" | "en") {
  if (!bytes) return null;
  const n = Number(bytes); const units = ["B", "KB", "MB", "GB"];
  let i = 0; let v = n; while (v >= 1024 && i < 3) { v /= 1024; i++; }
  return `${v.toFixed(1)} ${units[i]}`;
}
export type Locale = "ar" | "en";
export const isLocale = (v: string): v is Locale => v === "ar" || v === "en";
export const t = (locale: Locale, ar: string, en: string) => (locale === "ar" ? ar : en);
