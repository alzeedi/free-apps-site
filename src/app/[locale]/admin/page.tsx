import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user) redirect(`/${locale}/auth/login`);
  if (user.role !== "ADMIN") redirect(`/${locale}/dashboard`);
  const [users, active, total, apps, tickets, clicks] = await Promise.all([
    safe(() => db.user.count(), 0),
    safe(() => db.offer.count({ where: { status: { in: ["ACTIVE","ENDING_SOON"] } } }), 0),
    safe(() => db.offer.count(), 0),
    safe(() => db.ourApp.count({ where: { isPublished: true } }), 0),
    safe(() => db.supportTicket.count({ where: { status: { in: ["OPEN","ANSWERED"] } } }), 0),
    safe(async () => (await db.offer.aggregate({ _sum: { clickCount: true } }))._sum.clickCount ?? 0, 0),
  ]);
  const cards = [
    [t(locale, "الأعضاء", "Members"), users], [t(locale, "عروض نشطة", "Active offers"), active],
    [t(locale, "كل العروض", "All offers"), total], [t(locale, "تطبيقاتنا", "Our apps"), apps],
    [t(locale, "تذاكر مفتوحة", "Open tickets"), tickets], [t(locale, "نقرات المتاجر", "Store clicks"), clicks],
  ];
  return (<section><h1>{t(locale, "لوحة الإدارة", "Admin dashboard")}</h1>
    <div className="grid">{cards.map(([label, v]) => (
      <article className="card" key={String(label)}><div className="muted">{label}</div>
        <div style={{ fontSize: 32, fontWeight: 800 }}>{v}</div></article>))}</div>
    <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Link className="btn" href={`/${locale}/admin/offers`}>{t(locale, "إدارة العروض", "Manage offers")}</Link>
      <Link className="btn" href={`/${locale}/admin/our-apps`}>{t(locale, "تطبيقاتنا", "Our apps")}</Link>
      <Link className="btn" href={`/${locale}/admin/users`}>{t(locale, "الأعضاء", "Members")}</Link>
      <Link className="btn" href={`/${locale}/admin/support`}>{t(locale, "تذاكر الدعم", "Support")}</Link>
      <Link className="btn" href={`/${locale}/admin/broadcasts`}>{t(locale, "إشعار جماعي + تحديث يدوي", "Broadcast + manual update")}</Link>
    </p></section>);
}
