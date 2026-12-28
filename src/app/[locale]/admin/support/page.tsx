import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { formatMuscat } from "@/lib/time";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") redirect(`/${locale}/auth/login`);
  const tickets = await safe(() => db.supportTicket.findMany({
    orderBy: { updatedAt: "desc" }, take: 100 }), []);
  return (<section><h1>{t(locale, "تذاكر الدعم", "Support tickets")}</h1>
    {tickets.map((tk) => (
      <article className="card" key={tk.id} style={{ marginBottom: 10 }}>
        <Link href={`/${locale}/support/${tk.id}`}><strong>{tk.subject}</strong></Link>
        <p className="muted">{tk.status} · {tk.category} · {tk.guestEmail ?? ""} · {formatMuscat(tk.updatedAt, locale)}</p>
      </article>))}
  </section>);
}
