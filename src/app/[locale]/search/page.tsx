import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import { listOffers, safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function SearchPage({ params, searchParams }:
  { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const result = sp.q ? await safe(() => listOffers({ q: sp.q, platform: sp.platform, type: sp.type }),
    { items: [], total: 0, page: 1, perPage: 24 }) : null;
  return (<section><h1>{t(locale, "بحث متقدم", "Advanced search")}</h1>
    <OfferFilters locale={locale} current={sp} action={`/${locale}/search`} />
    {result && (result.items.length
      ? <div className="grid">{result.items.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
      : <p className="muted">{t(locale, "لا نتائج.", "No results.")}</p>)}
  </section>);
}
