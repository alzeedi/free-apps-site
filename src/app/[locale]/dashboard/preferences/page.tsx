import { redirect } from "next/navigation";
import PreferencesForm from "@/components/PreferencesForm";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser(); if (!user) redirect(`/${locale}/auth/login`);
  const pref = await safe(() => db.notificationPreference.findUnique({
    where: { userId: user.id }, include: { platforms: true } }), null);
  return (<section><h1>⚙️ {t(locale, "تفضيلات التنبيه", "Alert preferences")}</h1>
    <PreferencesForm locale={locale} initial={{
      inAppEnabled: pref?.inAppEnabled ?? true, pushEnabled: pref?.pushEnabled ?? true,
      emailEnabled: pref?.emailEnabled ?? true, notifyNewOffers: pref?.notifyNewOffers ?? true,
      notifyEndingSoon: pref?.notifyEndingSoon ?? true, notifyRemoved: pref?.notifyRemoved ?? true,
      endingSoonHours: pref?.endingSoonHours ?? 12,
      platformCodes: pref?.platforms.map((p) => p.code) ?? [],
    }} /></section>);
}
