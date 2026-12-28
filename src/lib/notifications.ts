// خدمة الإشعارات الموحدة: داخل الموقع (جرس) + Web Push + بريد.
// قواعد: تفضيلات المستخدم تحكم القنوات، وdedupeKey يمنع تكرار التنبيه
// نفسه عند إعادة تشغيل Cron أو تشغيله يدويًا. فشل قناة لا يُسقط الباقي.
import type { PrismaClient } from "@prisma/client";
import { notificationEmail, sendEmail } from "./email";
import { sendPushToUser } from "./push";

export type NotificationTypeCode =
  | "NEW_OFFER"
  | "ENDING_SOON"
  | "OFFER_REMOVED"
  | "OFFER_EXPIRED"
  | "SUPPORT_REPLY"
  | "BROADCAST"
  | "SYSTEM";

export interface NotifyInput {
  userId: string;
  type: NotificationTypeCode;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  linkUrl?: string | null;
  offerId?: string | null;
  /** فريد عالميًا؛ مثال: ending-soon:<offerId>:<userId>:2026-12-29 */
  dedupeKey: string;
}

export interface NotifyOutcome {
  created: boolean; // false = مكرر، لم يُرسل شيء
  inApp: boolean;
  push: "sent" | "skipped" | "failed" | "disabled";
  email: "sent" | "skipped" | "failed" | "disabled";
}

const SITE_URL = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freezo.goldenzo.com").replace(/\/$/, "");

export async function notifyUser(db: PrismaClient, input: NotifyInput): Promise<NotifyOutcome> {
  const user = await db.user.findUnique({
    where: { id: input.userId },
    include: { preference: true },
  });
  if (!user || user.isDisabled) {
    return { created: false, inApp: false, push: "disabled", email: "disabled" };
  }
  const pref = user.preference;
  const inAppEnabled = pref?.inAppEnabled ?? true;
  const pushEnabled = pref?.pushEnabled ?? true;
  const emailEnabled = pref?.emailEnabled ?? true;
  const locale: "ar" | "en" = user.locale === "en" ? "en" : "ar";

  // صف الجرس هو «قفل» عدم التكرار: dedupeKey فريد في القاعدة.
  let created = false;
  try {
    await db.notification.create({
      data: {
        userId: input.userId,
        type: input.type,
        channel: "IN_APP",
        titleAr: input.titleAr,
        titleEn: input.titleEn,
        bodyAr: input.bodyAr,
        bodyEn: input.bodyEn,
        linkUrl: input.linkUrl ?? null,
        offerId: input.offerId ?? null,
        dedupeKey: input.dedupeKey,
        sentAt: new Date(),
      },
    });
    created = true;
  } catch (err) {
    // P2002 = انتهاك قيد فريد => التنبيه أُرسل سابقًا، لا نكرر أي قناة.
    if ((err as { code?: string }).code === "P2002") {
      return { created: false, inApp: false, push: "skipped", email: "skipped" };
    }
    throw err;
  }

  const title = locale === "ar" ? input.titleAr : input.titleEn;
  const body = locale === "ar" ? input.bodyAr : input.bodyEn;

  let push: NotifyOutcome["push"] = "disabled";
  if (pushEnabled) {
    const res = await sendPushToUser(db, input.userId, {
      title,
      body,
      url: input.linkUrl ?? `/${locale}`,
      tag: input.dedupeKey,
    });
    push = res.status;
    if (res.status === "sent") {
      await db.notification
        .create({
          data: {
            userId: input.userId,
            type: input.type,
            channel: "PUSH",
            titleAr: input.titleAr,
            titleEn: input.titleEn,
            bodyAr: input.bodyAr,
            bodyEn: input.bodyEn,
            linkUrl: input.linkUrl ?? null,
            offerId: input.offerId ?? null,
            dedupeKey: `${input.dedupeKey}:push`,
            sentAt: new Date(),
            readAt: new Date(), // سجل إرسال فقط، لا يظهر في الجرس كغير مقروء
          },
        })
        .catch(() => undefined);
    }
  }

  let email: NotifyOutcome["email"] = "disabled";
  if (emailEnabled && user.emailVerified) {
    const tpl = notificationEmail({
      locale,
      title,
      body,
      linkUrl: input.linkUrl,
      siteUrl: SITE_URL(),
    });
    const res = await sendEmail({ to: user.email, ...tpl });
    email = res.status;
    if (res.status === "sent") {
      await db.notification
        .create({
          data: {
            userId: input.userId,
            type: input.type,
            channel: "EMAIL",
            titleAr: input.titleAr,
            titleEn: input.titleEn,
            bodyAr: input.bodyAr,
            bodyEn: input.bodyEn,
            linkUrl: input.linkUrl ?? null,
            offerId: input.offerId ?? null,
            dedupeKey: `${input.dedupeKey}:email`,
            sentAt: new Date(),
            readAt: new Date(),
          },
        })
        .catch(() => undefined);
    }
  } else if (emailEnabled && !user.emailVerified) {
    email = "skipped"; // لا بريد قبل التحقق من العنوان
  }

  return { created, inApp: inAppEnabled, push, email };
}

/** إرسال جماعي بتوازٍ محدود حتى لا نضغط القاعدة/مزود البريد. */
export async function notifyMany(
  db: PrismaClient,
  inputs: NotifyInput[],
  concurrency = 10,
): Promise<{ created: number; duplicates: number; pushSent: number; emailSent: number; failed: number }> {
  const totals = { created: 0, duplicates: 0, pushSent: 0, emailSent: 0, failed: 0 };
  for (let i = 0; i < inputs.length; i += concurrency) {
    const batch = inputs.slice(i, i + concurrency);
    const outcomes = await Promise.allSettled(batch.map((input) => notifyUser(db, input)));
    for (const outcome of outcomes) {
      if (outcome.status === "rejected") {
        totals.failed += 1;
        continue;
      }
      if (outcome.value.created) totals.created += 1;
      else totals.duplicates += 1;
      if (outcome.value.push === "sent") totals.pushSent += 1;
      if (outcome.value.email === "sent") totals.emailSent += 1;
      if (outcome.value.push === "failed" || outcome.value.email === "failed") totals.failed += 1;
    }
  }
  return totals;
}
