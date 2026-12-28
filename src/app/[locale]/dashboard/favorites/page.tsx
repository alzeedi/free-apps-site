import { redirect } from "next/navigation";
import OfferCard from "@/components/OfferCard";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser(); if (!user) redirect(`/${locale}/auth/login`);
  const favs = await safe(() => db.favorite.findMany({ where: { userId: user.id },
    include: { offer: { include: { platform: true } } }, orderBy: { createdAt: "desc" } }), []);
  return (<section><h1>★ {t(locale, "مفضلتي", "My favorites")}</h1>
    {favs.length ? <div className="grid">{favs.map((f) =>
      <OfferCard key={f.id} offer={f.offer} locale={locale} />)}</div>
    : <p className="muted">{t(locale, "لا مفضلة بعد — احفظ عرضًا ليصلك تنبيه قبل انتهائه.",
        "No favorites yet — save an offer to get an alert before it ends.")}</p>}
  </section>);
}
