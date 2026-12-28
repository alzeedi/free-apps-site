"use client";
import { useState } from "react";
import { PLATFORMS } from "@/lib/platforms";
interface Pref { inAppEnabled: boolean; pushEnabled: boolean; emailEnabled: boolean;
  notifyNewOffers: boolean; notifyEndingSoon: boolean; notifyRemoved: boolean;
  endingSoonHours: number; platformCodes: string[] }
export default function PreferencesForm({ locale, initial }: { locale: "ar" | "en"; initial: Pref }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  const check = (name: keyof Pref, label: string) => (
    <label style={{ fontWeight: 400 }}>
      <input type="checkbox" name={name} defaultChecked={!!initial[name]} style={{ width: "auto" }} /> {label}
    </label>);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      inAppEnabled: fd.has("inAppEnabled"), pushEnabled: fd.has("pushEnabled"),
      emailEnabled: fd.has("emailEnabled"), notifyNewOffers: fd.has("notifyNewOffers"),
      notifyEndingSoon: fd.has("notifyEndingSoon"), notifyRemoved: fd.has("notifyRemoved"),
      endingSoonHours: Number(fd.get("endingSoonHours") ?? 12),
      platformCodes: fd.getAll("platformCodes"),
    };
    const res = await fetch("/api/preferences", { method: "PUT",
      headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setMsg(res.ok ? (ar ? "حُفظت التفضيلات ✅" : "Preferences saved ✅") : (ar ? "فشل الحفظ" : "Save failed"));
  }
  return (<form onSubmit={save} style={{ maxWidth: 560 }}>
    <h2>{ar ? "قنوات الإشعار" : "Channels"}</h2>
    {check("inAppEnabled", ar ? "داخل الموقع (الجرس)" : "In-app (bell)")}
    {check("pushEnabled", ar ? "إشعارات المتصفح Push" : "Browser push")}
    {check("emailEnabled", ar ? "البريد الإلكتروني" : "Email")}
    <h2>{ar ? "أنواع التنبيه" : "Alert types"}</h2>
    {check("notifyNewOffers", ar ? "عروض جديدة اليوم" : "New offers today")}
    {check("notifyEndingSoon", ar ? "عروض مفضلتي تنتهي قريبًا" : "My favorites ending soon")}
    {check("notifyRemoved", ar ? "عروض أُزيلت أو عادت مدفوعة" : "Removed / back to paid")}
    <label>{ar ? "تنبيه قبل الانتهاء بـ (ساعة)" : "Alert before ending (hours)"}</label>
    <input name="endingSoonHours" type="number" min={1} max={72} defaultValue={initial.endingSoonHours} />
    <h2>{ar ? "المنصات التي تهمني (فارغ = الكل)" : "Platforms I care about (empty = all)"}</h2>
    {PLATFORMS.map((p) => (
      <label key={p.code} style={{ fontWeight: 400 }}>
        <input type="checkbox" name="platformCodes" value={p.code}
          defaultChecked={initial.platformCodes.includes(p.code)} style={{ width: "auto" }} />
        {" "}{p.icon} {ar ? p.nameAr : p.nameEn}
      </label>))}
    {msg && <p className="ok">{msg}</p>}
    <p><button className="btn" type="submit">{ar ? "حفظ التفضيلات" : "Save preferences"}</button></p>
  </form>);
}
