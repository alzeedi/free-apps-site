import { db } from "./db";
import { lastDailyUpdateBoundary } from "./time";

export interface OfferFilters {
  platform?: string; type?: string; q?: string;
  minDiscount?: number; endingWithinHours?: number; status?: string;
  page?: number; perPage?: number;
}
const ACTIVE = ["ACTIVE", "ENDING_SOON"] as const;

export function offerWhere(f: OfferFilters) {
  const where: Record<string, unknown> = {};
  where.status = f.status && ["ACTIVE","ENDING_SOON","EXPIRED","REMOVED"].includes(f.status)
    ? f.status : { in: [...ACTIVE] };
  if (f.platform) where.platform = { code: f.platform };
  if (f.type === "APP" || f.type === "GAME") where.contentType = f.type;
  if (f.minDiscount) where.discountPercent = { gte: f.minDiscount };
  if (f.endingWithinHours) where.freeUntil = { gt: new Date(), lte: new Date(Date.now() + f.endingWithinHours * 3600e3) };
  if (f.q) where.OR = [
    { titleAr: { contains: f.q, mode: "insensitive" } },
    { titleEn: { contains: f.q, mode: "insensitive" } },
    { descriptionAr: { contains: f.q, mode: "insensitive" } },
    { descriptionEn: { contains: f.q, mode: "insensitive" } },
  ];
  return where;
}
export async function listOffers(f: OfferFilters) {
  const page = Math.max(1, f.page ?? 1); const perPage = Math.min(60, Math.max(1, f.perPage ?? 24));
  const where = offerWhere(f);
  const [items, total] = await Promise.all([
    db.offer.findMany({ where: where as never, include: { platform: true },
      orderBy: [{ freeUntil: "asc" }], skip: (page - 1) * perPage, take: perPage }),
    db.offer.count({ where: where as never }),
  ]);
  return { items, total, page, perPage };
}
export async function urgentOffers(limit = 12) {
  return db.offer.findMany({
    where: { status: { in: [...ACTIVE] }, freeUntil: { gt: new Date(), lte: new Date(Date.now() + 24 * 3600e3) } },
    include: { platform: true }, orderBy: { freeUntil: "asc" }, take: limit,
  });
}
export async function todaysOffers(limit = 24) {
  return db.offer.findMany({
    where: { status: { in: [...ACTIVE] }, discoveredAt: { gte: lastDailyUpdateBoundary(new Date()) } },
    include: { platform: true }, orderBy: { discoveredAt: "desc" }, take: limit,
  });
}
export async function getOffer(slug: string) {
  return db.offer.findUnique({ where: { slug }, include: { platform: true } });
}
export async function listOurApps() {
  return db.ourApp.findMany({ where: { isPublished: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
}
export async function getOurApp(slug: string) {
  return db.ourApp.findFirst({ where: { slug, isPublished: true } });
}
/** صفحات عامة لا تنهار إذا لم تُربط قاعدة بعد — تعرض حالة فارغة صادقة. */
export async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try { return await fn(); } catch { return fallback; }
}
export type OfferRow = Awaited<ReturnType<typeof urgentOffers>>[number];
export type OurAppRow = Awaited<ReturnType<typeof listOurApps>>[number];

/** تسلسل آمن للـJSON: Decimal وBigInt إلى نصوص. */
export function serializeOffer(o: Record<string, unknown>) {
  return { ...o, originalPrice: String(o.originalPrice),
    rating: o.rating ? String(o.rating) : null,
    sizeBytes: o.sizeBytes ? String(o.sizeBytes) : null };
}
