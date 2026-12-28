import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, isEmail, isStr, readJson } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export async function GET() {
  const u = await requireUser(); if (isResponse(u)) return u;
  const items = await db.supportTicket.findMany({
    where: u.role === "ADMIN" ? {} : { userId: u.id },
    include: { replies: { orderBy: { createdAt: "asc" } } },
    orderBy: { updatedAt: "desc" }, take: 100 });
  return Response.json({ items });
}
export async function POST(req: Request) {
  if (!rateLimit(`ticket:${clientIp(req)}`, 5, 3600e3)) return bad("too many requests", 429);
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (!isStr(b.subject, 3, 160) || !isStr(b.body, 5, 5000)) return bad("subject and body required");
  // Honeypot ضد السبام: حقل مخفي يملؤه البوت فقط.
  if (isStr(b.website, 1, 200)) return Response.json({ ok: true }, { status: 201 });
  const u = await currentUser();
  if (!u && !isEmail(b.guestEmail)) return bad("email required for guests");
  const ticket = await db.supportTicket.create({ data: {
    userId: u?.id ?? null,
    guestEmail: u ? null : (b.guestEmail as string).toLowerCase(),
    subject: b.subject as string,
    category: isStr(b.category, 1, 32) ? b.category : "general",
    relatedOurAppSlug: isStr(b.relatedOurAppSlug, 1, 80) ? b.relatedOurAppSlug : null,
    replies: { create: { authorId: u?.id ?? null, isAdmin: false, body: b.body as string } },
  }});
  return Response.json({ ticket }, { status: 201 });
}
