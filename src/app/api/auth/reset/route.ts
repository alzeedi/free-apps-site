import { db } from "@/lib/db";
import { consumeVerificationToken, hashPassword } from "@/lib/auth";
import { bad, isStr, readJson } from "@/lib/validation";
export async function POST(req: Request) {
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (!isStr(b.token, 10, 200) || !isStr(b.password, 8, 128)) return bad("invalid input");
  const email = await consumeVerificationToken(b.token as string, "PASSWORD_RESET");
  if (!email) return bad("invalid or expired token", 400);
  const user = await db.user.update({ where: { email },
    data: { passwordHash: await hashPassword(b.password as string) } });
  await db.session.deleteMany({ where: { userId: user.id } });
  return Response.json({ ok: true });
}
