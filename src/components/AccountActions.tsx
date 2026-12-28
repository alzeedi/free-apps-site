"use client";
import { useState } from "react";
export default function AccountActions({ locale, name }: { locale: "ar" | "en"; name: string }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/account", { method: "PATCH",
      headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
    setMsg(res.ok ? (ar ? "حُفظ ✅" : "Saved ✅") : (ar ? "فشل الحفظ" : "Save failed"));
  }
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }); location.href = `/${locale}`;
  }
  async function deleteAccount() {
    if (!confirm(ar ? "حذف حسابك وبياناتك بالكامل نهائيًا؟" : "Delete your account and all data permanently?")) return;
    const res = await fetch("/api/account", { method: "DELETE" });
    if (res.ok) location.href = `/${locale}`;
  }
  async function enablePush() {
    try {
      const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!key || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        setMsg(ar ? "إشعارات Push غير مهيأة بعد." : "Push not configured yet."); return;
      }
      const reg = await navigator.serviceWorker.register("/sw.js");
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { setMsg(ar ? "لم تُمنح صلاحية الإشعارات." : "Permission not granted."); return; }
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true,
        applicationServerKey: Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")),
          (c) => c.charCodeAt(0)) });
      const res = await fetch("/api/push/subscribe", { method: "POST",
        headers: { "content-type": "application/json" }, body: JSON.stringify(sub.toJSON()) });
      setMsg(res.ok ? (ar ? "فُعّلت إشعارات Push ✅" : "Push enabled ✅") : (ar ? "فشل التفعيل" : "Failed"));
    } catch { setMsg(ar ? "فشل تفعيل Push" : "Push failed"); }
  }
  return (<div>
    <form onSubmit={save} style={{ maxWidth: 440 }}>
      <label>{ar ? "الاسم" : "Name"}</label>
      <input name="name" defaultValue={name} />
      <label>{ar ? "لغة الإشعارات" : "Notification language"}</label>
      <select name="locale" defaultValue={locale}>
        <option value="ar">العربية</option><option value="en">English</option>
      </select>
      <p><button className="btn" type="submit">{ar ? "حفظ" : "Save"}</button></p>
    </form>
    {msg && <p className="ok">{msg}</p>}
    <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <button className="btn ghost" onClick={enablePush}>🔔 {ar ? "تفعيل إشعارات المتصفح" : "Enable browser push"}</button>
      <button className="btn ghost" onClick={logout}>{ar ? "تسجيل الخروج" : "Log out"}</button>
      <button className="btn danger" onClick={deleteAccount}>{ar ? "حذف حسابي وبياناتي بالكامل" : "Delete my account & data"}</button>
    </p>
  </div>);
}
