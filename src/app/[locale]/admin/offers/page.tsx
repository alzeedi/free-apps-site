import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import { ArchiveOfferButton, OfferAdminForm } from "@/components/AdminForms";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { formatMuscat } from "@/lib/time";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") redirect(`/${locale}/auth/login`);
  const offers = await safe(() => db.offer.findMany({ include: { platform: true },
    orderBy: { createdAt: "desc" }, take: 200 }), []);
  return (<section><h1>{t(locale, "إدارة العروض", "Manage offers")}</h1>
    <h2>{t(locale, "إضافة عرض جديد", "Add a new offer")}</h2>
    <OfferAdminForm locale={locale} />
    <h2>{t(locale, "العروض الحالية", "Current offers")}</h2>
    <table><thead><tr><th>{t(locale, "العنوان", "Title")}</th><th>{t(locale, "المنصة", "Platform")}</th>
      <th>{t(locale, "الحالة", "Status")}</th><th>{t(locale, "ينتهي", "Ends")}</th>
      <th>{t(locale, "نقرات", "Clicks")}</th><th></th></tr></thead>
      <tbody>{offers.map((o) => (<tr key={o.id}>
        <td>{locale === "ar" ? o.titleAr : o.titleEn}</td><td>{o.platform.code}</td>
        <td>{o.status}</td><td>{formatMuscat(o.freeUntil, locale)}</td><td>{o.clickCount}</td>
        <td>{o.status !== "REMOVED" && <ArchiveOfferButton id={o.id} locale={locale} />}</td>
      </tr>))}</tbody></table>
  </section>);
}
