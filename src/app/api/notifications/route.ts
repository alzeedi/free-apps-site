import { db } from "@/lib/db";
import { isResponse, requireUser } from "@/lib/auth-guard";
export async function GET(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const unreadOnly = new URL(req.url).searchParams.get("unread") === "1";
  const [items, unread] = await Promise.all([
    db.notification.findMany({ where: { userId: u.id, ...(unreadOnly ? { readAt: null } : {}) },
      orderBy: { createdAt: "desc" }, take: 50 }),
    db.notification.count({ where: { userId: u.id, readAt: null } }),
  ]);
  return Response.json({ items, unread });
}
export async function PATCH() {
  const u = await requireUser(); if (isResponse(u)) return u;
  await db.notification.updateMany({ where: { userId: u.id, readAt: null },
    data: { readAt: new Date() } });
  return Response.json({ ok: true });
}
