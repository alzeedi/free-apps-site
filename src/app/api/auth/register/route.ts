import { db } from "@/lib/db";
import { createSession, hashPassword, issueVerificationToken } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { bad, isEmail, isStr, readJson } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export async function POST(req: Request) {
  if (!rateLimit(`register:${clientIp(req)}`, 5, 3600e3)) return bad("too many requests", 429);
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (!isEmail(b.email)) return bad("invalid email");
  if (!isStr(b.password, 8, 128)) return bad("password must be 8+ characters");
  const email = (b.email as string).toLowerCase();
  if (await db.user.findUnique({ where: { email } })) return bad("email already registered", 409);
  const user = await db.user.create({ data: {
    email, name: isStr(b.name, 1, 80) ? b.name : null,
    passwordHash: await hashPassword(b.password as string),
    preference: { create: {} },
  }});
  const token = await issueVerificationToken(email, "EMAIL_VERIFY");
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  await sendEmail({ to: email, subject: "تحقق من بريدك — Freezo Offers",
    text: `فعّل حسابك: ${site}/ar/auth/verify-email?token=${token}`,
    html: `<p dir="rtl">فعّل حسابك: <a href="${site}/ar/auth/verify-email?token=${token}">رابط التحقق</a></p>` });
  await createSession(user.id);
  return Response.json({ ok: true }, { status: 201 });
}
