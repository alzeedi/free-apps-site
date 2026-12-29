// إعداد صفحة تحميل لعبة Zo الرسمية.
// عند استخراج Zo-release.apk فعليًا: ضع رابطه المباشر في apkUrl وحجمه في apkSize
// فيُفعَّل زر التحميل تلقائيًا. حتى ذلك الحين يبقى الزر معطلًا — لا رابط وهمي.
export const zoGame = {
  name: "Zo",
  version: "1.6.0",
  versionCode: 6,
  updatedAt: "2026-12-29",
  iconUrl: "/zo-icon.png",
  privacyUrl: "/zo-privacy-policy.html",
  apkUrl: null as string | null, // مثال لاحقًا: "https://offers.goldenzo.com/downloads/Zo-release.apk"
  apkSize: null as string | null, // مثال لاحقًا: "48 MB"
  aabNote: "Zo-release.aab مخصص لرفع المتاجر فقط، لا للتنزيل المباشر.",
  stores: [
    { id: "google-play", nameAr: "Google Play", nameEn: "Google Play", url: null as string | null },
    { id: "uptodown", nameAr: "Uptodown", nameEn: "Uptodown", url: null as string | null },
    { id: "huawei", nameAr: "Huawei AppGallery", nameEn: "Huawei AppGallery", url: null as string | null },
    { id: "galaxy", nameAr: "Galaxy Store", nameEn: "Galaxy Store", url: null as string | null },
  ],
};
