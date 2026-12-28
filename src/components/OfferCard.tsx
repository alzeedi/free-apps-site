import Link from "next/link";
import Countdown from "./Countdown";
import { platformByCode } from "@/lib/platforms";
import { formatPrice, t, type Locale } from "@/lib/utils";
import type { OfferRow } from "@/lib/offers";

export default function OfferCard({ offer, locale }: { offer: OfferRow; locale: Locale }) {
  const title = locale === "ar" ? offer.titleAr : offer.titleEn;
  const platform = platformByCode(offer.platform.code);
  const hoursLeft = (offer.freeUntil.getTime() - Date.now()) / 3600e3;
  const badge = offer.status === "EXPIRED" || offer.status === "REMOVED"
    ? <span className="badge ended">{t(locale, "منتهي", "Ended")}</span>
    : hoursLeft < 24
      ? <span className="badge urgent">{t(locale, "ينتهي قريبًا!", "Ending soon!")}</span>
      : <span className="badge">{t(locale, "مجاني الآن", "Free now")}</span>;
  return (
    <article className="card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="icon" src={offer.iconUrl} alt={title} loading="lazy" />
      <h3 style={{ margin: "10px 0 4px" }}>
        <Link href={`/${locale}/offers/${offer.slug}`}>{title}</Link>
      </h3>
      <div className="muted">{platform?.icon} {locale === "ar" ? platform?.nameAr : platform?.nameEn}
        {" · "}{offer.contentType === "GAME" ? t(locale, "لعبة", "Game") : t(locale, "تطبيق", "App")}
        {offer.rating ? ` · ⭐ ${offer.rating}` : ""}</div>
      <p style={{ margin: "8px 0" }}>
        <span className="price-old">{formatPrice(offer.originalPrice.toString(), offer.currency, locale)}</span>{" "}
        <span className="price-free">{t(locale, "مجاني 0$", "Free $0")}</span>{" "}
        <span className="badge">-{offer.discountPercent}%</span>
      </p>
      {badge}{" "}
      {hoursLeft > 0 && <Countdown until={offer.freeUntil.toISOString()} locale={locale} />}
      <p><Link className="btn green" href={`/${locale}/offers/${offer.slug}`}>
        {t(locale, "التفاصيل والتحميل", "Details & download")}</Link></p>
    </article>
  );
}
