import { db } from "@/lib/db";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, readJson } from "@/lib/validation";
export async function GET() {
  const u = await requireUser(); if (isResponse(u)) return u;
  const pref = await db.notificationPreference.findUnique({
    where: { userId: u.id }, include: { platforms: true } });
  return Response.json({ preference: pref });
}
export async function PUT(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b) return bad("invalid json");
  const bool = (v: unknown, d: boolean) => typeof v === "boolean" ? v : d;
  const hours = Math.min(72, Math.max(1, Number(b.endingSoonHours ?? 12) || 12));
  const codes = Array.isArray(b.platformCodes)
    ? b.platformCodes.filter((c): c is string => typeof c === "string") : [];
  const platforms = codes.length
    ? await db.platform.findMany({ where: { code: { in: codes as never } } }) : [];
  const data = {
    inAppEnabled: bool(b.inAppEnabled, true), pushEnabled: bool(b.pushEnabled, true),
    emailEnabled: bool(b.emailEnabled, true), notifyNewOffers: bool(b.notifyNewOffers, true),
    notifyEndingSoon: bool(b.notifyEndingSoon, true), notifyRemoved: bool(b.notifyRemoved, true),
    endingSoonHours: hours,
  };
  const pref = await db.notificationPreference.upsert({
    where: { userId: u.id },
    create: { userId: u.id, ...data, platforms: { connect: platforms.map((p) => ({ id: p.id })) } },
    update: { ...data, platforms: { set: platforms.map((p) => ({ id: p.id })) } },
    include: { platforms: true },
  });
  return Response.json({ preference: pref });
}
