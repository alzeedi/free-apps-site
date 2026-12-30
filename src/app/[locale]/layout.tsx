import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale, t } from "@/lib/utils";
import { PLATFORMS } from "@/lib/platforms";
import NotificationBell from "@/components/NotificationBell";
import ThemeToggle from "@/components/ThemeToggle";
import NavSearch from "@/components/NavSearch";

export default async function LocaleLayout({ children, params }:
  { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await currentUser();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <header className="site"><div className="wrap">
        <Link className="logo" href={`/${locale}`}>
          <span className="logo-mark" aria-hidden="true">🎁</span>
          Freezo&nbsp;<span>Offers</span>
        </Link>
        <nav className="main" aria-label={t(locale, "التنقل الرئيسي", "Main navigation")}>
          <Link href={`/${locale}/offers`}>{t(locale, "كل العروض", "All offers")}</Link>
          <Link href={`/${locale}/platforms`}>{t(locale, "المنصات", "Platforms")}</Link>
          <Link href={`/${locale}/apps`}>{t(locale, "تطبيقاتنا", "Our apps")}</Link>
          <Link href={`/${locale}/games`}>{t(locale, "ألعابنا", "Our games")}</Link>
          <Link href={`/${locale}/new`}>{t(locale, "أحدث الإصدارات", "Latest")}</Link>
          <Link href={`/${locale}/coming-soon`}>{t(locale, "قريبًا", "Coming soon")}</Link>
          <Link href={`/${locale}/support`}>{t(locale, "الدعم", "Support")}</Link>
          {user?.role === "ADMIN" && <Link href={`/${locale}/admin`}>{t(locale, "الإدارة", "Admin")}</Link>}
        </nav>
        <span className="spacer" />
        <NavSearch locale={locale} />
        <ThemeToggle locale={locale} />
        {user && <NotificationBell locale={locale} />}
        <Link className="lang-link" href={`/${other}`}>{other === "ar" ? "العربية" : "English"}</Link>
        {user
          ? <Link className="btn ghost small" href={`/${locale}/dashboard`}>{user.name || user.email}</Link>
          : <Link className="btn small" href={`/${locale}/auth/login`}>{t(locale, "تسجيل الدخول", "Log in")}</Link>}
      </div></header>
      <main className="wrap">{children}</main>
      <footer className="site"><div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo" href={`/${locale}`}>
              <span className="logo-mark" aria-hidden="true">🎁</span>
              Freezo&nbsp;<span>Offers</span>
            </Link>
            <p className="muted" style={{ maxWidth: 340 }}>
              {t(locale,
                "نرصد التطبيقات والألعاب المدفوعة التي تصير مجانية لفترة محدودة، ونحدّث كل يوم 8:00 صباحًا بتوقيت سلطنة عُمان. كل روابط التحميل للمتاجر الرسمية فقط.",
                "We track paid apps & games that go free for a limited time, updated daily at 8:00 AM Oman time. All download links go to official stores only.")}
            </p>
            <span className="badge">{t(locale, "تحديث تلقائي يومي — 8:00 صباحًا بتوقيت عُمان", "Auto daily update — 8:00 AM Oman")}</span>
          </div>
          <div>
            <h4>{t(locale, "المنصات", "Platforms")}</h4>
            <ul>{PLATFORMS.map((p) => (
              <li key={p.code}><Link href={`/${locale}/platforms/${p.slug}`}>
                {p.icon} {locale === "ar" ? p.nameAr : p.nameEn}</Link></li>))}
            </ul>
          </div>
          <div>
            <h4>{t(locale, "اكتشف", "Discover")}</h4>
            <ul>
              <li><Link href={`/${locale}/offers`}>{t(locale, "كل العروض المجانية", "All free offers")}</Link></li>
              <li><Link href={`/${locale}/our-apps`}>{t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</Link></li>
              <li><Link href={`/${locale}/search`}>{t(locale, "بحث متقدم", "Advanced search")}</Link></li>
              <li><Link href={`/${locale}/dashboard/favorites`}>{t(locale, "مفضلتي وتنبيهاتي", "My favorites & alerts")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t(locale, "روابط مهمة", "Important links")}</h4>
            <ul>
              <li><Link href={`/${locale}/support`}>{t(locale, "الدعم الفني", "Support")}</Link></li>
              <li><Link href={`/${locale}/privacy`}>{t(locale, "سياسة الخصوصية", "Privacy policy")}</Link></li>
              <li><Link href={`/${locale}/terms`}>{t(locale, "شروط الاستخدام", "Terms of use")}</Link></li>
              <li><Link href={`/${locale}/disclaimer`}>{t(locale, "إخلاء مسؤولية الروابط", "Link disclaimer")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} Freezo Offers</span>
          <span>{t(locale, "الأسعار والعروض قد تتغير في المتجر الرسمي — حمّل قبل انتهاء العرض.",
            "Prices and offers can change on the official store — grab them before they end.")}</span>
        </div>
      </div></footer>
    </div>
  );
}
