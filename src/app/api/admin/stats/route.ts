import { db } from "@/lib/db";
import { isResponse, requireAdmin } from "@/lib/auth-guard";
export async function GET() {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const [users, offersActive, offersTotal, ourApps, ticketsOpen, clicks, views, lastLogs] =
    await Promise.all([
      db.user.count(), db.offer.count({ where: { status: { in: ["ACTIVE","ENDING_SOON"] } } }),
      db.offer.count(), db.ourApp.count({ where: { isPublished: true } }),
      db.supportTicket.count({ where: { status: { in: ["OPEN","ANSWERED"] } } }),
      db.offer.aggregate({ _sum: { clickCount: true } }),
      db.offer.aggregate({ _sum: { viewCount: true } }),
      db.updateLog.findMany({ orderBy: { startedAt: "desc" }, take: 10 }),
    ]);
  return Response.json({ users, offersActive, offersTotal, ourApps, ticketsOpen,
    clicks: clicks._sum.clickCount ?? 0, views: views._sum.viewCount ?? 0, lastLogs });
}
