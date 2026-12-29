import { PrismaClient } from "@prisma/client";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

const PLATFORMS: Record<string, { nameAr: string; nameEn: string; icon: string; sortOrder: number }> = {
  ANDROID: { nameAr: "أندرويد", nameEn: "Android", icon: "android", sortOrder: 1 },
  IOS: { nameAr: "آيفون وآيباد", nameEn: "iOS", icon: "apple", sortOrder: 2 },
  WINDOWS: { nameAr: "ويندوز", nameEn: "Windows", icon: "windows", sortOrder: 3 },
  MACOS: { nameAr: "ماك", nameEn: "macOS", icon: "apple", sortOrder: 4 },
};

async function main() {
  const arg = process.argv[2];
  const candidates = [
    arg,
    join(process.cwd(), "prisma/offers-2026-12-29.json"),
    join(process.cwd(), "offers-2026-12-29.json"),
  ].filter(Boolean) as string[];
  const file = candidates.find((p) => existsSync(p));
  if (!file) throw new Error(`Offers file not found: ${candidates.join(", ")}`);
  const parsed = JSON.parse(readFileSync(file, "utf8"));
  const offers = Array.isArray(parsed) ? parsed : parsed.offers;
  if (!Array.isArray(offers)) throw new Error("JSON must be an array or { offers: [...] }");
  let count = 0;
  for (const o of offers) {
    const code = String(o.platformCode ?? o.platform ?? "WINDOWS").toUpperCase();
    const meta = PLATFORMS[code] ?? { nameAr: code, nameEn: code, icon: "windows", sortOrder: 99 };
    const platform = await prisma.platform.upsert({
      where: { code: code as never },
      update: {},
      create: { code: code as never, ...meta },
    });
    const data = {
      titleAr: o.titleAr, titleEn: o.titleEn,
      descriptionAr: o.descriptionAr, descriptionEn: o.descriptionEn,
      contentType: o.contentType ?? "GAME", store: o.store,
      storeUrl: o.storeUrl, iconUrl: o.iconUrl,
      originalPrice: o.originalPrice, currency: o.currency ?? "USD",
      discountPercent: o.discountPercent ?? 100,
      categoryAr: o.categoryAr ?? null, categoryEn: o.categoryEn ?? null,
      freeFrom: o.freeFrom ? new Date(o.freeFrom) : null,
      freeUntil: new Date(o.freeUntil),
      status: o.status ?? "ACTIVE", source: o.source ?? "MANUAL",
      externalId: o.externalId ?? null, platformId: platform.id,
    };
    await prisma.offer.upsert({
      where: { slug: o.slug },
      update: data as never,
      create: { slug: o.slug, ...data } as never,
    });
    count++;
    console.log(`Imported ${o.slug}`);
  }
  console.log(`Imported ${count} offers from ${file}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
// Run: npx tsx prisma/import-offers.ts prisma/offers-2026-12-29.json
