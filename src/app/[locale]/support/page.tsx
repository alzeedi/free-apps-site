import TicketForm from "@/components/TicketForm";
import { currentUser } from "@/lib/auth";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({ params, searchParams }:
  { params: Promise<{ locale: string }>; searchParams: Promise<{ app?: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const { app } = await searchParams;
  const user = await currentUser();
  return (<section><h1>🎫 {t(locale, "مركز الدعم ومراسلة الإدارة", "Support & contact admin")}</h1>
    <p className="muted">{t(locale,
      "أعضاء مسجلون يتابعون الردود داخل الموقع؛ الزوار يتركون بريدهم ونرد عليهم بالبريد.",
      "Members follow replies in-site; guests leave an email and we reply by email.")}</p>
    <TicketForm locale={locale} appSlug={app} guest={!user} />
  </section>);
}
