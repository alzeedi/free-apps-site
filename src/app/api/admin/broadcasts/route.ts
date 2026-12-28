import { db } from "@/lib/db";
import { isResponse, requireAdmin } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
import { notifyMany } from "@/lib/notifications";
import { runDailyUpdate } from "@/lib/cron-daily";
export async function POST(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (b.action === "run-daily-update") {
    const summary = await runDailyUpdate(db, { manual: true, actorId: u.id });
    return Response.json({ ok: true, summary });
  }
  if (!isStr(b.titleAr, 2, 160) || !isStr(b.titleEn, 2, 160) ||
      !isStr(b.bodyAr, 2, 2000) || !isStr(b.bodyEn, 2, 2000))
    return bad("title and body in both languages required");
  const users = await db.user.findMany({ where: { isDisabled: false }, select: { id: true } });
  const stamp = Date.now();
  const outcomes = await notifyMany(db, users.map((x) => ({
    userId: x.id, type: "BROADCAST" as const,
    titleAr: b.titleAr as string, titleEn: b.titleEn as string,
    bodyAr: b.bodyAr as string, bodyEn: b.bodyEn as string,
    linkUrl: isStr(b.linkUrl, 1, 500) && (b.linkUrl as string).startsWith("/") ? b.linkUrl : null,
    dedupeKey: `broadcast:${stamp}:${x.id}`,
  })));
  await db.updateLog.create({ data: { kind: "BROADCAST_SENT", actorId: u.id,
    summary: { recipients: users.length, created: outcomes.created },
    finishedAt: new Date() } });
  return Response.json({ ok: true, recipients: users.length });
}
