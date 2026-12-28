import { redirect } from "next/navigation";
import TicketReplyForm from "@/components/TicketReplyForm";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { formatMuscat } from "@/lib/time";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string; ticketId: string }> }) {
  const { locale, ticketId } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser(); if (!user) redirect(`/${locale}/auth/login`);
  const ticket = await safe(() => db.supportTicket.findUnique({ where: { id: ticketId },
    include: { replies: { orderBy: { createdAt: "asc" } } } }), null);
  if (!ticket || (user.role !== "ADMIN" && ticket.userId !== user.id)) notFound();
  return (<section><h1>{ticket.subject}</h1>
    <p className="muted">{ticket.status} · {ticket.category}</p>
    {ticket.replies.map((r) => (
      <article className="card" key={r.id} style={{ marginBottom: 10 }}>
        <strong>{r.isAdmin ? t(locale, "الإدارة", "Admin") : t(locale, "أنت", "You")}</strong>
        <span className="muted"> · {formatMuscat(r.createdAt, locale)}</span>
        <p style={{ whiteSpace: "pre-wrap" }}>{r.body}</p>
      </article>))}
    <TicketReplyForm locale={locale} ticketId={ticket.id} />
  </section>);
}
