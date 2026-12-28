import { db } from "@/lib/db";
import { createSession, verifyPassword } from "@/lib/auth";
import { bad, isEmail, isStr, readJson } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export async function POST(req: Request) {
  if (!rateLimit(`login:${clientIp(req)}`, 10, 900e3)) return bad("too many attempts", 429);
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (!isEmail(b.email) || !isStr(b.password, 1, 128)) return bad("invalid credentials", 401);
  const user = await db.user.findUnique({ where: { email: (b.email as string).toLowerCase() } });
  if (!user || user.isDisabled || !(await verifyPassword(b.password as string, user.passwordHash)))
    return bad("invalid credentials", 401);
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createSession(user.id);
  return Response.json({ ok: true });
}
