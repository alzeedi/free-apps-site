import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale, t } from "@/lib/utils";
import NotificationBell from "@/components/NotificationBell";

export default async function LocaleLayout({ children, params }:
  { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await currentUser();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <header className="site"><div className="wrap">
        <Link className="logo" href={`/${locale}`}>Freezo <span>Offers</span></Link>
        <nav className="main">
          <Link href={`/${locale}/offers`}>{t(locale, "كل العروض", "All offers")}</Link>
          <Link href={`/${locale}/platforms`}>{t(locale, "المنصات", "Platforms")}</Link>
          <Link href={`/${locale}/our-apps`}>{t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</Link>
          <Link href={`/${locale}/support`}>{t(locale, "الدعم", "Support")}</Link>
          {user?.role === "ADMIN" && <Link href={`/${locale}/admin`}>{t(locale, "الإدارة", "Admin")}</Link>}
        </nav>
        <span className="spacer" />
        {user && <NotificationBell locale={locale} />}
        <Link href={`/${other}`}>{other === "ar" ? "العربية" : "English"}</Link>
        {user
          ? <Link className="btn ghost" href={`/${locale}/dashboard`}>{user.name || user.email}</Link>
          : <Link className="btn" href={`/${locale}/auth/login`}>{t(locale, "تسجيل الدخول", "Log in")}</Link>}
      </div></header>
      <main className="wrap">{children}</main>
      <footer className="site"><div className="wrap">
        <p>{t(locale,
          "كل روابط التحميل تتوجه للمتاجر الرسمية فقط. التحديث اليومي 8:00 صباحًا بتوقيت سلطنة عُمان.",
          "All download links go to official stores only. Daily update 8:00 AM Oman time.")}</p>
        <p>
          <Link href={`/${locale}/privacy`}>{t(locale, "سياسة الخصوصية", "Privacy")}</Link>{" · "}
          <Link href={`/${locale}/terms`}>{t(locale, "شروط الاستخدام", "Terms")}</Link>{" · "}
          <Link href={`/${locale}/disclaimer`}>{t(locale, "إخلاء مسؤولية الروابط", "Link disclaimer")}</Link>
        </p>
      </div></footer>
    </div>
  );
}
