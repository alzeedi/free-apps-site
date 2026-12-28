"use client";
import { useState } from "react";
import { PLATFORMS } from "@/lib/platforms";

async function post(url: string, body: unknown, method = "POST") {
  const res = await fetch(url, { method, headers: { "content-type": "application/json" },
    body: JSON.stringify(body) });
  const j = await res.json().catch(() => ({}));
  return { ok: res.ok, j };
}

export function OfferAdminForm({ locale }: { locale: "ar" | "en" }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const b = Object.fromEntries(fd) as Record<string, string>;
    const { ok, j } = await post("/api/admin/offers", {
      ...b, originalPrice: Number(b.originalPrice), discountPercent: Number(b.discountPercent || 100),
      rating: b.rating ? Number(b.rating) : null,
      screenshots: b.screenshots ? b.screenshots.split("\n").map((s) => s.trim()).filter(Boolean) : [],
      freeUntil: new Date(b.freeUntil).toISOString(),
    });
    setMsg(ok ? (ar ? "أُضيف العرض ✅" : "Offer added ✅") : (j.error || "error"));
    if (ok) setTimeout(() => location.reload(), 800);
  }
  return (<form onSubmit={submit}>
    <div className="row">
      <div><label>{ar ? "العنوان بالعربية" : "Title (Arabic)"}</label><input name="titleAr" required /></div>
      <div><label>{ar ? "العنوان بالإنجليزية" : "Title (English)"}</label><input name="titleEn" required /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "الوصف بالعربية" : "Description (Arabic)"}</label><textarea name="descriptionAr" required rows={3} /></div>
      <div><label>{ar ? "الوصف بالإنجليزية" : "Description (English)"}</label><textarea name="descriptionEn" required rows={3} /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "المنصة" : "Platform"}</label>
        <select name="platformCode">{PLATFORMS.map((p) =>
          <option key={p.code} value={p.code}>{p.icon} {ar ? p.nameAr : p.nameEn}</option>)}</select></div>
      <div><label>{ar ? "المتجر الرسمي" : "Official store"}</label>
        <select name="store">
          {["APP_STORE","GOOGLE_PLAY","MICROSOFT_STORE","STEAM","EPIC_GAMES","GOG","MAC_APP_STORE","PLAYSTATION_STORE","XBOX_STORE","NINTENDO_ESHOP"]
            .map((s) => <option key={s} value={s}>{s}</option>)}
        </select></div>
    </div>
    <div className="row">
      <div><label>{ar ? "النوع" : "Type"}</label>
        <select name="contentType"><option value="APP">{ar ? "تطبيق" : "App"}</option>
          <option value="GAME">{ar ? "لعبة" : "Game"}</option></select></div>
      <div><label>{ar ? "المطور" : "Developer"}</label><input name="developerName" /></div>
    </div>
    <label>{ar ? "رابط صفحة المتجر الرسمي فقط" : "Official store URL only"}</label>
    <input name="storeUrl" type="url" required dir="ltr" />
    <label>{ar ? "رابط الأيقونة (https)" : "Icon URL (https)"}</label>
    <input name="iconUrl" type="url" required dir="ltr" />
    <label>{ar ? "لقطات الشاشة — رابط في كل سطر" : "Screenshots — one URL per line"}</label>
    <textarea name="screenshots" rows={2} dir="ltr" />
    <div className="row">
      <div><label>{ar ? "السعر الأصلي قبل العرض" : "Original price"}</label>
        <input name="originalPrice" type="number" step="0.01" min="0" required /></div>
      <div><label>{ar ? "العملة" : "Currency"}</label><input name="currency" defaultValue="USD" maxLength={3} /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "نسبة الخصم %" : "Discount %"}</label>
        <input name="discountPercent" type="number" min="0" max="100" defaultValue={100} /></div>
      <div><label>{ar ? "التقييم 0-5" : "Rating 0-5"}</label>
        <input name="rating" type="number" step="0.1" min="0" max="5" /></div>
    </div>
    <label>{ar ? "نهاية المجانية (بتوقيت جهازك)" : "Free until (your device time)"}</label>
    <input name="freeUntil" type="datetime-local" required />
    {msg && <p className="ok">{msg}</p>}
    <p><button className="btn" type="submit">{ar ? "إضافة العرض" : "Add offer"}</button></p>
  </form>);
}

export function ArchiveOfferButton({ id, locale }: { id: string; locale: "ar" | "en" }) {
  return <button className="btn danger" onClick={async () => {
    if (!confirm(locale === "ar" ? "أرشفة العرض (أُزيل/عاد مدفوعًا)؟" : "Archive offer?")) return;
    await post("/api/admin/offers", { id }, "DELETE"); location.reload();
  }}>{locale === "ar" ? "أرشفة" : "Archive"}</button>;
}

export function OurAppAdminForm({ locale }: { locale: "ar" | "en" }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const b = Object.fromEntries(fd) as Record<string, string>;
    const { ok, j } = await post("/api/admin/our-apps", {
      ...b,
      features: { ar: b.featuresAr.split("\n").filter(Boolean), en: b.featuresEn.split("\n").filter(Boolean) },
      downloadLinks: b.downloadUrl ? [{ url: b.downloadUrl, labelAr: b.downloadLabelAr, labelEn: b.downloadLabelEn }] : [],
    });
    setMsg(ok ? (ar ? "حُفظ ✅" : "Saved ✅") : (j.error || "error"));
    if (ok) setTimeout(() => location.reload(), 800);
  }
  return (<form onSubmit={submit}>
    <div className="row">
      <div><label>{ar ? "الاسم بالعربية" : "Name (Arabic)"}</label><input name="nameAr" required /></div>
      <div><label>{ar ? "الاسم بالإنجليزية" : "Name (English)"}</label><input name="nameEn" required /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "وصف قصير عربي" : "Tagline (Arabic)"}</label><input name="taglineAr" /></div>
      <div><label>{ar ? "وصف قصير إنجليزي" : "Tagline (English)"}</label><input name="taglineEn" /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "الوصف الكامل عربي" : "Description (Arabic)"}</label><textarea name="descriptionAr" rows={3} /></div>
      <div><label>{ar ? "الوصف الكامل إنجليزي" : "Description (English)"}</label><textarea name="descriptionEn" rows={3} /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "المميزات — نقطة في كل سطر" : "Features — one per line"}</label><textarea name="featuresAr" rows={3} /></div>
      <div><label>Features (English)</label><textarea name="featuresEn" rows={3} /></div>
    </div>
    <div className="row">
      <div><label>{ar ? "رابط الأيقونة" : "Icon URL"}</label><input name="iconUrl" type="url" required dir="ltr" /></div>
      <div><label>{ar ? "الإصدار" : "Version"}</label><input name="version" /></div>
    </div>
    <label>{ar ? "رابط التحميل" : "Download URL"}</label><input name="downloadUrl" type="url" dir="ltr" />
    <div className="row">
      <div><label>{ar ? "نص زر التحميل عربي" : "Download label (Arabic)"}</label><input name="downloadLabelAr" /></div>
      <div><label>{ar ? "نص زر التحميل إنجليزي" : "Download label (English)"}</label><input name="downloadLabelEn" /></div>
    </div>
    {msg && <p className="ok">{msg}</p>}
    <p><button className="btn" type="submit">{ar ? "حفظ التطبيق" : "Save app"}</button></p>
  </form>);
}

export function BroadcastForm({ locale }: { locale: "ar" | "en" }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const { ok, j } = await post("/api/admin/broadcasts", Object.fromEntries(fd));
    setMsg(ok ? `${ar ? "أُرسل إلى" : "Sent to"} ${j.recipients}` : (j.error || "error"));
  }
  async function runUpdate() {
    const { ok, j } = await post("/api/admin/broadcasts", { action: "run-daily-update" });
    setMsg(ok ? JSON.stringify(j.summary) : (j.error || "error"));
  }
  return (<div>
    <p><button className="btn green" onClick={runUpdate}>
      ▶️ {ar ? "تشغيل التحديث اليومي يدويًا الآن" : "Run daily update manually now"}</button></p>
    <form onSubmit={submit}>
      <div className="row">
        <div><label>{ar ? "عنوان الإشعار عربي" : "Title (Arabic)"}</label><input name="titleAr" required /></div>
        <div><label>{ar ? "عنوان الإشعار إنجليزي" : "Title (English)"}</label><input name="titleEn" required /></div>
      </div>
      <div className="row">
        <div><label>{ar ? "النص عربي" : "Body (Arabic)"}</label><textarea name="bodyAr" required rows={3} /></div>
        <div><label>{ar ? "النص إنجليزي" : "Body (English)"}</label><textarea name="bodyEn" required rows={3} /></div>
      </div>
      <label>{ar ? "رابط داخلي اختياري" : "Optional internal link"}</label>
      <input name="linkUrl" dir="ltr" placeholder="/ar/offers" />
      {msg && <p className="ok" style={{ wordBreak: "break-all" }}>{msg}</p>}
      <p><button className="btn" type="submit">{ar ? "إرسال إشعار جماعي لكل الأعضاء" : "Broadcast to all members"}</button></p>
    </form>
  </div>);
}

export function UserAdminActions({ id, disabled, locale }: { id: string; disabled: boolean; locale: "ar" | "en" }) {
  return <button className="btn ghost" onClick={async () => {
    await post("/api/admin/users", { id, isDisabled: !disabled }, "PATCH"); location.reload();
  }}>{disabled ? (locale === "ar" ? "تفعيل" : "Enable") : (locale === "ar" ? "إيقاف" : "Disable")}</button>;
}
