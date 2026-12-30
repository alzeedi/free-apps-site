import { notFound } from "next/navigation";
import ZoProductList from "./ZoProductList";
import { ZO_PRODUCTS } from "@/lib/zo-catalog";
import { listOurApps, safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
/** دمج صفوف قاعدة البيانات المنشورة فوق الكتالوج (لوحة الإدارة تحدّث دون تعديل كود). */
export async function mergedProducts() {
  const rows = await safe(() => listOurApps(), []);
  const alias: Record<string, string> = { freezo: "freezo-offers", "zo-game": "zo" };
  return ZO_PRODUCTS.map((p) => {
    const row = rows.find((r: { slug: string }) => (alias[r.slug] ?? r.slug) === p.slug);
    if (!row) return p;
    const links = Array.isArray(row.downloadLinks) ? row.downloadLinks as unknown as { url: string; labelAr?: string; labelEn?: string }[] : [];
    return { ...p, version: row.version ?? p.version,
      downloadLinks: links.length ? links.map((l) => ({ url: l.url, labelAr: l.labelAr ?? "تحميل", labelEn: l.labelEn ?? "Download", kind: "db" })) : p.downloadLinks };
  });
}
export default async function ZoCatalogPage({ locale: raw, kind }:
  { locale: string; kind: "apps" | "games" | "new" | "coming-soon" }) {
  if (!isLocale(raw)) notFound();
  const locale = raw; const all = await mergedProducts();
  const products = kind === "apps" ? all.filter((p) => p.contentType === "APP")
    : kind === "games" ? all.filter((p) => p.contentType === "GAME")
    : kind === "new" ? all.filter((p) => p.isNew || p.status === "beta")
    : all.filter((p) => p.status === "development" || p.status === "soon");
  const title = kind === "apps" ? t(locale, "تطبيقاتنا", "Our apps")
    : kind === "games" ? t(locale, "ألعابنا", "Our games")
    : kind === "new" ? t(locale, "أحدث الإصدارات", "Latest releases")
    : t(locale, "قريبًا وقيد التطوير", "Coming soon & in development");
  return (<section>
    <span className="eyebrow">⭐ {t(locale, "منظومة ZO", "ZO ecosystem")}</span>
    <h1>{title}</h1>
    <p className="muted" style={{ maxWidth: 680, fontSize: 16.5 }}>
      {t(locale, "منتجات صنعناها بأنفسنا بحالتها الحقيقية وروابطها الرسمية المتحقق منها فقط.",
        "Products we built ourselves, with honest status and verified official links only.")}</p>
    <ZoProductList products={products} locale={locale} />
  </section>);
}
