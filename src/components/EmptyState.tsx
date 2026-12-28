import Link from "next/link";
import { t, type Locale } from "@/lib/utils";
export default function EmptyState({ locale, title, body }:
  { locale: Locale; title?: string; body?: string }) {
  return (
    <div className="empty">
      <span className="big" aria-hidden="true">🎁</span>
      <h3>{title ?? t(locale, "لا عروض هنا بعد", "No offers here yet")}</h3>
      <p>{body ?? t(locale,
        "التحديث اليومي 8:00 صباحًا بتوقيت سلطنة عُمان — أنشئ حسابًا وفعّل الإشعارات ليصلك كل تطبيق مدفوع يصير مجانيًا فور رصده.",
        "Daily update at 8:00 AM Oman time — create an account and enable notifications to catch every paid app that goes free.")}</p>
      <p style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", margin: 0 }}>
        <Link className="btn" href={`/${locale}/auth/register`}>
          {t(locale, "فعّل التنبيهات مجانًا", "Enable free alerts")}</Link>
        <Link className="btn ghost" href={`/${locale}/our-apps`}>
          {t(locale, "جرّب تطبيقاتنا وألعابنا", "Try our apps & games")}</Link>
      </p>
    </div>
  );
}
