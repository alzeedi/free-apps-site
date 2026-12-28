import { PLATFORMS } from "@/lib/platforms";
import { t, type Locale } from "@/lib/utils";
export default function OfferFilters({ locale, current, action }:
  { locale: Locale; current: Record<string, string | undefined>; action: string }) {
  return (
    <form className="filters" action={action} method="get">
      <input name="q" defaultValue={current.q ?? ""} placeholder={t(locale, "ابحث عن تطبيق أو لعبة…", "Search apps & games…")} />
      <select name="platform" defaultValue={current.platform ?? ""}>
        <option value="">{t(locale, "كل المنصات", "All platforms")}</option>
        {PLATFORMS.map((p) => <option key={p.code} value={p.code}>{p.icon} {locale === "ar" ? p.nameAr : p.nameEn}</option>)}
      </select>
      <select name="type" defaultValue={current.type ?? ""}>
        <option value="">{t(locale, "تطبيقات وألعاب", "Apps & games")}</option>
        <option value="APP">{t(locale, "تطبيقات فقط", "Apps only")}</option>
        <option value="GAME">{t(locale, "ألعاب فقط", "Games only")}</option>
      </select>
      <select name="discount" defaultValue={current.discount ?? ""}>
        <option value="">{t(locale, "أي خصم", "Any discount")}</option>
        <option value="100">100% — {t(locale, "مجاني بالكامل", "fully free")}</option>
        <option value="75">75%+</option><option value="50">50%+</option>
      </select>
      <select name="ending" defaultValue={current.ending ?? ""}>
        <option value="">{t(locale, "أي مدة متبقية", "Any time left")}</option>
        <option value="24">{t(locale, "ينتهي خلال 24 ساعة", "Ends within 24h")}</option>
        <option value="72">{t(locale, "ينتهي خلال 3 أيام", "Ends within 3 days")}</option>
        <option value="168">{t(locale, "ينتهي خلال أسبوع", "Ends within a week")}</option>
      </select>
      <button className="btn" type="submit">{t(locale, "بحث وتصفية", "Search & filter")}</button>
    </form>
  );
}
