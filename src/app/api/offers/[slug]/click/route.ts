import { db } from "@/lib/db";
import { getOffer } from "@/lib/offers";
import { isOfficialStoreUrl } from "@/lib/platforms";
// عدّ النقرة ثم تحويل لصفحة المتجر الرسمي فقط.
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = await getOffer(slug).catch(() => null);
  if (!offer || !isOfficialStoreUrl(offer.store, offer.storeUrl))
    return Response.json({ error: "not found" }, { status: 404 });
  await db.offer.update({ where: { id: offer.id }, data: { clickCount: { increment: 1 } } }).catch(() => {});
  return Response.redirect(offer.storeUrl, 302);
}
