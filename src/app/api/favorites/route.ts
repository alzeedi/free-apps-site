import { db } from "@/lib/db";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
export async function GET() {
  const u = await requireUser(); if (isResponse(u)) return u;
  const items = await db.favorite.findMany({ where: { userId: u.id },
    include: { offer: { include: { platform: true } } }, orderBy: { createdAt: "desc" } });
  return Response.json({ items });
}
export async function POST(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req);
  if (!b || !isStr(b.offerId, 1, 64)) return bad("offerId required");
  const offer = await db.offer.findUnique({ where: { id: b.offerId as string } });
  if (!offer) return bad("offer not found", 404);
  await db.favorite.upsert({
    where: { userId_offerId: { userId: u.id, offerId: offer.id } },
    create: { userId: u.id, offerId: offer.id }, update: {} });
  return Response.json({ ok: true }, { status: 201 });
}
export async function DELETE(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req);
  if (!b || !isStr(b.offerId, 1, 64)) return bad("offerId required");
  await db.favorite.deleteMany({ where: { userId: u.id, offerId: b.offerId as string } });
  return Response.json({ ok: true });
}
