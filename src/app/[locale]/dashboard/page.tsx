import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import AccountActions from "@/components/AccountActions";
import { currentUser } from "@/lib/auth";
import { isLocale, t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user) redirect(`/${locale}/auth/login`);
  const tiles = [
    { href: `/${locale}/dashboard/favorites`, icon: "★",
      title: t(locale, "مفضلتي", "My favorites"),
      body: t(locale, "العروض المحفوظة وتنبيه قبل انتهائها", "Saved deals with end alerts") },
    { href: `/${locale}/dashboard/notifications`, icon: "🔔",
      title: t(locale, "إشعاراتي", "My notifications"),
      body: t(locale, "عروض جديدة وتنبيهات الانتهاء", "New deals and ending alerts") },
    { href: `/${locale}/dashboard/preferences`, icon: "⚙️",
      title: t(locale, "تفضيلات التنبيه", "Alert preferences"),
      body: t(locale, "منصاتك وطريقة وصول التنبيهات", "Your platforms and alert channels") },
    { href: `/${locale}/dashboard/support`, icon: "🎫",
      title: t(locale, "تذاكر الدعم", "Support tickets"),
      body: t(locale, "تابع طلباتك وردود فريقنا", "Track your tickets and our replies") },
  ];
  return (<section>
    <span className="eyebrow">👋 {t(locale, "أهلًا بك", "Welcome back")}</span>
    <h1>{user.name || t(locale, "حسابي", "My account")}</h1>
    <p className="muted">{user.email}</p>
    <div className="dash-grid">
      {tiles.map((tile) => (
        <Link key={tile.href} className="dash-tile" href={tile.href}>
          <span className="big" aria-hidden="true">{tile.icon}</span>
          <b>{tile.title}</b><p>{tile.body}</p>
        </Link>))}
    </div>
    <div className="panel"><AccountActions locale={locale} name={user.name ?? ""} /></div>
  </section>);
}
