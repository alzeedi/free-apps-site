import Link from "next/link";
import { redirect } from "next/navigation";
import AccountActions from "@/components/AccountActions";
import { currentUser } from "@/lib/auth";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user) redirect(`/${locale}/auth/login`);
  return (<section><h1>{t(locale, "حسابي", "My account")}</h1>
    <p className="muted">{user.email}</p>
    <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Link className="btn ghost" href={`/${locale}/dashboard/favorites`}>★ {t(locale, "مفضلتي", "Favorites")}</Link>
      <Link className="btn ghost" href={`/${locale}/dashboard/notifications`}>🔔 {t(locale, "إشعاراتي", "Notifications")}</Link>
      <Link className="btn ghost" href={`/${locale}/dashboard/preferences`}>⚙️ {t(locale, "تفضيلات التنبيه", "Alert preferences")}</Link>
      <Link className="btn ghost" href={`/${locale}/dashboard/support`}>🎫 {t(locale, "تذاكر الدعم", "Support tickets")}</Link>
    </p>
    <AccountActions locale={locale} name={user.name ?? ""} />
  </section>);
}
