// بذرة: منصات + تطبيقاتنا الحقيقية (روابط Freezo الفعلية) + أدمن من البيئة.
// لا عروض وهمية: العروض تُدخل من لوحة الإدارة بروابط متاجر رسمية فقط.
// التشغيل: ADMIN_EMAIL=... ADMIN_PASSWORD=... npx tsx prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { PLATFORMS } from "../src/lib/platforms";

const db = new PrismaClient();

async function main() {
  for (const [i, p] of PLATFORMS.entries()) {
    await db.platform.upsert({
      where: { code: p.code },
      create: { code: p.code, nameAr: p.nameAr, nameEn: p.nameEn, sortOrder: i },
      update: { nameAr: p.nameAr, nameEn: p.nameEn, sortOrder: i },
    });
  }
  const ourApps = [
    {
      slug: "freezo", contentType: "APP" as const,
      nameAr: "Freezo — فريزو", nameEn: "Freezo",
      taglineAr: "كل أقسامنا في مكان واحد", taglineEn: "All our sections in one place",
      descriptionAr: "تطبيق Freezo يجمع تطبيقاتنا وألعابنا وعروضنا في مكان واحد، مع بحث ومفضلة وأدوات محلية تعمل دون اتصال.",
      descriptionEn: "Freezo brings our apps, games and offers together, with search, favorites and offline tools.",
      features: { ar: ["بحث فوري", "مفضلة", "أدوات محلية دون اتصال", "تحديث داخل التطبيق"],
                  en: ["Instant search", "Favorites", "Offline tools", "In-app updates"] },
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "1.8",
      downloadLinks: [{ url: "https://freezo.goldenzo.com/freezo-1.8.apk",
        labelAr: "حمّل Freezo — إصدار 1.8", labelEn: "Download Freezo v1.8" }],
      sortOrder: 1,
    },
    {
      slug: "vpnzo", contentType: "APP" as const,
      nameAr: "VPNZo", nameEn: "VPNZo",
      taglineAr: "افتح المواقع والألعاب والتطبيقات المحجوبة في بلدك",
      taglineEn: "Open blocked sites, games and apps in your country",
      descriptionAr: "VPNZo يفتح المواقع والألعاب والتطبيقات المحجوبة في بلدك بضغطة واحدة.",
      descriptionEn: "VPNZo opens blocked sites, games and apps in your country with one tap.",
      features: { ar: ["ضغطة واحدة للاتصال", "ساعة استخدام مقابل مشاهدة إعلانات", "بريميوم بلا إعلانات"],
                  en: ["One-tap connect", "One hour per rewarded ads", "Premium without ads"] },
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "3.0",
      downloadLinks: [{ url: "https://freezo.goldenzo.com/vpnzo-3.0.apk",
        labelAr: "حمّل VPNZo — إصدار 3.0", labelEn: "Download VPNZo v3.0" }],
      sortOrder: 2,
    },
    {
      slug: "zo-store", contentType: "APP" as const,
      nameAr: "Zo Store — متجر زو", nameEn: "Zo Store",
      taglineAr: "كل تطبيقاتنا وألعابنا في متجر واحد", taglineEn: "All our apps & games in one store",
      descriptionAr: "متجر زو: صفحة لكل تطبيق ولعبة، بحث قوي، تقييمات على جهازك، وتبويب تحديثات.",
      descriptionEn: "Zo Store: a page per app and game, strong search, on-device ratings, updates tab.",
      features: { ar: ["صفحة لكل تطبيق", "بحث عربي قوي", "تبويب تحديثات"],
                  en: ["Page per app", "Strong Arabic search", "Updates tab"] },
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "2.1",
      downloadLinks: [{ url: "https://freezo.goldenzo.com/zstore-2.1.apk",
        labelAr: "حمّل Zo Store — إصدار 2.1", labelEn: "Download Zo Store v2.1" }],
      sortOrder: 3,
    },
  ];
  for (const app of ourApps) {
    await db.ourApp.upsert({ where: { slug: app.slug }, create: app, update: app });
  }
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    await db.user.upsert({
      where: { email },
      create: { email, name: "Admin", role: "ADMIN",
        passwordHash: await hashPassword(password), emailVerified: new Date(),
        preference: { create: {} } },
      update: { role: "ADMIN" },
    });
    console.log(`admin ready: ${email}`);
  } else {
    console.log("ADMIN_EMAIL/ADMIN_PASSWORD not set — skipped admin creation");
  }
  console.log("seed done: platforms + our apps");
}
main().finally(() => db.$disconnect());
