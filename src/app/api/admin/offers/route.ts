import { db } from "@/lib/db";
import { isResponse, requireAdmin } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
import { upsertOffer, validateOfferInput } from "@/lib/admin-offers";
export async function GET() {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const items = await db.offer.findMany({ include: { platform: true },
    orderBy: { createdAt: "desc" }, take: 200 });
  return Response.json({ items: items.map((o) => ({ ...o,
    originalPrice: o.originalPrice.toString(), rating: o.rating?.toString() ?? null,
    sizeBytes: o.sizeBytes?.toString() ?? null })) });
}
export async function POST(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b) return bad("invalid json");
  const err = validateOfferInput(b); if (err) return bad(err);
  try { return Response.json({ offer: await upsertOffer(b, u.id) }, { status: 201 }); }
  catch (e) { return bad(e instanceof Error ? e.message : "failed", 409); }
}
export async function PUT(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b || !isStr(b.id, 1, 64)) return bad("id required");
  const err = validateOfferInput(b); if (err) return bad(err);
  try { return Response.json({ offer: await upsertOffer(b, u.id, b.id as string) }); }
  catch (e) { return bad(e instanceof Error ? e.message : "failed", 409); }
}
// أرشفة: REMOVED لا حذف نهائي — يبقى السجل والمفضلة والإشعارات مفهومة.
export async function DELETE(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b || !isStr(b.id, 1, 64)) return bad("id required");
  await db.offer.update({ where: { id: b.id as string }, data: {
    status: "REMOVED", removedAt: new Date(),
    removalReason: isStr(b.reason, 1, 300) ? b.reason : null } });
  await db.updateLog.create({ data: { kind: "OFFER_REMOVED", offerId: b.id as string,
    actorId: u.id, finishedAt: new Date() } });
  return Response.json({ ok: true });
}
