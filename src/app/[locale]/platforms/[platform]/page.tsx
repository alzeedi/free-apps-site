import OfferCard from "@/components/OfferCard";
import OfferFilters from "@/components/OfferFilters";
import { listOffers, safe } from "@/lib/offers";
import { platformBySlug } from "@/lib/platforms";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function PlatformPage({ params, searchParams }:
  { params: Promise<{ locale: string; platform: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { locale, platform } = await params; if (!isLocale(locale)) notFound();
  const p = platformBySlug(platform); if (!p) notFound();
  const sp = await searchParams;
  const result = await safe(() => listOffers({ platform: p.code, type: sp.type, q: sp.q,
    minDiscount: sp.discount ? Number(sp.discount) : undefined,
    endingWithinHours: sp.ending ? Number(sp.ending) : undefined }),
    { items: [], total: 0, page: 1, perPage: 24 });
  return (<section>
    <h1>{p.icon} {locale === "ar" ? p.nameAr : p.nameEn}</h1>
    <OfferFilters locale={locale} current={{ ...sp, platform: p.code }} action={`/${locale}/platforms/${p.slug}`} />
    {result.items.length
      ? <div className="grid">{result.items.map((o) => <OfferCard key={o.id} offer={o} locale={locale} />)}</div>
      : <p className="muted">{t(locale, "لا عروض نشطة لهذه المنصة الآن — راجع تحديث 8:00 صباحًا.", "No active offers for this platform now — check the 8:00 AM update.")}</p>}
  </section>);
}
