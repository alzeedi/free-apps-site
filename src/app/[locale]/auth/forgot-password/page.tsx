import AuthForm from "@/components/AuthForm";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section><h1>{t(locale, "استعادة كلمة المرور", "Reset password")}</h1>
    <AuthForm locale={locale} mode="forgot" /></section>);
}
