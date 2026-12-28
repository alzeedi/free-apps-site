import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section><h1>{t(locale, "سياسة الخصوصية", "Privacy Policy")}</h1>
    <p>{t(locale, "نجمع فقط ما يلزم لتشغيل حسابك: البريد الإلكتروني، المفضلة، تفضيلات الإشعارات، وتذاكر الدعم. كلمات المرور مشفرة ولا تُخزن صريحة. لا نبيع بياناتك. يمكنك حذف حسابك وبياناتك بالكامل من لوحة حسابك في أي وقت. إشعارات Push والبريد اختيارية ويمكن إيقافها من التفضيلات.", "We collect only what your account needs: email, favorites, notification preferences, and support tickets. Passwords are hashed, never stored in plain text. We never sell your data. You can delete your account and all data from your dashboard at any time. Push and email notifications are optional.")}</p></section>);
}
