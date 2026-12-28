import { db } from "@/lib/db";
import { issueVerificationToken } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { isEmail, readJson } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
// رد واحد دائمًا حتى لا نكشف وجود الحساب من عدمه.
export async function POST(req: Request) {
  if (rateLimit(`forgot:${clientIp(req)}`, 5, 3600e3)) {
    const b = await readJson(req);
    if (b && isEmail(b.email)) {
      const email = (b.email as string).toLowerCase();
      const user = await db.user.findUnique({ where: { email } }).catch(() => null);
      if (user) {
        const token = await issueVerificationToken(email, "PASSWORD_RESET");
        const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
        await sendEmail({ to: email, subject: "استعادة كلمة المرور — Freezo Offers",
          text: `رابط الاستعادة (ساعة واحدة): ${site}/ar/auth/reset-password?token=${token}`,
          html: `<p dir="rtl"><a href="${site}/ar/auth/reset-password?token=${token}">استعادة كلمة المرور</a> (ساعة واحدة)</p>` });
      }
    }
  }
  return Response.json({ ok: true });
}
