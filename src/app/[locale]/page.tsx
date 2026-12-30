import Link from "next/link";
import { notFound } from "next/navigation";
import OfferCard, { offerBadge } from "@/components/OfferCard";
import OurAppCard from "@/components/OurAppCard";
import EmptyState from "@/components/EmptyState";
import Countdown from "@/components/Countdown";
import { listOurApps, safe, todaysOffers, urgentOffers, type OfferRow, type OurAppRow } from "@/lib/offers";
import { lastSuccessfulUpdate } from "@/lib/cron-daily";
import { db } from "@/lib/db";
import { lastUpdateStamp } from "@/lib/time";
import { PLATFORMS, platformByCode } from "@/lib/platforms";
import { formatPrice, isLocale, t } from "@/lib/utils";

export const dynamic = "force-dynamic";
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [urgent, today, ourApps, lastUpdate] = await Promise.all([
    safe(() => urgentOffers(), [] as OfferRow[]), safe(() => todaysOffers(), [] as OfferRow[]),
    safe(() => listOurApps(), [] as OurAppRow[]), safe(() => lastSuccessfulUpdate(db), null),
  ]);
  const featured = urgent[0] ?? today[0] ?? null;
  const restUrgent = featured ? urgent.filter((o: OfferRow) => o.id !== featured.id) : urgent;
  const restToday = featured ? today.filter((o: OfferRow) => o.id !== featured.id) : today;
  const liveCount = new Set([...urgent, ...today].map((o: OfferRow) => o.id)).size;
  const saved = [...urgent, ...today].reduce((s: number, o: OfferRow) => s + Number(o.originalPrice), 0);

  return (<>
    <section className="hero" style={{ marginTop: 34 }}>
      <span className="update-pill"><span className="pulse" />
        {lastUpdate ? lastUpdateStamp(lastUpdate, locale)
          : t(locale, "مُحدّث اليوم • 8:00 صباحًا بتوقيت سلطنة عُمان",
              "Updated today • 8:00 AM Oman time")}
      </span>
      <h1>{locale === "ar"
        ? <>تطبيقات وألعاب مدفوعة… <span className="grad-text">مجانية لفترة محدودة</span></>
        : <>Paid apps &amp; games… <span className="grad-text">free for a limited time</span></>}
      </h1>
      <p className="lead">{t(locale,
        "نرصد كل يوم التطبيقات والألعاب المدفوعة التي صارت مجانية على آبل وأندرويد وويندوز وماك وبلايستيشن وإكس بوكس وسويتش — بروابط المتاجر الرسمية فقط، وعدّاد حي قبل انتهاء كل عرض.",
        "Every day we track paid apps & games that went free on Apple, Android, Windows, macOS, PlayStation, Xbox and Switch — official store links only, with a live countdown on every deal.")}</p>
      <div className="chips" role="navigation" aria-label={t(locale, "فلترة حسب المنصة", "Filter by platform")}>
        <Link className="chip active" href={`/${locale}/offers`}>✦ {t(locale, "الكل", "All")}</Link>
        {PLATFORMS.map((p) => (
          <Link key={p.code} className="chip" href={`/${locale}/platforms/${p.slug}`}>
            {p.icon} {locale === "ar" ? p.nameAr.split(" — ")[0] : p.nameEn.split(" — ")[0]}
          </Link>))}
      </div>
      <div className="hero-stats">
        <div className="stat"><b>{liveCount}</b>
          <span>{t(locale, "عرض مجاني حي الآن", "live free deals now")}</span></div>
        <div className="stat"><b>{urgent.length}</b>
          <span>{t(locale, "ينتهي خلال 24 ساعة", "ending within 24h")}</span></div>
        <div className="stat"><b>{saved > 0 ? `$${saved.toFixed(0)}+` : "—"}</b>
          <span>{t(locale, "قيمة ما توفّره اليوم", "value you save today")}</span></div>
        <div className="stat"><b>8:00</b>
          <span>{t(locale, "تحديث يومي بتوقيت عُمان", "daily update, Oman time")}</span></div>
      </div>
    </section>

    {featured && (
      <section aria-label={t(locale, "أقوى عرض اليوم", "Top deal today")}>
        <div className="featured">
          <div className="featured-body">
            <span className="eyebrow">★ {t(locale, "عرض اليوم المميز", "Featured deal of the day")}</span>
            <div style={{ display: "flex", gap: 18, alignItems: "center", margin: "14px 0", flexWrap: "wrap" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="icon-lg" src={featured.iconUrl}
                alt={locale === "ar" ? featured.titleAr : featured.titleEn} />
              <div>
                <h2>{locale === "ar" ? featured.titleAr : featured.titleEn}</h2>
                <p className="muted" style={{ margin: 0 }}>
                  {platformByCode(featured.platform.code)?.icon}{" "}
                  {locale === "ar" ? featured.platform.nameAr : featured.platform.nameEn}
                  {featured.rating ? <> · <span className="stars">★ {featured.rating.toString()}</span></> : null}
                </p>
              </div>
            </div>
            <p className="muted" style={{ maxWidth: 560 }}>
              {locale === "ar" ? featured.descriptionAr : featured.descriptionEn}</p>
            <p style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <span className="price-old" style={{ fontSize: 19 }}>
                {formatPrice(featured.originalPrice.toString(), featured.currency, locale)}</span>
              <span className="arrow-ic" aria-hidden="true">➜</span>
              <span className="price-free" style={{ fontSize: 27 }}>
                {t(locale, "مجاني 100%", "100% free")}</span>
              {offerBadge(featured, locale)}
            </p>
          </div>
          <div className="featured-side">
            <span className="muted" style={{ fontWeight: 800 }}>
              ⏳ {t(locale, "الوقت المتبقي للمجانية", "Time left free")}</span>
            <Countdown until={featured.freeUntil.toISOString()} locale={locale} boxes />
            <Link className="btn green" href={`/${locale}/offers/${featured.slug}`}
              style={{ padding: 15, fontSize: 16 }}>
              ⬇ {t(locale, "حمّله مجانًا من المتجر الرسمي", "Get it free on the official store")}
            </Link>
          </div>
        </div>
      </section>
    )}

    <section>
      <div className="section-head">
        <div>
          <span className="eyebrow">🔥 {t(locale, "لا تفوّتها", "Don't miss out")}</span>
          <h2>{t(locale, "تنتهي قريبًا — أقل من 24 ساعة", "Ending soon — under 24 hours")}</h2>
        </div>
        <Link className="btn ghost small" href={`/${locale}/offers?ending=24`}>
          {t(locale, "عرض الكل", "View all")} <span className="arrow-ic">➜</span></Link>
      </div>
      {restUrgent.length
        ? <div className="grid">{restUrgent.map((o: OfferRow) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
        : <EmptyState locale={locale} />}
    </section>

    <section>
      <div className="section-head">
        <div>
          <span className="eyebrow">🆕 {t(locale, "تحديث اليوم 8:00 صباحًا", "Today's 8:00 AM update")}</span>
          <h2>{t(locale, "آخر العروض المجانية", "Latest free offers")}</h2>
        </div>
        <Link className="btn ghost small" href={`/${locale}/offers`}>
          {t(locale, "كل العروض", "All offers")} <span className="arrow-ic">➜</span></Link>
      </div>
      {restToday.length
        ? <div className="grid">{restToday.map((o: OfferRow) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
        : <EmptyState locale={locale} />}
    </section>

    <section className="showcase">
      <div className="section-head">
        <div>
          <span className="eyebrow">⭐ {t(locale, "من صناعتنا", "Built by us")}</span>
          <h2>{t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</h2>
          <p>{t(locale, "تطبيقات وألعاب صنعناها بأنفسنا — تحميل مباشر، تحديث داخل التطبيق، ودعم لكل تطبيق.",
            "Apps and games we built ourselves — direct downloads, in-app updates, per-app support.")}</p>
        </div>
        <Link className="btn ghost small" href={`/${locale}/our-apps`}>
          {t(locale, "كل تطبيقاتنا", "All our apps")} <span className="arrow-ic">➜</span></Link>
      </div>
      {ourApps.length
        ? <div className="showcase-grid">
            {ourApps.slice(0, 6).map((a: OurAppRow) => <OurAppCard key={a.id} app={a} locale={locale} />)}
          </div>
        : <EmptyState locale={locale}
            title={t(locale, "قريبًا", "Coming soon")}
            body={t(locale, "تطبيقاتنا وألعابنا تظهر هنا فور نشرها.",
              "Our apps & games will appear here as soon as they are published.")} />}
    </section>
  </>);
}
