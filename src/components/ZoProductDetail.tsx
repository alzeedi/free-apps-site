import Link from "next/link";
import { notFound } from "next/navigation";
import ZoProductCard from "./ZoProductCard";const productPath = (p: { slug: string; contentType: string }, locale: string) => `/${locale}/${p.contentType === "GAME" ? "games" : "apps"}/${p.slug}`;
import { mergedProducts } from "./ZoCatalogPage";
import { statusLabel } from "@/lib/zo-catalog";
import { isLocale, t } from "@/lib/utils";
const SITE = "https://offers.goldenzo.com";
export async function productMetadata(locale: string, slug: string) {
  const p = (await mergedProducts()).find((x) => x.slug === slug);
  if (!p || !isLocale(locale)) return {};
  const name = locale === "ar" ? p.nameAr : p.nameEn;
  const desc = locale === "ar" ? p.descriptionAr : p.descriptionEn;
  const path = productPath(p, locale);
  return { title: `${name} | Freezo Offers`, description: desc,
    alternates: { canonical: `${SITE}${path}`, languages: {
      ar: `${SITE}${productPath(p, "ar")}`, en: `${SITE}${productPath(p, "en")}` } },
    openGraph: { title: name, description: desc, url: `${SITE}${path}`, images: [p.iconUrl] } };
}
export default async function ZoProductDetail({ locale: raw, slug, type }:
  { locale: string; slug: string; type: "APP" | "GAME" }) {
  if (!isLocale(raw)) notFound();
  const locale = raw; const all = await mergedProducts();
  const p = all.find((x) => x.slug === slug && x.contentType === type);
  if (!p) notFound();
  const name = locale === "ar" ? p.nameAr : p.nameEn;
  const url = `${SITE}${productPath(p, locale)}`;
  const schema = { "@context": "https://schema.org",
    "@type": p.contentType === "GAME" ? "VideoGame" : "SoftwareApplication",
    name, description: locale === "ar" ? p.descriptionAr : p.descriptionEn, url,
    operatingSystem: "Android, Web", applicationCategory: p.contentType === "GAME" ? "Game" : "UtilitiesApplication",
    ...(p.version ? { softwareVersion: p.version } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } };
  const similar = all.filter((x) => x.contentType === p.contentType && x.slug !== p.slug).slice(0, 3);
  return (<div className="detail"><div>
    <p><Link className="muted" href={`/${locale}/${p.contentType === "GAME" ? "games" : "apps"}`}>
      {p.contentType === "GAME" ? t(locale, "ألعابنا", "Our games") : t(locale, "تطبيقاتنا", "Our apps")}</Link></p>
    <div className="detail-head">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="icon" src={p.iconUrl} alt={name} />
      <div><h1 style={{ fontSize: "clamp(26px,3.6vw,38px)", margin: "0 0 6px" }}>{name}</h1>
        <p className="muted" style={{ margin: 0 }}>{locale === "ar" ? p.taglineAr : p.taglineEn}</p>
        <p style={{ margin: "10px 0 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span className="badge">{statusLabel(p.status, locale)}</span>
          {p.version && <span className="badge plain">{t(locale, "إصدار ", "v")}{p.version}</span>}
        </p></div>
    </div>
    <section style={{ margin: "30px 0 0" }}>
      <h2>{t(locale, "عن المنتج", "About")}</h2>
      <p className="prose">{locale === "ar" ? p.descriptionAr : p.descriptionEn}</p>
      <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn ghost" href={`/${locale}/privacy`}>{t(locale, "سياسة الخصوصية", "Privacy policy")}</Link>
        <Link className="btn ghost" href={`/${locale}/terms`}>{t(locale, "شروط الاستخدام", "Terms")}</Link>
        <Link className="btn ghost" href={`/${locale}/support?app=${p.slug}`}>{t(locale, "الدعم الفني", "Support")}</Link>
        <a className="btn ghost" href={`https://wa.me/?text=${encodeURIComponent(name + " " + url)}`}
          target="_blank" rel="noopener noreferrer">{t(locale, "مشاركة", "Share")}</a>
      </p>
      <h2 style={{ marginTop: 26 }}>{t(locale, "منتجات مشابهة من منظومتنا", "Similar from our ecosystem")}</h2>
      <div className="showcase-grid">{similar.map((s) => <ZoProductCard key={s.slug} p={s} locale={locale} />)}</div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </div>
  <aside className="action-card" aria-label={t(locale, "التحميل", "Download")}>
    <span className="price-free" style={{ fontSize: 24 }}>{statusLabel(p.status, locale)}</span>
    {p.downloadLinks.length
      ? p.downloadLinks.map((l) => (
        <a key={l.url} className="btn green" href={l.url} target="_blank" rel="noopener noreferrer">
          ⬇ {locale === "ar" ? l.labelAr : l.labelEn}</a>))
      : <p className="muted">{t(locale,
          "لا رابط تحميل عام بعد — الحالة الحقيقية أعلاه، وسننشر الرابط الرسمي عند الاعتماد.",
          "No public download link yet — honest status above; the official link will appear when approved.")}</p>}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(url)}`}
      alt={t(locale, "رمز QR لصفحة المنتج", "Product page QR code")} width={160} height={160} loading="lazy" />
    <div>
      {p.version && <div className="spec-row"><span>{t(locale, "الإصدار", "Version")}</span><b>{p.version}</b></div>}
      <div className="spec-row"><span>{t(locale, "النوع", "Type")}</span>
        <b>{p.contentType === "GAME" ? t(locale, "لعبة", "Game") : t(locale, "تطبيق", "App")}</b></div>
      <div className="spec-row"><span>{t(locale, "اللغات", "Languages")}</span><b>العربية / English</b></div>
    </div>
  </aside></div>);
}
