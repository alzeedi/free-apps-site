import Link from "next/link";
import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import { listOffers, safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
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
  }), { items: [], total: 0, page, perPage: 24 });
  const qs = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(Object.entries(sp).filter(([, v]) => v)), page: String(p) })}`;
  return (<section>
    <h1>{t(locale, "كل العروض المجانية مؤقتًا", "All temporarily-free offers")}</h1>
    <OfferFilters locale={locale} current={sp} action={`/${locale}/offers`} />
    <p className="muted">{result.total} {t(locale, "عرض", "offers")}</p>
    {result.items.length
      ? <div className="grid">{result.items.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
      : <p className="muted">{t(locale, "لا نتائج مطابقة — جرّب فلاتر أخرى.", "No matching results — try other filters.")}</p>}
    <p style={{ display: "flex", gap: 10 }}>
      {page > 1 && <Link className="btn ghost" href={qs(page - 1)}>{t(locale, "السابق", "Previous")}</Link>}
      {page * result.perPage < result.total && <Link className="btn ghost" href={qs(page + 1)}>{t(locale, "التالي", "Next")}</Link>}
    </p>
  </section>);
}
