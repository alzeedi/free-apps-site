import Link from "next/link";
import { notFound } from "next/navigation";
import { getOurApp, safe } from "@/lib/offers";
import { db } from "@/lib/db";
import { isLocale, t } from "@/lib/utils";
export const dynamic = "force-dynamic";
interface DL { url: string; labelAr?: string; labelEn?: string }
export default async function OurAppPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params; if (!isLocale(locale)) notFound();
  const app = await safe(() => getOurApp(slug), null);
  if (!app) notFound();
  safe(() => db.ourApp.update({ where: { id: app.id }, data: { viewCount: { increment: 1 } } }), null);
  const name = locale === "ar" ? app.nameAr : app.nameEn;
  const features = (app.features as { ar?: string[]; en?: string[] })?.[locale] ?? [];
  const links = Array.isArray(app.downloadLinks) ? (app.downloadLinks as unknown as DL[]) : [];
  const shots = Array.isArray(app.screenshots) ? (app.screenshots as unknown as string[]) : [];
  return (<section>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="icon" style={{ width: 96, height: 96, borderRadius: 20 }} src={app.iconUrl} alt={name} />
    <h1>{name}{app.version ? ` — ${t(locale, "إصدار", "v")}${app.version}` : ""}</h1>
    <p className="muted">{locale === "ar" ? app.taglineAr : app.taglineEn}</p>
    <p>{locale === "ar" ? app.descriptionAr : app.descriptionEn}</p>
    {features.length > 0 && <><h2>{t(locale, "المميزات", "Features")}</h2>
      <ul>{features.map((f) => <li key={f}>{f}</li>)}</ul></>}
    <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {links.map((l) => <a key={l.url} className="btn green" href={l.url} target="_blank" rel="noopener noreferrer">
        ⬇️ {(locale === "ar" ? l.labelAr : l.labelEn) || t(locale, "تحميل", "Download")}</a>)}
      <Link className="btn ghost" href={`/${locale}/support?app=${app.slug}`}>
        {t(locale, "دعم هذا التطبيق", "Support for this app")}</Link>
    </p>
    {shots.length > 0 && <div className="shots">{shots.map((s) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img key={s} src={s} alt={name} loading="lazy" />))}</div>}
  </section>);
}
