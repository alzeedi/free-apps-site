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
  const features = ((app.features as { ar?: string[]; en?: string[] } | null)?.[locale] ?? []);
  const links = Array.isArray(app.downloadLinks) ? (app.downloadLinks as unknown as DL[]) : [];
  const shots = Array.isArray(app.screenshots) ? (app.screenshots as unknown as string[]) : [];
  return (
    <div className="detail">
      <div>
        <p><Link className="muted" href={`/${locale}/our-apps`}>
          {t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</Link></p>
        <div className="detail-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon" src={app.iconUrl} alt={name} />
          <div>
            <h1 style={{ fontSize: "clamp(26px,3.6vw,38px)", margin: "0 0 6px" }}>{name}</h1>
            <p className="muted" style={{ margin: 0 }}>{locale === "ar" ? app.taglineAr : app.taglineEn}</p>
            <p style={{ margin: "10px 0 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="badge">{t(locale, "من تطبيقاتنا", "One of ours")}</span>
              {app.version && <span className="badge plain">{t(locale, "إصدار", "v")}{app.version}</span>}
            </p>
          </div>
        </div>
        {shots.length > 0 && (
          <section style={{ margin: "30px 0 0" }}>
            <h2>{t(locale, "لقطات", "Screenshots")}</h2>
            <div className="shots">{shots.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s} src={s} alt={name} loading="lazy" />))}</div>
          </section>
        )}
        <section style={{ margin: "30px 0 0" }}>
          <h2>{t(locale, "عن التطبيق", "About")}</h2>
          <p className="prose">{locale === "ar" ? app.descriptionAr : app.descriptionEn}</p>
          {features.length > 0 && (<>
            <h2 style={{ marginTop: 26 }}>{t(locale, "المميزات", "Features")}</h2>
            <ul className="feature-list" style={{ marginTop: 12 }}>
              {features.map((f) => <li key={f} style={{ padding: "6px 16px", fontSize: 14 }}>✓ {f}</li>)}
            </ul>
          </>)}
        </section>
      </div>
      <aside className="action-card" aria-label={t(locale, "تحميل التطبيق", "Download")}>
        <span className="price-free" style={{ fontSize: 28 }}>{t(locale, "تحميل مباشر", "Direct download")}</span>
        {links.map((l) => (
          <a key={l.url} className="btn green" href={l.url} target="_blank" rel="noopener noreferrer">
            ⬇ {(locale === "ar" ? l.labelAr : l.labelEn) || t(locale, "تحميل", "Download")}</a>
        ))}
        <Link className="btn ghost" href={`/${locale}/support?app=${app.slug}`}>
          🎫 {t(locale, "دعم هذا التطبيق", "Support for this app")}</Link>
        <div>
          {app.version && <div className="spec-row">
            <span>{t(locale, "الإصدار الحالي", "Current version")}</span><b>{app.version}</b></div>}
          <div className="spec-row"><span>{t(locale, "النوع", "Type")}</span>
            <b>{app.contentType === "GAME" ? t(locale, "لعبة", "Game") : t(locale, "تطبيق", "App")}</b></div>
          <div className="spec-row"><span>{t(locale, "التحديث", "Updates")}</span>
            <b>{t(locale, "من داخل التطبيق", "In-app")}</b></div>
        </div>
      </aside>
    </div>
  );
}
