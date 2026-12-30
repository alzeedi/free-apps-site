// استيراد عروض موثقة من JSON إلى قاعدة البيانات (idempotent: تحديث عند وجود slug).
// التشغيل: DATABASE_URL=... npx tsx prisma/import-offers.ts [path.json]
// التحقق فقط بلا قاعدة: npx tsx prisma/import-offers.ts --check [path.json]
import { readFileSync } from "node:fs";
import { isOfficialStoreUrl, PLATFORMS } from "../src/lib/platforms";
import { isHttpUrl, isStr } from "../src/lib/validation";

// نفس قواعد validateOfferInput في src/lib/admin-offers.ts دون سحب عميل Prisma عند --check
const STORES = ["APP_STORE","GOOGLE_PLAY","MICROSOFT_STORE","STEAM","EPIC_GAMES","GOG","MAC_APP_STORE","PLAYSTATION_STORE","XBOX_STORE","NINTENDO_ESHOP"];
const PLATFORM_CODES = ["APPLE_IOS","ANDROID","WINDOWS","MACOS","PLAYSTATION","XBOX","NINTENDO_SWITCH"];
function validateOfferInput(b: Record<string, unknown>): string | null {
  if (!isStr(b.titleAr, 2, 160) || !isStr(b.titleEn, 2, 160)) return "titles required";
  if (!isStr(b.descriptionAr, 5, 5000) || !isStr(b.descriptionEn, 5, 5000)) return "descriptions required";
  if (!PLATFORM_CODES.includes(String(b.platformCode))) return "invalid platform";
  if (!STORES.includes(String(b.store))) return "invalid store";
  if (!isHttpUrl(b.storeUrl) || !isOfficialStoreUrl(String(b.store), b.storeUrl as string)) return "storeUrl must be an official store link";
  if (!isHttpUrl(b.iconUrl)) return "iconUrl must be https";
  if (!(Number(b.originalPrice) >= 0)) return "invalid originalPrice";
  if (isNaN(new Date(String(b.freeUntil ?? "")).getTime())) return "invalid freeUntil";
  return null;
}

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const file = args.find((a) => !a.startsWith("--")) ?? "prisma/offers-2026-12-29.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const offers: Record<string, unknown>[] = data.offers ?? data;
const now = new Date();

let bad = 0;
for (const o of offers) {
  const err = validateOfferInput(o);
  const until = new Date(String(o.freeUntil));
  if (err) { console.error(`INVALID ${o.slug}: ${err}`); bad++; }
  else if (until <= now) { console.error(`EXPIRED ${o.slug}: ${o.freeUntil}`); bad++; }
  else console.log(`OK ${o.slug} until ${o.freeUntil}`);
}
if (bad) { console.error(`${bad} offer(s) failed validation`); process.exit(1); }
console.log(`validated ${offers.length} offers from ${file}`);
if (checkOnly) process.exit(0);

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const db = new PrismaClient();
  try {
  for (const [i, p] of PLATFORMS.entries()) {
    await db.platform.upsert({ where: { code: p.code },
      create: { code: p.code, nameAr: p.nameAr, nameEn: p.nameEn, sortOrder: i },
      update: { nameAr: p.nameAr, nameEn: p.nameEn, sortOrder: i } });
  }
  for (const o of offers) {
    const platform = await db.platform.findUniqueOrThrow({ where: { code: o.platformCode as never } });
    const fields = {
      platformId: platform.id, store: o.store as never, contentType: o.contentType as never,
      titleAr: o.titleAr as string, titleEn: o.titleEn as string,
      descriptionAr: o.descriptionAr as string, descriptionEn: o.descriptionEn as string,
      iconUrl: o.iconUrl as string, developerName: (o.developerName as string) ?? null,
      rating: o.rating != null ? Number(o.rating) : null,
      ratingCount: o.ratingCount != null ? Number(o.ratingCount) : null,
      originalPrice: Number(o.originalPrice), currency: String(o.currency ?? "USD"),
      discountPercent: Number(o.discountPercent ?? 100),
      storeUrl: o.storeUrl as string, storeAppId: (o.storeAppId as string) ?? null,
      status: "ACTIVE" as never,
      freeFrom: o.freeFrom ? new Date(String(o.freeFrom)) : now,
      freeUntil: new Date(String(o.freeUntil)),
    };
    const saved = await db.offer.upsert({
      where: { slug: o.slug as string },
      create: { slug: o.slug as string, ...fields },
      update: fields,
    });
    console.log(`upserted ${saved.slug}`);
  }
  } finally { await db.$disconnect(); }
}
main();
