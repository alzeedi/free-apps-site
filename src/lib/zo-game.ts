// إعداد صفحة تحميل لعبة Zo الرسمية.
// رابط APK المباشر من إصدار Zo3D v1.6.0 (بناء GitHub Actions تشغيل رقم 4).
export const zoGame = {
  name: "Zo",
  version: "1.6.0",
  versionCode: 6,
  updatedAt: "2026-12-29",
  iconUrl: "/zo-icon.png",
  privacyUrl: "/zo-privacy-policy.html",
  apkUrl: "https://github.com/alzeedi/Zo3D/releases/download/v1.6.0/Zo-1.6.0.apk" as string | null,
  apkSize: "138793019 بايت" as string | null,
  aabNote: "Zo-release.aab مخصص لرفع المتاجر فقط، لا للتنزيل المباشر.",
  stores: [
    { id: "google-play", nameAr: "Google Play", nameEn: "Google Play", url: null as string | null },
    { id: "uptodown", nameAr: "Uptodown", nameEn: "Uptodown", url: null as string | null },
    { id: "huawei", nameAr: "Huawei AppGallery", nameEn: "Huawei AppGallery", url: null as string | null },
    { id: "galaxy", nameAr: "Galaxy Store", nameEn: "Galaxy Store", url: null as string | null },
  ],
};
