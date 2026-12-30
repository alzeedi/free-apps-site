"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { statusLabel, type ZoProduct } from "@/lib/zo-catalog";
import { t, type Locale } from "@/lib/utils";
export const productPath = (p: ZoProduct, locale: Locale) =>
  `/${locale}/${p.contentType === "GAME" ? "games" : "apps"}/${p.slug}`;
export default function ZoProductCard({ p, locale }: { p: ZoProduct; locale: Locale }) {
  const [fav, setFav] = useState(false);
  useEffect(() => { try { setFav((JSON.parse(localStorage.getItem("zo-favorites") ?? "[]") as string[]).includes(p.slug)); } catch {} }, [p.slug]);
  const toggle = () => { try {
    const list = JSON.parse(localStorage.getItem("zo-favorites") ?? "[]") as string[];
    const next = list.includes(p.slug) ? list.filter((s) => s !== p.slug) : [...list, p.slug];
    localStorage.setItem("zo-favorites", JSON.stringify(next)); setFav(next.includes(p.slug));
  } catch {} };
  const name = locale === "ar" ? p.nameAr : p.nameEn;
  return (<article className="card">
    <div className="card-top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="icon" src={p.iconUrl} alt={name} loading="lazy" />
      <div style={{ minWidth: 0 }}>
        <h3><Link href={productPath(p, locale)}>{name}</Link></h3>
        <div className="meta"><span className="badge plain">{statusLabel(p.status, locale)}</span>
        {p.version && <span>{t(locale, "إصدار ", "v")}{p.version}</span>}</div>
      </div>
      <button type="button" className="btn ghost small" aria-pressed={fav} onClick={toggle}
        aria-label={t(locale, "المفضلة", "Favorite")}>{fav ? "★" : "☆"}</button>
    </div>
    <p className="desc">{locale === "ar" ? p.taglineAr : p.taglineEn}</p>
    <div className="actions" style={{ marginTop: "auto" }}>
      {p.downloadLinks[0]
        ? <a className="btn green" href={p.downloadLinks[0].url} target="_blank" rel="noopener noreferrer">
            ⬇ {locale === "ar" ? p.downloadLinks[0].labelAr : p.downloadLinks[0].labelEn}</a>
        : <span className="badge soon">{statusLabel(p.status, locale)}</span>}
      <Link className="btn ghost" href={productPath(p, locale)}>{t(locale, "التفاصيل", "Details")}</Link>
    </div>
  </article>);
}
