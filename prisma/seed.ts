// بذرة: منصات + تطبيقاتنا الحقيقية (روابط Freezo الفعلية) + أدمن من البيئة.
// لا عروض وهمية: العروض تُدخل من لوحة الإدارة بروابط متاجر رسمية فقط.
// التشغيل: ADMIN_EMAIL=... ADMIN_PASSWORD=... npx tsx prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { PLATFORMS } from "../src/lib/platforms";
import { ZO_PRODUCTS } from "../src/lib/zo-catalog";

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
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "2.0",
      downloadLinks: [{ url: "https://freezo.goldenzo.com/freezo-2.0.apk",
        labelAr: "حمّل Freezo — إصدار 2.0", labelEn: "Download Freezo v2.0" }],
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
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "4.1",
      downloadLinks: [{ url: "https://freezo.goldenzo.com/vpnzo-4.1.apk",
        labelAr: "حمّل VPNZo — إصدار 4.1", labelEn: "Download VPNZo v4.1" }],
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
    {
      slug: "zo-game", contentType: "GAME" as const,
      nameAr: "Zo — لعبة زو", nameEn: "Zo",
      taglineAr: "عالم ثلاثي الأبعاد: العب وابنِ والعب مع أصدقائك", taglineEn: "A 3D world: play, build and join friends",
      descriptionAr: "لعبة Zo ثلاثية الأبعاد من صناعتنا: عالم مفتوح وبناء وألعاب مصغرة ولعب جماعي تلقائي بلا إعدادات.",
      descriptionEn: "Our own 3D game Zo: open world, building, mini-games and automatic multiplayer with no setup.",
      features: { ar: ["عالم ثلاثي الأبعاد", "بناء وتخصيص", "لعب جماعي تلقائي"], en: ["3D world", "Building & avatar", "Automatic multiplayer"] },
      iconUrl: "https://offers.goldenzo.com/zo-icon.png", version: "2.0",
      downloadLinks: [{ url: "https://github.com/alzeedi/Zo3D/releases/download/v2.0/Zo-2.0.apk",
        labelAr: "حمّل Zo — إصدار 2.0", labelEn: "Download Zo v2.0" },
        { url: "https://offers.goldenzo.com/ar/zo", labelAr: "صفحة اللعبة", labelEn: "Game page" }],
      sortOrder: 4,
    },
    {
      slug: "zo-fps", contentType: "GAME" as const,
      nameAr: "Zo FPS — قتال زو", nameEn: "Zo FPS",
      taglineAr: "تصويب جماعي 6 ضد 6 — أزرق ضد أحمر", taglineEn: "6v6 team shooter — blue vs red",
      descriptionAr: "لعبة تصويب جماعية من صناعتنا: فريق أزرق ضد أحمر، خمسة أسلحة، تحكم لمس كامل ووضع عرضي.",
      descriptionEn: "Our team shooter: blue vs red, five weapons, full touch controls, landscape play.",
      features: { ar: ["6 ضد 6", "5 أسلحة", "تحكم لمس كامل"], en: ["6v6", "5 weapons", "Full touch controls"] },
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "1.1",
      downloadLinks: [{ url: "https://github.com/alzeedi/ZoFPS/releases/download/v1.1/ZoFPS-v1.1.apk",
        labelAr: "حمّل Zo FPS — إصدار 1.1", labelEn: "Download Zo FPS v1.1" }],
      sortOrder: 5,
    },
    {
      slug: "zo-royale", contentType: "GAME" as const,
      nameAr: "Zo Royale — باتل رويال زو", nameEn: "Zo Royale",
      taglineAr: "باتل رويال على جزيرة: زون يتقلص وآخر ناجٍ يفوز", taglineEn: "Battle royale on an island: shrinking zone, last one standing",
      descriptionAr: "لعبة باتل رويال من صناعتنا: جزيرة كبيرة وزون يتقلص وأسلحة ولوبي. رابط التحميل المباشر يُنشر قريبًا على صفحة اللعبة.",
      descriptionEn: "Our battle royale: big island, shrinking zone, weapons and lobby. Direct download link coming soon on the game page.",
      features: { ar: ["جزيرة كبيرة", "زون يتقلص", "أسلحة ولوبي"], en: ["Big island", "Shrinking zone", "Weapons & lobby"] },
      iconUrl: "https://freezo.goldenzo.com/favicon.ico", version: "1.0",
      downloadLinks: [{ url: "https://offers.goldenzo.com/ar/our-apps/zo-royale",
        labelAr: "صفحة اللعبة — التحميل قريبًا", labelEn: "Game page — download soon" }],
      sortOrder: 6,
    },
  ];
  for (const app of ourApps) {
    await db.ourApp.upsert({ where: { slug: app.slug }, create: app, update: app });
  }
  // منتجات ZO الـ45 كلها (upsert بلا حذف — العروض والبيانات الحالية محفوظة)
  for (const p of ZO_PRODUCTS) {
    const row = { slug: p.slug, contentType: p.contentType, nameAr: p.nameAr, nameEn: p.nameEn,
      taglineAr: p.taglineAr, taglineEn: p.taglineEn, descriptionAr: p.descriptionAr,
      descriptionEn: p.descriptionEn, features: p.features, iconUrl: p.iconUrl,
      version: p.version, downloadLinks: JSON.parse(JSON.stringify(p.downloadLinks)), sortOrder: 100 + p.sortOrder };
    await db.ourApp.upsert({ where: { slug: p.slug }, create: row, update: row });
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
