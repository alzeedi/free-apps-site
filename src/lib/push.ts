// Web Push عبر VAPID. الأسرار من البيئة:
// VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / VAPID_SUBJECT (mailto: أو https:)
// الاشتراكات الميتة (404/410) تُحذف من القاعدة تلقائيًا.
import type { PrismaClient } from "@prisma/client";

export interface PushPayload {
  title: string;
  body: string;
  url?: string;
  tag?: string;
}

export type PushResult =
  | { status: "sent"; delivered: number; removed: number }
  | { status: "skipped"; reason: string }
  | { status: "failed"; error: string; delivered: number; removed: number };

export function pushConfigured(): boolean {
  return Boolean(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

export async function sendPushToUser(
  db: PrismaClient,
  userId: string,
  payload: PushPayload,
): Promise<PushResult> {
  if (!pushConfigured()) return { status: "skipped", reason: "VAPID keys not configured" };
  const subs = await db.pushSubscription.findMany({ where: { userId } });
  if (subs.length === 0) return { status: "skipped", reason: "no push subscriptions" };

  let webpush: typeof import("web-push");
  try {
    webpush = (await import("web-push")).default;
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT ?? "mailto:no-reply@example.com",
      process.env.VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!,
    );
  } catch (err) {
    return {
      status: "failed",
      error: err instanceof Error ? err.message : String(err),
      delivered: 0,
      removed: 0,
    };
  }

  const body = JSON.stringify(payload);
  let delivered = 0;
  let removed = 0;
  let lastError = "";
  await Promise.all(
    subs.map(async (sub: { id: string; endpoint: string; p256dh: string; auth: string }) => {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          body,
          { TTL: 60 * 60 * 12, urgency: "normal" },
        );
        delivered += 1;
        await db.pushSubscription.update({
          where: { id: sub.id },
          data: { lastUsedAt: new Date() },
        });
      } catch (err) {
        const statusCode = (err as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          await db.pushSubscription.delete({ where: { id: sub.id } }).catch(() => undefined);
          removed += 1;
        } else {
          lastError = err instanceof Error ? err.message : String(err);
        }
      }
    }),
  );
  if (delivered === 0 && lastError) {
    return { status: "failed", error: lastError, delivered, removed };
  }
  return { status: "sent", delivered, removed };
}
