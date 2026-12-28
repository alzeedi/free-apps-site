import { notFound } from "next/navigation";
import Countdown from "@/components/Countdown";
import FavoriteButton from "@/components/FavoriteButton";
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
  const statusTxt = offer.status === "ACTIVE" ? t(locale, "نشط الآن", "Active now")
    : offer.status === "ENDING_SOON" ? t(locale, "ينتهي قريبًا", "Ending soon")
    : offer.status === "REMOVED" ? t(locale, "تمت إزالته / عاد مدفوعًا", "Removed / back to paid")
    : t(locale, "منتهي", "Expired");
  return (<section>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="icon" style={{ width: 96, height: 96, borderRadius: 20 }} src={offer.iconUrl} alt={title} />
    <h1>{title}</h1>
    <p className="muted">{platformByCode(offer.platform.code)?.icon}{" "}
      {locale === "ar" ? offer.platform.nameAr : offer.platform.nameEn}
      {offer.developerName ? ` · ${offer.developerName}` : ""}
      {offer.rating ? ` · ⭐ ${offer.rating} (${offer.ratingCount ?? 0})` : ""}
      {formatSize(offer.sizeBytes, locale) ? ` · ${formatSize(offer.sizeBytes, locale)}` : ""}</p>
    <p><span className="badge">{statusTxt}</span>{" "}
      <span className="price-old">{formatPrice(offer.originalPrice.toString(), offer.currency, locale)}</span>{" "}
      <span className="price-free">{active ? t(locale, "مجاني 0$", "Free $0") : "—"}</span>{" "}
      <span className="badge">-{offer.discountPercent}%</span></p>
    {active && <p>{t(locale, "المدة المتبقية للمجانية:", "Time left free:")}{" "}
      <Countdown until={offer.freeUntil.toISOString()} locale={locale} /><br />
      <span className="muted">{t(locale, "ينتهي:", "Ends:")} {formatMuscat(offer.freeUntil, locale)}{" "}
        {t(locale, "بتوقيت سلطنة عُمان", "Oman time")}</span></p>}
    <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {active && <a className="btn green" href={`/api/offers/${offer.slug}/click`} target="_blank" rel="noopener noreferrer">
        ⬇️ {t(locale, "حمّل من المتجر الرسمي", "Get it on the official store")}</a>}
      <FavoriteButton offerId={offer.id} locale={locale} initial={!!fav} />
    </p>
    <p>{locale === "ar" ? offer.descriptionAr : offer.descriptionEn}</p>
    {shots.length > 0 && <div className="shots">{shots.map((s) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img key={s} src={s} alt={title} loading="lazy" />))}</div>}
  </section>);
}
