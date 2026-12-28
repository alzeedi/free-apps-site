// التحديث اليومي 08:00 صباحًا بتوقيت مسقط (04:00 UTC — `0 4 * * *`).
// يُستدعى من مسار Cron ومن زر «تشغيل يدوي» في الإدارة ومن الاختبارات.
// خطواته: إنهاء المنتهي، وسم «ينتهي قريبًا» (<24س)، إشعارات الجديد
// والمنتهي خلال مهلة المستخدم (افتراضي 12س) والمزال/المنتهي للمفضلين،
// وختم UpdateLog الذي يغذي «آخر تحديث» في الواجهة.
import type { PrismaClient } from "@prisma/client";
import { notifyMany, type NotifyInput } from "./notifications";
import { formatMuscat, isEndingWithin, muscatDayKey, newOffersWindowStart } from "./time";

export interface DailyUpdateSummary {
  expired: number;
  endingSoonMarked: number;
  newOffers: number;
  removedOffers: number;
  notificationsCreated: number;
  duplicatesSkipped: number;
  pushSent: number;
  emailSent: number;
  failures: number;
  windowStart: string;
  ranAt: string;
}

const HOUR_MS = 3_600_000;
const MAX_RECIPIENTS_PER_OFFER = 5000;

type OfferLite = {
  id: string;
  slug: string;
  platformId: string;
  titleAr: string;
  titleEn: string;
  originalPrice: unknown;
  currency: string;
  freeUntil: Date;
};

function priceLabel(offer: OfferLite): string {
  return `${String(offer.originalPrice)} ${offer.currency}`;
}

function offerLink(offer: OfferLite, locale: "ar" | "en"): string {
  return `/${locale}/offers/${offer.slug}`;
}

/** قفل تشغيل واحد: صف UpdateLog حديث غير منتهٍ يمنع التزامن (بديل Redis
 *  الخفيف؛ عند تعدد النسخ يُستبدل بقفل Redis — انظر docs/03). */
async function acquireRunLock(db: PrismaClient, now: Date): Promise<boolean> {
  const running = await db.updateLog.findFirst({
    where: {
      kind: { in: ["DAILY_CRON", "MANUAL_REFRESH"] },
      finishedAt: null,
      startedAt: { gt: new Date(now.getTime() - 30 * 60_000) },
    },
    orderBy: { startedAt: "desc" },
  });
  return !running;
}

export async function runDailyUpdate(
  db: PrismaClient,
  opts: { now?: Date; manual?: boolean; actorId?: string } = {},
): Promise<{ skipped: true; reason: string } | { skipped: false; summary: DailyUpdateSummary }> {
  const now = opts.now ?? new Date();
  if (!(await acquireRunLock(db, now))) {
    return { skipped: true, reason: "another daily update is already running" };
  }
  const log = await db.updateLog.create({
    data: {
      kind: opts.manual ? "MANUAL_REFRESH" : "DAILY_CRON",
      actorId: opts.actorId ?? null,
      startedAt: now,
      summary: {},
    },
  });

  try {
    const windowStart = newOffersWindowStart(now);
    const dayKey = muscatDayKey(now);
    const inputs: NotifyInput[] = [];

    // 1) إنهاء ما تجاوز freeUntil
    const toExpire = await db.offer.findMany({
      where: { status: { in: ["ACTIVE", "ENDING_SOON"] }, freeUntil: { lte: now } },
      select: {
        id: true, slug: true, platformId: true, titleAr: true, titleEn: true,
        originalPrice: true, currency: true, freeUntil: true,
      },
    });
    if (toExpire.length > 0) {
      await db.offer.updateMany({
        where: { id: { in: toExpire.map((o: OfferLite) => o.id) } },
        data: { status: "EXPIRED" },
      });
      await db.updateLog.createMany({
        data: toExpire.map((o: OfferLite) => ({
          kind: "OFFER_EXPIRED" as const,
          offerId: o.id,
          startedAt: now,
          finishedAt: now,
          summary: { slug: o.slug },
        })),
      });
    }

    // 2) وسم «ينتهي قريبًا» لما ينتهي خلال 24 ساعة (شريط العاجل)
    const endingSoonMarked = await db.offer.updateMany({
      where: {
        status: "ACTIVE",
        freeUntil: { gt: now, lte: new Date(now.getTime() + 24 * HOUR_MS) },
      },
      data: { status: "ENDING_SOON" },
    });

    // 3) العروض الجديدة منذ حدّ الأمس 08:00 مسقط -> إشعار المهتمين بمنصتها
    const newOffers = await db.offer.findMany({
      where: {
        status: { in: ["ACTIVE", "ENDING_SOON"] },
        discoveredAt: { gte: windowStart, lte: now },
      },
      select: {
        id: true, slug: true, platformId: true, titleAr: true, titleEn: true,
        originalPrice: true, currency: true, freeUntil: true,
      },
    });
    if (newOffers.length > 0) {
      const platformIds = [...new Set(newOffers.map((o: OfferLite) => o.platformId))];
      const users = await db.user.findMany({
        where: {
          isDisabled: false,
          OR: [
            { preference: null },
            {
              preference: {
                notifyNewOffers: true,
                OR: [
                  { platforms: { none: {} } }, // فارغة = كل المنصات
                  { platforms: { some: { id: { in: platformIds } } } },
                ],
              },
            },
          ],
        },
        select: {
          id: true,
          locale: true,
          preference: { select: { platforms: { select: { id: true } } } },
        },
        take: MAX_RECIPIENTS_PER_OFFER,
      });
      for (const offer of newOffers) {
        for (const user of users) {
          const preferred = user.preference?.platforms.map((p: { id: string }) => p.id) ?? [];
          if (preferred.length > 0 && !preferred.includes(offer.platformId)) continue;
          const locale = user.locale === "en" ? "en" : "ar";
          inputs.push({
            userId: user.id,
            type: "NEW_OFFER",
            titleAr: `مجاني مؤقتًا: ${offer.titleAr}`,
            titleEn: `Free for a limited time: ${offer.titleEn}`,
            bodyAr: `كان ${priceLabel(offer)} وصار مجانيًا حتى ${formatMuscat(offer.freeUntil, "ar")} بتوقيت مسقط.`,
            bodyEn: `Was ${priceLabel(offer)}, now free until ${formatMuscat(offer.freeUntil, "en")} (Oman time).`,
            linkUrl: offerLink(offer, locale),
            offerId: offer.id,
            dedupeKey: `new-offer:${offer.id}:${user.id}`,
          });
        }
      }
    }

    // 4) تنبيه قبل الانتهاء للمفضلين (مهلة كل مستخدم، افتراضي 12 ساعة)
    const endingCandidates = await db.offer.findMany({
      where: {
        status: { in: ["ACTIVE", "ENDING_SOON"] },
        freeUntil: { gt: now, lte: new Date(now.getTime() + 72 * HOUR_MS) },
      },
      select: {
        id: true, slug: true, platformId: true, titleAr: true, titleEn: true,
        originalPrice: true, currency: true, freeUntil: true,
        favorites: {
          where: { notifyBeforeEnd: true },
          select: {
            user: {
              select: {
                id: true, locale: true, isDisabled: true,
                preference: { select: { notifyEndingSoon: true, endingSoonHours: true } },
              },
            },
          },
          take: MAX_RECIPIENTS_PER_OFFER,
        },
      },
    });
    for (const offer of endingCandidates) {
      for (const fav of offer.favorites) {
        const user = fav.user;
        if (user.isDisabled) continue;
        if (user.preference && !user.preference.notifyEndingSoon) continue;
        const hours = user.preference?.endingSoonHours ?? 12;
        if (!isEndingWithin(offer.freeUntil, now, hours)) continue;
        const locale = user.locale === "en" ? "en" : "ar";
        inputs.push({
          userId: user.id,
          type: "ENDING_SOON",
          titleAr: `ينتهي قريبًا: ${offer.titleAr}`,
          titleEn: `Ending soon: ${offer.titleEn}`,
          bodyAr: `مجانيته تنتهي ${formatMuscat(offer.freeUntil, "ar")} بتوقيت مسقط — حمّله قبل رجوعه مدفوعًا (${priceLabel(offer)}).`,
          bodyEn: `Free until ${formatMuscat(offer.freeUntil, "en")} (Oman time) — grab it before it returns to ${priceLabel(offer)}.`,
          linkUrl: offerLink(offer, locale),
          offerId: offer.id,
          dedupeKey: `ending-soon:${offer.id}:${user.id}:${dayKey}`,
        });
      }
    }

    // 5) المزال/العائد مدفوعًا منذ بداية النافذة + المنتهي في هذا التشغيل
    const removedOffers = await db.offer.findMany({
      where: { status: "REMOVED", removedAt: { gte: windowStart, lte: now } },
      select: {
        id: true, slug: true, platformId: true, titleAr: true, titleEn: true,
        originalPrice: true, currency: true, freeUntil: true,
      },
    });
    const gone: { offer: OfferLite; type: "OFFER_REMOVED" | "OFFER_EXPIRED" }[] = [
      ...removedOffers.map((offer: OfferLite) => ({ offer, type: "OFFER_REMOVED" as const })),
      ...toExpire.map((offer: OfferLite) => ({ offer, type: "OFFER_EXPIRED" as const })),
    ];
    if (gone.length > 0) {
      const favorites = await db.favorite.findMany({
        where: { offerId: { in: gone.map((g) => g.offer.id) } },
        select: {
          offerId: true,
          user: {
            select: {
              id: true, locale: true, isDisabled: true,
              preference: { select: { notifyRemoved: true } },
            },
          },
        },
        take: MAX_RECIPIENTS_PER_OFFER,
      });
      const byOffer = new Map(gone.map((g) => [g.offer.id, g]));
      for (const fav of favorites) {
        const entry = byOffer.get(fav.offerId);
        if (!entry || fav.user.isDisabled) continue;
        if (fav.user.preference && !fav.user.preference.notifyRemoved) continue;
        const { offer, type } = entry;
        const locale = fav.user.locale === "en" ? "en" : "ar";
        inputs.push({
          userId: fav.user.id,
          type,
          titleAr:
            type === "OFFER_REMOVED"
              ? `أُزيل العرض: ${offer.titleAr}`
              : `انتهت مجانية: ${offer.titleAr}`,
          titleEn:
            type === "OFFER_REMOVED"
              ? `Offer removed: ${offer.titleEn}`
              : `Free period ended: ${offer.titleEn}`,
          bodyAr: `لم يعد ${offer.titleAr} مجانيًا؛ سعره الآن ${priceLabel(offer)}.`,
          bodyEn: `${offer.titleEn} is no longer free; it is back to ${priceLabel(offer)}.`,
          linkUrl: offerLink(offer, locale),
          offerId: offer.id,
          dedupeKey: `${type.toLowerCase()}:${offer.id}:${fav.user.id}`,
        });
      }
    }

    // 6) الإرسال بكل القنوات مع منع التكرار
    const sent = await notifyMany(db, inputs);

    const summary: DailyUpdateSummary = {
      expired: toExpire.length,
      endingSoonMarked: endingSoonMarked.count,
      newOffers: newOffers.length,
      removedOffers: removedOffers.length,
      notificationsCreated: sent.created,
      duplicatesSkipped: sent.duplicates,
      pushSent: sent.pushSent,
      emailSent: sent.emailSent,
      failures: sent.failed,
      windowStart: windowStart.toISOString(),
      ranAt: now.toISOString(),
    };
    await db.updateLog.update({
      where: { id: log.id },
      data: { finishedAt: new Date(), success: true, summary: { ...summary } },
    });
    return { skipped: false, summary };
  } catch (err) {
    await db.updateLog
      .update({
        where: { id: log.id },
        data: {
          finishedAt: new Date(),
          success: false,
          error: err instanceof Error ? err.message : String(err),
        },
      })
      .catch(() => undefined);
    throw err;
  }
}

/** أحدث تشغيل ناجح — مصدر ختم «آخر تحديث» في أعلى الموقع. */
export async function lastSuccessfulUpdate(db: PrismaClient): Promise<Date | null> {
  const row = await db.updateLog.findFirst({
    where: { kind: { in: ["DAILY_CRON", "MANUAL_REFRESH"] }, success: true, finishedAt: { not: null } },
    orderBy: { finishedAt: "desc" },
    select: { finishedAt: true },
  });
  return row?.finishedAt ?? null;
}
