"use client";
import { useState } from "react";
export default function FavoriteButton({ offerId, locale, initial, compact }:
  { offerId: string; locale: "ar" | "en"; initial: boolean; compact?: boolean }) {
  const [fav, setFav] = useState(initial); const [busy, setBusy] = useState(false);
  async function toggle() {
    setBusy(true);
    try {
      const res = await fetch("/api/favorites", {
        method: fav ? "DELETE" : "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ offerId }),
      });
      if (res.status === 401) { location.href = `/${locale}/auth/login`; return; }
      if (res.ok) setFav(!fav);
    } finally { setBusy(false); }
  }
  const heart = (
    <svg viewBox="0 0 24 24" fill={fav ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />
    </svg>
  );
  if (compact) return (
    <button className={`fav-btn${fav ? " on" : ""}`} onClick={toggle} disabled={busy} type="button"
      aria-pressed={fav}
      aria-label={locale === "ar" ? "حفظ في المفضلة وتنبيه قبل الانتهاء" : "Save and alert before it ends"}
      title={locale === "ar" ? "مفضلة + تنبيه قبل الانتهاء" : "Favorite + end alert"}>
      {heart}
    </button>
  );
  return (
    <button className="btn ghost" onClick={toggle} disabled={busy} type="button" aria-pressed={fav}>
      <span style={{ width: 18, height: 18, display: "inline-grid" }}>{heart}</span>
      {locale === "ar"
        ? (fav ? "في المفضلة — تنبيه قبل الانتهاء مفعّل" : "حفظ في المفضلة + تنبيه")
        : (fav ? "Favorited — end alert on" : "Save + alert me")}
    </button>
  );
}
