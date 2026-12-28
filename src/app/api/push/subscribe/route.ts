import { db } from "@/lib/db";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
export async function POST(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req);
  const keys = (b?.keys ?? {}) as Record<string, unknown>;
  if (!b || !isStr(b.endpoint, 10, 2048) || !isStr(keys.p256dh, 10, 512) || !isStr(keys.auth, 5, 512))
    return bad("invalid subscription");
  await db.pushSubscription.upsert({
    where: { endpoint: b.endpoint as string },
    create: { userId: u.id, endpoint: b.endpoint as string,
      p256dh: keys.p256dh as string, auth: keys.auth as string,
      userAgent: req.headers.get("user-agent") },
    update: { userId: u.id, p256dh: keys.p256dh as string, auth: keys.auth as string },
  });
  return Response.json({ ok: true }, { status: 201 });
}
export async function DELETE(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req);
  if (!b || !isStr(b.endpoint, 10, 2048)) return bad("endpoint required");
  await db.pushSubscription.deleteMany({ where: { userId: u.id, endpoint: b.endpoint as string } });
  return Response.json({ ok: true });
}
