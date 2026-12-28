import Link from "next/link";
import { notFound } from "next/navigation";
import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import EmptyState from "@/components/EmptyState";
import { listOffers, safe, type OfferRow } from "@/lib/offers";
import { PLATFORMS } from "@/lib/platforms";
import { isLocale, t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function OffersPage({ params, searchParams }:
  { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? 1) || 1);
  const result = await safe(() => listOffers({
    platform: sp.platform, type: sp.type, q: sp.q,
    minDiscount: sp.discount ? Number(sp.discount) : undefined,
    endingWithinHours: sp.ending ? Number(sp.ending) : undefined, page,
  }), { items: [] as OfferRow[], total: 0, page, perPage: 24 });
  const qs = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(Object.entries(sp).filter(([, v]) => v)), page: String(p) })}`;
  return (<section>
    <span className="eyebrow">🎁 {t(locale, "مجاني لفترة محدودة", "Free for a limited time")}</span>
    <h1>{t(locale, "كل العروض المجانية مؤقتًا", "All temporarily-free offers")}</h1>
    <div className="chips">
      <Link className={`chip${!sp.platform ? " active" : ""}`} href={`/${locale}/offers`}>
        ✦ {t(locale, "الكل", "All")}</Link>
      {PLATFORMS.map((p) => (
        <Link key={p.code} className={`chip${sp.platform === p.code ? " active" : ""}`}
          href={`/${locale}/offers?platform=${p.code}`}>
          {p.icon} {locale === "ar" ? p.nameAr.split(" — ")[0] : p.nameEn.split(" — ")[0]}
        </Link>))}
    </div>
    <OfferFilters locale={locale} current={sp} action={`/${locale}/offers`} />
    <p className="muted">{result.total} {t(locale, "عرض مجاني حي", "live free offers")}</p>
    {result.items.length
      ? <div className="grid">{result.items.map((o: OfferRow) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
      : <EmptyState locale={locale}
          title={t(locale, "لا نتائج مطابقة", "No matching results")}
          body={t(locale, "جرّب فلاتر أخرى، أو فعّل التنبيهات ليصلك الجديد في تحديث 8:00 صباحًا بتوقيت عُمان.",
            "Try other filters, or enable alerts to get new deals in the 8:00 AM Oman update.")} />}
    <p style={{ display: "flex", gap: 10, marginTop: 24 }}>
      {page > 1 && <Link className="btn ghost" href={qs(page - 1)}>{t(locale, "السابق", "Previous")}</Link>}
      {page * result.perPage < result.total &&
        <Link className="btn ghost" href={qs(page + 1)}>{t(locale, "التالي", "Next")}</Link>}
    </p>
  </section>);
}
