import Link from "next/link";
import { t, type Locale } from "@/lib/utils";
import type { OurAppRow } from "@/lib/offers";

interface DL { url: string; labelAr?: string; labelEn?: string }
export default function OurAppCard({ app, locale }: { app: OurAppRow; locale: Locale }) {
  const name = locale === "ar" ? app.nameAr : app.nameEn;
  const features = ((app.features as unknown as { ar?: string[]; en?: string[] } | null)?.[locale] ?? []).slice(0, 4);
  const links = Array.isArray(app.downloadLinks) ? (app.downloadLinks as unknown as DL[]) : [];
  const first = links[0];
  return (
    <article className="card">
      <div className="card-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="icon" src={app.iconUrl} alt={name} loading="lazy" />
        <div style={{ minWidth: 0 }}>
          <h3><Link href={`/${locale}/our-apps/${app.slug}`}>{name}</Link></h3>
          <div className="meta">
            <span className="badge plain">
              {app.contentType === "GAME" ? t(locale, "لعبتنا", "Our game") : t(locale, "تطبيقنا", "Our app")}
            </span>
            {app.version && <span>{t(locale, "إصدار", "v")}{app.version}</span>}
          </div>
        </div>
      </div>
      <p className="desc">{locale === "ar" ? app.taglineAr : app.taglineEn}</p>
      {features.length > 0 && (
        <ul className="feature-list">{features.map((f) => <li key={f}>{f}</li>)}</ul>
      )}
      <div className="actions" style={{ marginTop: "auto" }}>
        {first
          ? <a className="btn green" href={first.url} target="_blank" rel="noopener noreferrer">
              ⬇ {(locale === "ar" ? first.labelAr : first.labelEn) || t(locale, "تحميل مباشر", "Direct download")}
            </a>
          : <Link className="btn green" href={`/${locale}/our-apps/${app.slug}`}>
              {t(locale, "التفاصيل والتحميل", "Details & download")}</Link>}
        <Link className="btn ghost" href={`/${locale}/our-apps/${app.slug}`}>
          {t(locale, "التفاصيل", "Details")}
        </Link>
      </div>
    </article>
  );
}
