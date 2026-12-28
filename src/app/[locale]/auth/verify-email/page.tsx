import { consumeVerificationToken } from "@/lib/auth";
import { db } from "@/lib/db";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Page({ params, searchParams }:
  { params: Promise<{ locale: string }>; searchParams: Promise<{ token?: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const { token } = await searchParams;
  let ok = false;
  if (token) {
    const email = await consumeVerificationToken(token, "EMAIL_VERIFY").catch(() => null);
    if (email) { await db.user.updateMany({ where: { email }, data: { emailVerified: new Date() } }); ok = true; }
  }
  return (<section><h1>{t(locale, "التحقق من البريد", "Email verification")}</h1>
    <p className={ok ? "ok" : "error"}>{ok
      ? t(locale, "تم التحقق من بريدك بنجاح ✅", "Your email is verified ✅")
      : t(locale, "الرابط غير صالح أو منتهي.", "Link invalid or expired.")}</p>
    <Link className="btn" href={`/${locale}/auth/login`}>{t(locale, "تسجيل الدخول", "Log in")}</Link></section>);
}
