import { notFound } from "next/navigation";
import OurAppCard from "@/components/OurAppCard";
import EmptyState from "@/components/EmptyState";
import { listOurApps, safe, type OurAppRow } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function OurAppsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const apps = await safe(() => listOurApps(), [] as OurAppRow[]);
  return (<section>
    <span className="eyebrow">⭐ {t(locale, "من صناعتنا", "Built by us")}</span>
    <h1>{t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</h1>
    <p className="muted" style={{ maxWidth: 680, fontSize: 16.5 }}>
      {t(locale, "تطبيقات وألعاب صنعناها بأنفسنا — تحميل مباشر برابط الإصدار، تحديث من داخل التطبيق، ودعم فني لكل تطبيق.",
        "Apps and games we built ourselves — direct versioned downloads, in-app updates, and per-app support.")}</p>
    <div className="showcase" style={{ marginTop: 26 }}>
      {apps.length
        ? <div className="showcase-grid">{apps.map((a: OurAppRow) => <OurAppCard key={a.id} app={a} locale={locale} />)}</div>
        : <EmptyState locale={locale} title={t(locale, "قريبًا", "Coming soon")} />}
    </div>
  </section>);
}
