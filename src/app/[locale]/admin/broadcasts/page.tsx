import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import { BroadcastForm } from "@/components/AdminForms";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") redirect(`/${locale}/auth/login`);
  return (<section><h1>{t(locale, "إشعار جماعي والتحديث اليدوي", "Broadcast & manual update")}</h1>
    <BroadcastForm locale={locale} /></section>);
}
