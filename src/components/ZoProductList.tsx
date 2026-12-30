"use client";
import { useMemo, useState } from "react";
import ZoProductCard from "./ZoProductCard";
import type { ZoProduct, ZoStatus } from "@/lib/zo-catalog";
import { t, type Locale } from "@/lib/utils";
export default function ZoProductList({ products, locale }: { products: ZoProduct[]; locale: Locale }) {
  const [q, setQ] = useState(""); const [status, setStatus] = useState<ZoStatus | "all">("all");
  const [favOnly, setFavOnly] = useState(false);
  const shown = useMemo(() => {
    let favs: string[] = [];
    try { favs = JSON.parse(localStorage.getItem("zo-favorites") ?? "[]"); } catch {}
    return products.filter((p) =>
      (status === "all" || p.status === status) &&
      (!favOnly || favs.includes(p.slug)) &&
      (!q || `${p.nameAr} ${p.nameEn} ${p.taglineAr} ${p.taglineEn}`.toLowerCase().includes(q.toLowerCase())));
  }, [products, q, status, favOnly]);
  return (<>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "22px 0" }}>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder={t(locale, "ابحث بالاسم…", "Search by name…")}
        aria-label={t(locale, "بحث المنتجات", "Search products")} style={{ flex: "1 1 220px" }} />
      <select value={status} onChange={(e) => setStatus(e.target.value as ZoStatus | "all")}
        aria-label={t(locale, "حالة التوفر", "Availability")}>
        <option value="all">{t(locale, "كل الحالات", "All statuses")}</option>
        <option value="available">{t(locale, "متاح", "Available")}</option>
        <option value="beta">{t(locale, "تجريبي", "Beta")}</option>
        <option value="development">{t(locale, "قيد التطوير", "In development")}</option>
        <option value="soon">{t(locale, "قريبًا", "Coming soon")}</option>
      </select>
      <button type="button" className="btn ghost" aria-pressed={favOnly} onClick={() => setFavOnly(!favOnly)}>
        ★ {t(locale, "المفضلة", "Favorites")}</button>
    </div>
    <p className="muted">{shown.length} / {products.length}</p>
    {shown.length
      ? <div className="showcase-grid">{shown.map((p) => <ZoProductCard key={p.slug} p={p} locale={locale} />)}</div>
      : <p className="muted">{t(locale, "لا نتائج مطابقة.", "No matching results.")}</p>}
  </>);
}
