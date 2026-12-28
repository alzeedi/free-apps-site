// توقيت الموقع: قاعدة البيانات UTC دائمًا، وكل حسابات «اليوم» و«آخر تحديث»
// بتوقيت سلطنة عُمان Asia/Muscat (UTC+4 ثابت، بلا توقيت صيفي).
export const SITE_TIME_ZONE = "Asia/Muscat";
export const MUSCAT_UTC_OFFSET_HOURS = 4;
export const DAILY_UPDATE_HOUR_MUSCAT = 8;
/** Cron بصيغة UTC لـ Vercel: 08:00 مسقط = 04:00 UTC */
export const DAILY_CRON_UTC = "0 4 * * *";

const HOUR_MS = 3_600_000;

/** بداية نافذة «جديد اليوم»: آخر 08:00 بتوقيت مسقط قبل لحظة التشغيل. */
export function lastDailyUpdateBoundary(now: Date): Date {
  // نحوّل الآن إلى «ساعة حائط مسقط» بإزاحة +4 ثم نرجع لآخر 08:00.
  const muscatWall = new Date(now.getTime() + MUSCAT_UTC_OFFSET_HOURS * HOUR_MS);
  const boundaryWall = Date.UTC(
    muscatWall.getUTCFullYear(),
    muscatWall.getUTCMonth(),
    muscatWall.getUTCDate(),
    DAILY_UPDATE_HOUR_MUSCAT,
  );
  const boundaryUtc = boundaryWall - MUSCAT_UTC_OFFSET_HOURS * HOUR_MS;
  return new Date(boundaryUtc <= now.getTime() ? boundaryUtc : boundaryUtc - 24 * HOUR_MS);
}

/** نافذة العروض الجديدة لهذا التشغيل: من حدّ الأمس 08:00 مسقط إلى الآن. */
export function newOffersWindowStart(now: Date): Date {
  return new Date(lastDailyUpdateBoundary(now).getTime() - 24 * HOUR_MS);
}

export function isEndingWithin(freeUntil: Date, now: Date, hours: number): boolean {
  const diff = freeUntil.getTime() - now.getTime();
  return diff > 0 && diff <= hours * HOUR_MS;
}

export function formatMuscat(date: Date, locale: "ar" | "en" = "ar"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-OM" : "en-GB", {
    timeZone: SITE_TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/** ختم الواجهة: «آخر تحديث: [التاريخ] الساعة 8:00 صباحًا بتوقيت سلطنة عُمان» */
export function lastUpdateStamp(finishedAt: Date, locale: "ar" | "en" = "ar"): string {
  const day = new Intl.DateTimeFormat(locale === "ar" ? "ar-OM" : "en-GB", {
    timeZone: SITE_TIME_ZONE,
    dateStyle: "long",
  }).format(finishedAt);
  return locale === "ar"
    ? `آخر تحديث: ${day} الساعة 8:00 صباحًا بتوقيت سلطنة عُمان`
    : `Last update: ${day}, 8:00 AM Oman time (Asia/Muscat)`;
}

/** مفتاح يوم مسقط YYYY-MM-DD — جزء من dedupeKey حتى لا يتكرر التنبيه يوميًا. */
export function muscatDayKey(date: Date): string {
  const wall = new Date(date.getTime() + MUSCAT_UTC_OFFSET_HOURS * HOUR_MS);
  return wall.toISOString().slice(0, 10);
}
