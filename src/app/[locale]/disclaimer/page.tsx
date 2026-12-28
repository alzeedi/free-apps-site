import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section><h1>{t(locale, "إخلاء مسؤولية الروابط الخارجية", "External Link Disclaimer")}</h1>
    <p>{t(locale, "جميع روابط العروض تتوجه لصفحات المتاجر الرسمية (App Store، Google Play، Steam، Epic، وغيرها). لسنا مسؤولين عن محتوى المتاجر أو سياساتها أو توفر العروض فيها. روابط «تطبيقاتنا وألعابنا» تتوجه لمواقعنا ومتاجرنا الرسمية فقط.", "All offer links go to official store pages (App Store, Google Play, Steam, Epic, etc.). We are not responsible for store content, policies, or offer availability. Our-apps links go only to our official sites and stores.")}</p></section>);
}
