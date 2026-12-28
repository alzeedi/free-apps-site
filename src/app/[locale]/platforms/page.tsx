import Link from "next/link";
import { PLATFORMS } from "@/lib/platforms";
import { isLocale, t } from "@/lib/utils";
import { notFound } from "next/navigation";
export default async function PlatformsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  return (<section><h1>{t(locale, "المنصات", "Platforms")}</h1>
    <div className="grid">{PLATFORMS.map((p) => (
      <article className="card" key={p.code} style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>{p.icon}</div>
        <h3><Link href={`/${locale}/platforms/${p.slug}`}>{locale === "ar" ? p.nameAr : p.nameEn}</Link></h3>
        <Link className="btn ghost" href={`/${locale}/platforms/${p.slug}`}>{t(locale, "عروض المنصة", "Platform offers")}</Link>
      </article>))}</div></section>);
}
