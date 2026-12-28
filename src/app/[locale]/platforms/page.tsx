import Link from "next/link";
import { notFound } from "next/navigation";
import { PLATFORMS } from "@/lib/platforms";
import { isLocale, t } from "@/lib/utils";
export default async function PlatformsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section>
    <span className="eyebrow">🎮 {t(locale, "كل أجهزتك", "All your devices")}</span>
    <h1>{t(locale, "المنصات", "Platforms")}</h1>
    <p className="muted" style={{ maxWidth: 640 }}>
      {t(locale, "اختر منصتك لترى التطبيقات والألعاب المدفوعة التي صارت مجانية عليها الآن.",
        "Pick your platform to see the paid apps & games that are free on it right now.")}</p>
    <div className="grid" style={{ marginTop: 24 }}>{PLATFORMS.map((p) => (
      <article className="card tile" key={p.code}>
        <div className="tile-ic" aria-hidden="true">{p.icon}</div>
        <h3><Link href={`/${locale}/platforms/${p.slug}`}>
          {locale === "ar" ? p.nameAr : p.nameEn}</Link></h3>
        <Link className="btn ghost small" href={`/${locale}/platforms/${p.slug}`}>
          {t(locale, "عروض المنصة", "Platform offers")} <span className="arrow-ic">➜</span></Link>
      </article>))}</div>
  </section>);
}
