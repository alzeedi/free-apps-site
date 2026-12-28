"use client";
import { useState } from "react";
export default function FavoriteButton({ offerId, locale, initial }: { offerId: string; locale: "ar" | "en"; initial: boolean }) {
  const [fav, setFav] = useState(initial); const [busy, setBusy] = useState(false);
  async function toggle() {
    setBusy(true);
    const res = await fetch("/api/favorites", {
      method: fav ? "DELETE" : "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ offerId }),
    });
    if (res.status === 401) { location.href = `/${locale}/auth/login`; return; }
    if (res.ok) setFav(!fav);
    setBusy(false);
  }
  return <button className="btn ghost" onClick={toggle} disabled={busy}>
    {fav ? "★ " : "☆ "}{locale === "ar" ? (fav ? "في المفضلة — تنبيه قبل الانتهاء مفعّل" : "حفظ في المفضلة + تنبيه") : (fav ? "Favorited — end alert on" : "Save + alert me")}
  </button>;
}
