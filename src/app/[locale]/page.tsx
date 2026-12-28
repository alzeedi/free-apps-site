import Link from "next/link";
import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import { listOurApps, safe, todaysOffers, urgentOffers } from "@/lib/offers";
import { lastSuccessfulUpdate } from "@/lib/cron-daily";
import { db } from "@/lib/db";
import { lastUpdateStamp } from "@/lib/time";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [urgent, today, ourApps, lastUpdate] = await Promise.all([
    safe(() => urgentOffers(), []), safe(() => todaysOffers(), []),
    safe(() => listOurApps(), []), safe(() => lastSuccessfulUpdate(db), null),
  ]);
  const empty = <p className="muted">{t(locale,
    "لا عروض هنا بعد — التحديث اليومي 8:00 صباحًا بتوقيت عُمان، فعّل الإشعارات ليصلك الجديد.",
    "No offers here yet — daily update at 8:00 AM Oman time. Enable notifications to get new ones.")}</p>;
  return (<>
    <section>
      <h1>{t(locale, "تطبيقات وألعاب مدفوعة… مجانية لفترة محدودة 🎁", "Paid apps & games… free for a limited time 🎁")}</h1>
      <p className="stamp">{lastUpdate
        ? lastUpdateStamp(lastUpdate, locale)
        : t(locale, "التحديث اليومي: كل يوم 8:00 صباحًا بتوقيت سلطنة عُمان", "Daily update: every day 8:00 AM Oman time")}</p>
      <OfferFilters locale={locale} current={{}} action={`/${locale}/offers`} />
    </section>
    <section>
      <h2>🔥 {t(locale, "تنتهي قريبًا — أقل من 24 ساعة", "Ending soon — under 24 hours")}</h2>
      {urgent.length ? <div className="grid">{urgent.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div> : empty}
    </section>
    <section>
      <h2>🆕 {t(locale, "آخر العروض — تحديث اليوم 8:00 صباحًا", "Latest offers — today's 8:00 AM update")}</h2>
      {today.length ? <div className="grid">{today.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div> : empty}
      <p><Link className="btn ghost" href={`/${locale}/offers`}>{t(locale, "كل العروض", "All offers")}</Link></p>
    </section>
    <section>
      <h2>⭐ {t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</h2>
      {ourApps.length ? <div className="grid">{ourApps.slice(0, 8).map((a) => (
        <article className="card" key={a.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon" src={a.iconUrl} alt={locale === "ar" ? a.nameAr : a.nameEn} loading="lazy" />
          <h3><Link href={`/${locale}/our-apps/${a.slug}`}>{locale === "ar" ? a.nameAr : a.nameEn}</Link></h3>
          <p className="muted">{locale === "ar" ? a.taglineAr : a.taglineEn}</p>
        </article>))}</div> : empty}
    </section>
  </>);
}
