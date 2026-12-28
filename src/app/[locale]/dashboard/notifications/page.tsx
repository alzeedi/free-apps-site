import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { formatMuscat } from "@/lib/time";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
import MarkRead from "@/components/MarkRead";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser(); if (!user) redirect(`/${locale}/auth/login`);
  const items = await safe(() => db.notification.findMany({ where: { userId: user.id },
    orderBy: { createdAt: "desc" }, take: 50 }), []);
  return (<section><h1>🔔 {t(locale, "إشعاراتي", "My notifications")}</h1>
    <MarkRead locale={locale} />
    {items.length ? items.map((n) => (
      <article className="card" key={n.id} style={{ marginBottom: 10, opacity: n.readAt ? 0.75 : 1 }}>
        <strong>{locale === "ar" ? n.titleAr : n.titleEn}</strong>
        <p>{locale === "ar" ? n.bodyAr : n.bodyEn}</p>
        <p className="muted">{formatMuscat(n.createdAt, locale)}</p>
        {n.linkUrl && <Link className="btn ghost" href={n.linkUrl}>{t(locale, "فتح", "Open")}</Link>}
      </article>))
    : <p className="muted">{t(locale, "لا إشعارات بعد.", "No notifications yet.")}</p>}
  </section>);
}
