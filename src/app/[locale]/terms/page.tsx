import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section><h1>{t(locale, "شروط الاستخدام", "Terms of Service")}</h1>
    <p>{t(locale, "الموقع يرصد عروضًا مجانية مؤقتة من متاجر رسمية ويربط لصفحاتها فقط. الأسعار والمدد كما تعلنها المتاجر وقد تتغير أو تنتهي دون إشعار — تحقق من السعر في المتجر قبل التحميل. لا نوزع تطبيقات مقرصنة. إساءة الاستخدام (سبام، حسابات وهمية) تؤدي لإيقاف الحساب.", "We track temporarily-free offers from official stores and link only to their pages. Prices and durations are as stores announce and may change or end without notice — verify the price in the store before downloading. We do not distribute pirated apps. Abuse (spam, fake accounts) leads to account suspension.")}</p></section>);
}
