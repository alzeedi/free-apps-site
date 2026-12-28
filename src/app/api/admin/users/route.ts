import { db } from "@/lib/db";
import { isResponse, requireAdmin } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
export async function GET() {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const items = await db.user.findMany({ orderBy: { createdAt: "desc" }, take: 200,
    select: { id: true, email: true, name: true, role: true, isDisabled: true,
      emailVerified: true, lastLoginAt: true, createdAt: true } });
  return Response.json({ items });
}
export async function PATCH(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b || !isStr(b.id, 1, 64)) return bad("id required");
  if (b.id === u.id) return bad("cannot modify yourself");
  const user = await db.user.update({ where: { id: b.id as string }, data: {
    ...(typeof b.isDisabled === "boolean" ? { isDisabled: b.isDisabled } : {}),
    ...(b.role === "ADMIN" || b.role === "USER" ? { role: b.role } : {}),
  }, select: { id: true, email: true, role: true, isDisabled: true } });
  if (b.isDisabled === true) await db.session.deleteMany({ where: { userId: user.id } });
  return Response.json({ user });
}
