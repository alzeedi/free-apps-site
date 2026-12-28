import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { formatMuscat } from "@/lib/time";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser(); if (!user) redirect(`/${locale}/auth/login`);
  const tickets = await safe(() => db.supportTicket.findMany({ where: { userId: user.id },
    orderBy: { updatedAt: "desc" } }), []);
  return (<section><h1>🎫 {t(locale, "تذاكر الدعم", "Support tickets")}</h1>
    <p><Link className="btn" href={`/${locale}/support`}>{t(locale, "تذكرة جديدة", "New ticket")}</Link></p>
    {tickets.map((tk) => (
      <article className="card" key={tk.id} style={{ marginBottom: 10 }}>
        <Link href={`/${locale}/support/${tk.id}`}><strong>{tk.subject}</strong></Link>
        <p className="muted">{tk.status} · {formatMuscat(tk.updatedAt, locale)}</p>
      </article>))}
  </section>);
}
