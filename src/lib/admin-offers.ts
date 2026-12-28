import { db } from "./db";
import { isOfficialStoreUrl } from "./platforms";
import { slugify } from "./utils";
import { isHttpUrl, isStr } from "./validation";

const STORES = ["APP_STORE","GOOGLE_PLAY","MICROSOFT_STORE","STEAM","EPIC_GAMES","GOG",
  "MAC_APP_STORE","PLAYSTATION_STORE","XBOX_STORE","NINTENDO_ESHOP"];
const PLATFORM_CODES = ["APPLE_IOS","ANDROID","WINDOWS","MACOS","PLAYSTATION","XBOX","NINTENDO_SWITCH"];

export function validateOfferInput(b: Record<string, unknown>): string | null {
  if (!isStr(b.titleAr, 2, 160) || !isStr(b.titleEn, 2, 160)) return "titles required";
  if (!isStr(b.descriptionAr, 5, 5000) || !isStr(b.descriptionEn, 5, 5000)) return "descriptions required";
  if (!PLATFORM_CODES.includes(String(b.platformCode))) return "invalid platform";
  if (!STORES.includes(String(b.store))) return "invalid store";
  if (!isHttpUrl(b.storeUrl) || !isOfficialStoreUrl(String(b.store), b.storeUrl as string))
    return "storeUrl must be an official store link";
  if (!isHttpUrl(b.iconUrl)) return "iconUrl must be https";
  if (!(Number(b.originalPrice) >= 0)) return "invalid originalPrice";
  const until = new Date(String(b.freeUntil ?? ""));
  if (isNaN(until.getTime())) return "invalid freeUntil";
  return null;
}
export async function upsertOffer(b: Record<string, unknown>, actorId: string, id?: string) {
  const platform = await db.platform.upsert({
    where: { code: b.platformCode as never },
    create: { code: b.platformCode as never, nameAr: String(b.platformCode), nameEn: String(b.platformCode) },
    update: {},
  });
  const data = {
    slug: isStr(b.slug, 2, 100) ? slugify(b.slug as string) : slugify(b.titleEn as string),
    platformId: platform.id, store: b.store as never,
    contentType: (b.contentType === "GAME" ? "GAME" : "APP") as never,
    titleAr: b.titleAr as string, titleEn: b.titleEn as string,
    descriptionAr: b.descriptionAr as string, descriptionEn: b.descriptionEn as string,
    iconUrl: b.iconUrl as string,
    screenshots: Array.isArray(b.screenshots) ? b.screenshots.filter((s) => isHttpUrl(s)) : [],
    developerName: isStr(b.developerName, 1, 120) ? b.developerName : null,
    rating: b.rating != null && Number(b.rating) >= 0 && Number(b.rating) <= 5 ? Number(b.rating) : null,
    ratingCount: b.ratingCount != null ? Math.max(0, Math.floor(Number(b.ratingCount)) || 0) : null,
    sizeBytes: b.sizeBytes != null ? BigInt(Math.max(0, Math.floor(Number(b.sizeBytes)) || 0)) : null,
    originalPrice: Number(b.originalPrice),
    currency: isStr(b.currency, 3, 3) ? (b.currency as string).toUpperCase() : "USD",
    discountPercent: Math.min(100, Math.max(0, Math.floor(Number(b.discountPercent ?? 100)) || 0)),
    storeUrl: b.storeUrl as string,
    storeAppId: isStr(b.storeAppId, 1, 200) ? b.storeAppId : null,
    status: (["ACTIVE","ENDING_SOON","EXPIRED","REMOVED"].includes(String(b.status)) ? b.status : "ACTIVE") as never,
    freeFrom: b.freeFrom ? new Date(String(b.freeFrom)) : new Date(),
    freeUntil: new Date(String(b.freeUntil)),
    createdById: actorId,
  };
  const offer = id
    ? await db.offer.update({ where: { id }, data })
    : await db.offer.create({ data });
  await db.updateLog.create({ data: {
    kind: id ? "OFFER_UPDATED" : "OFFER_CREATED", offerId: offer.id, actorId,
    summary: { slug: offer.slug }, finishedAt: new Date() } });
  return offer;
}
