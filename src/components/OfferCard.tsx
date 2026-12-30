import Link from "next/link";
import Countdown from "./Countdown";
import FavoriteButton from "./FavoriteButton";
import { platformByCode } from "@/lib/platforms";
import { formatPrice, t, type Locale } from "@/lib/utils";
import type { OfferRow } from "@/lib/offers";

export function offerBadge(offer: OfferRow, locale: Locale) {
  const hoursLeft = (offer.freeUntil.getTime() - Date.now()) / 3600e3;
  if (offer.status === "EXPIRED" || offer.status === "REMOVED")
    return <span className="badge ended">{t(locale, "منتهي", "Ended")}</span>;
  if (hoursLeft < 24)
    return <span className="badge urgent">{t(locale, "ينتهي قريبًا", "Ending soon")}</span>;
  if (hoursLeft < 72)
    return <span className="badge soon">{t(locale, "ينتهي خلال 3 أيام", "Ends within 3 days")}</span>;
  return <span className="badge">{t(locale, "مجاني الآن", "Free now")}</span>;
}

export default function OfferCard({ offer, locale, fav }:
  { offer: OfferRow; locale: Locale; fav?: boolean }) {
  const title = locale === "ar" ? offer.titleAr : offer.titleEn;
  const desc = locale === "ar" ? offer.descriptionAr : offer.descriptionEn;
  const platform = platformByCode(offer.platform.code);
  const now = Date.now();
  const total = offer.freeUntil.getTime() - offer.discoveredAt.getTime();
  const leftPct = total > 0
    ? Math.max(3, Math.min(100, ((offer.freeUntil.getTime() - now) / total) * 100)) : 0;
  const hoursLeft = (offer.freeUntil.getTime() - now) / 3600e3;
  const barCls = hoursLeft < 24 ? "urgent" : hoursLeft < 72 ? "soon" : "";
  const active = offer.status === "ACTIVE" || offer.status === "ENDING_SOON";
  return (
    <article className="card">
      <div className="timebar" aria-hidden="true">
        <i className={barCls} style={{ width: `${active ? leftPct : 0}%` }} />
      </div>
      <div className="card-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="icon" src={offer.iconUrl} alt={title} loading="lazy" />
        <div style={{ minWidth: 0 }}>
          <h3><Link href={`/${locale}/offers/${offer.slug}`}>{title}</Link></h3>
          <div className="meta">
            <span>{platform?.icon} {locale === "ar" ? platform?.nameAr : platform?.nameEn}</span>
            <span>·</span>
            <span>{offer.contentType === "GAME" ? t(locale, "لعبة", "Game") : t(locale, "تطبيق", "App")}</span>
            {offer.rating ? <span className="stars">★ {offer.rating.toString()}</span> : null}
          </div>
        </div>
      </div>
      {desc ? <p className="desc">{desc}</p> : null}
      <div className="price-row">
        <span className="price-old">{formatPrice(offer.originalPrice.toString(), offer.currency, locale)}</span>
        <span aria-hidden="true" className="arrow-ic">➜</span>
        <span className="price-free">{active ? t(locale, "مجاني 100%", "100% free") : "—"}</span>
        <span className="badge plain">-{offer.discountPercent}%</span>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        {offerBadge(offer, locale)}
        {active && hoursLeft > 0 && <Countdown until={offer.freeUntil.toISOString()} locale={locale} />}
      </div>
      <div className="actions">
        <Link className="btn green" href={`/${locale}/offers/${offer.slug}`}>
          ⬇ {t(locale, "حمّله مجانًا", "Get it free")}
        </Link>
        <FavoriteButton offerId={offer.id} locale={locale} initial={!!fav} compact />
      </div>
    </article>
  );
}
