import { db } from "@/lib/db";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
import { notifyUser } from "@/lib/notifications";
async function load(id: string, userId: string, isAdmin: boolean) {
  const ticket = await db.supportTicket.findUnique({
    where: { id }, include: { replies: { orderBy: { createdAt: "asc" } } } });
  if (!ticket || (!isAdmin && ticket.userId !== userId)) return null;
  return ticket;
}
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const ticket = await load((await params).id, u.id, u.role === "ADMIN");
  if (!ticket) return bad("not found", 404);
  return Response.json({ ticket });
}
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const { id } = await params;
  const ticket = await load(id, u.id, u.role === "ADMIN");
  if (!ticket) return bad("not found", 404);
  const b = await readJson(req);
  if (!b || !isStr(b.body, 1, 5000)) return bad("body required");
  const isAdmin = u.role === "ADMIN";
  const reply = await db.ticketReply.create({ data: {
    ticketId: id, authorId: u.id, isAdmin, body: b.body as string } });
  await db.supportTicket.update({ where: { id },
    data: { status: isAdmin ? "ANSWERED" : "OPEN", closedAt: null } });
  if (isAdmin && ticket.userId) {
    await notifyUser(db, { userId: ticket.userId, type: "SUPPORT_REPLY",
      titleAr: "رد على تذكرة الدعم", titleEn: "Support ticket reply",
      bodyAr: ticket.subject, bodyEn: ticket.subject,
      linkUrl: `/ar/support/${id}`, dedupeKey: `support-reply:${reply.id}` }).catch(() => {});
  }
  return Response.json({ reply }, { status: 201 });
}
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const { id } = await params;
  const ticket = await load(id, u.id, u.role === "ADMIN");
  if (!ticket) return bad("not found", 404);
  const b = await readJson(req);
  if (b?.status !== "CLOSED" && b?.status !== "OPEN") return bad("invalid status");
  await db.supportTicket.update({ where: { id }, data: {
    status: b.status, closedAt: b.status === "CLOSED" ? new Date() : null } });
  return Response.json({ ok: true });
}
