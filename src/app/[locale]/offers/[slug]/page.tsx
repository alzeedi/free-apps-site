import Link from "next/link";
import { notFound } from "next/navigation";
import Countdown from "@/components/Countdown";
import FavoriteButton from "@/components/FavoriteButton";
import { offerBadge } from "@/components/OfferCard";
import { getOffer, safe } from "@/lib/offers";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { platformByCode } from "@/lib/platforms";
import { formatMuscat } from "@/lib/time";
import { formatPrice, formatSize, isLocale, t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function OfferPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params; if (!isLocale(locale)) notFound();
  const offer = await safe(() => getOffer(slug), null);
  if (!offer) notFound();
  const user = await currentUser();
  const fav = user ? await safe(() => db.favorite.findUnique({
    where: { userId_offerId: { userId: user.id, offerId: offer.id } } }), null) : null;
  safe(() => db.offer.update({ where: { id: offer.id }, data: { viewCount: { increment: 1 } } }), null);
  const title = locale === "ar" ? offer.titleAr : offer.titleEn;
  const shots = Array.isArray(offer.screenshots) ? (offer.screenshots as string[]) : [];
  const active = offer.status === "ACTIVE" || offer.status === "ENDING_SOON";
  const size = formatSize(offer.sizeBytes, locale);
  return (
    <div className="detail">
      <div>
        <p><Link className="muted" href={`/${locale}/offers`}>
          <span className="arrow-ic" style={{ display: "inline-block", transform: locale === "ar" ? "none" : "scaleX(-1)" }}>➜</span>{" "}
          {t(locale, "كل العروض", "All offers")}</Link></p>
        <div className="detail-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon" src={offer.iconUrl} alt={title} />
          <div>
            <h1 style={{ fontSize: "clamp(26px,3.6vw,38px)", margin: "0 0 6px" }}>{title}</h1>
            <p className="muted" style={{ margin: 0 }}>
              {platformByCode(offer.platform.code)?.icon}{" "}
              {locale === "ar" ? offer.platform.nameAr : offer.platform.nameEn}
              {offer.developerName ? ` · ${offer.developerName}` : ""}
              {offer.rating ? <> · <span className="stars">★ {offer.rating.toString()}</span> ({offer.ratingCount ?? 0})</> : null}
            </p>
            <p style={{ margin: "10px 0 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
              {offerBadge(offer, locale)}
              <span className="badge plain">
                {offer.contentType === "GAME" ? t(locale, "لعبة", "Game") : t(locale, "تطبيق", "App")}</span>
              <span className="badge plain">-{offer.discountPercent}%</span>
            </p>
          </div>
        </div>
        {shots.length > 0 && (
          <section style={{ margin: "30px 0 0" }}>
            <h2>{t(locale, "لقطات من التطبيق", "Screenshots")}</h2>
            <div className="shots">{shots.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s} src={s} alt={title} loading="lazy" />))}</div>
          </section>
        )}
        <section style={{ margin: "30px 0 0" }}>
          <h2>{t(locale, "عن هذا العرض", "About this deal")}</h2>
          <p className="prose">{locale === "ar" ? offer.descriptionAr : offer.descriptionEn}</p>
        </section>
      </div>
      <aside className="action-card" aria-label={t(locale, "تحميل العرض", "Get this deal")}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span className="price-old" style={{ fontSize: 18 }}>
            {formatPrice(offer.originalPrice.toString(), offer.currency, locale)}</span>
          <span className="arrow-ic" aria-hidden="true">➜</span>
          <span className="price-free" style={{ fontSize: 30 }}>
            {active ? t(locale, "مجاني 100%", "100% free") : "—"}</span>
        </div>
        {active ? (
          <>
            <span className="muted" style={{ fontWeight: 800 }}>
              ⏳ {t(locale, "المدة المتبقية للمجانية", "Time left free")}</span>
            <Countdown until={offer.freeUntil.toISOString()} locale={locale} boxes />
            <a className="btn green" href={`/api/offers/${offer.slug}/click`}
              target="_blank" rel="noopener noreferrer" style={{ fontSize: 16 }}>
              ⬇ {t(locale, "حمّل من المتجر الرسمي", "Get it on the official store")}</a>
          </>
        ) : (
          <p className="muted" style={{ margin: 0 }}>
            {t(locale, "انتهى هذا العرض أو عاد مدفوعًا — فعّل التنبيهات ليصلك مثله في التحديث القادم.",
              "This deal ended or went back to paid — enable alerts to catch the next one.")}</p>
        )}
        <FavoriteButton offerId={offer.id} locale={locale} initial={!!fav} />
        <div>
          <div className="spec-row"><span>{t(locale, "الحالة", "Status")}</span>
            <b>{active ? t(locale, "نشط الآن", "Active now") : t(locale, "منتهي / مُزال", "Ended / removed")}</b></div>
          <div className="spec-row"><span>{t(locale, "ينتهي", "Ends")}</span>
            <b>{formatMuscat(offer.freeUntil, locale)} {t(locale, "بتوقيت عُمان", "Oman")}</b></div>
          <div className="spec-row"><span>{t(locale, "المنصة", "Platform")}</span>
            <b>{locale === "ar" ? offer.platform.nameAr : offer.platform.nameEn}</b></div>
          {size && <div className="spec-row"><span>{t(locale, "حجم التحميل", "Download size")}</span><b>{size}</b></div>}
          {offer.rating ? <div className="spec-row"><span>{t(locale, "التقييم", "Rating")}</span>
            <b>★ {offer.rating.toString()} ({offer.ratingCount ?? 0})</b></div> : null}
        </div>
        <p className="faint" style={{ fontSize: 13, margin: 0 }}>
          {t(locale, "الرابط يوجّهك للمتجر الرسمي فقط. تأكد أن السعر مجاني قبل إتمام الشراء داخل المتجر.",
            "This link goes to the official store only. Confirm the price shows free before completing checkout there.")}</p>
      </aside>
    </div>
  );
}
