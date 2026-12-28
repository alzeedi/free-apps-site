import Link from "next/link";
import { listOurApps, safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function OurAppsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const apps = await safe(() => listOurApps(), []);
  return (<section><h1>⭐ {t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</h1>
    <p className="muted">{t(locale, "تطبيقات وألعاب صنعناها بأنفسنا — تحميل مباشر ودعم لكل تطبيق.",
      "Apps and games we built ourselves — direct downloads and per-app support.")}</p>
    {apps.length ? <div className="grid">{apps.map((a) => (
      <article className="card" key={a.id}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="icon" src={a.iconUrl} alt={locale === "ar" ? a.nameAr : a.nameEn} loading="lazy" />
        <h3><Link href={`/${locale}/our-apps/${a.slug}`}>{locale === "ar" ? a.nameAr : a.nameEn}</Link></h3>
        <p className="muted">{locale === "ar" ? a.taglineAr : a.taglineEn}
          {a.version ? ` · ${t(locale, "إصدار", "v")}${a.version}` : ""}</p>
        <Link className="btn green" href={`/${locale}/our-apps/${a.slug}`}>{t(locale, "التفاصيل والتحميل", "Details & download")}</Link>
      </article>))}</div>
    : <p className="muted">{t(locale, "قريبًا.", "Coming soon.")}</p>}
  </section>);
}
