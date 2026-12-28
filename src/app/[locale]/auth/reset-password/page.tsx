import ResetForm from "@/components/ResetForm";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function Page({ params, searchParams }:
  { params: Promise<{ locale: string }>; searchParams: Promise<{ token?: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const { token } = await searchParams;
  return (<section><h1>{t(locale, "كلمة مرور جديدة", "New password")}</h1>
    {token ? <ResetForm locale={locale} token={token} />
      : <p className="error">{t(locale, "رابط ناقص.", "Missing link.")}</p>}</section>);
}
