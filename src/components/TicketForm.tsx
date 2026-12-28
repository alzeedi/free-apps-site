"use client";
import { useState } from "react";
export default function TicketForm({ locale, appSlug, guest }:
  { locale: "ar" | "en"; appSlug?: string; guest: boolean }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/support/tickets", { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(fd), relatedOurAppSlug: appSlug }) });
    const j = await res.json().catch(() => ({}));
    if (res.ok && j.ticket?.id && !guest) { location.href = `/${locale}/support/${j.ticket.id}`; return; }
    setMsg(res.ok ? (ar ? "وصلتنا رسالتك، سنرد على بريدك ✅" : "Received — we will reply by email ✅")
      : (j.error || (ar ? "حدث خطأ" : "Error")));
  }
  return (<form onSubmit={submit} style={{ maxWidth: 640 }}>
    {guest && <><label>{ar ? "بريدك الإلكتروني" : "Your email"}</label>
      <input name="guestEmail" type="email" required /></>}
    <label>{ar ? "الموضوع" : "Subject"}</label>
    <input name="subject" required maxLength={160} />
    <label>{ar ? "التصنيف" : "Category"}</label>
    <select name="category">
      <option value="general">{ar ? "عام" : "General"}</option>
      <option value="offer">{ar ? "عرض مجاني" : "Free offer"}</option>
      <option value="our-app">{ar ? "تطبيق من تطبيقاتنا" : "Our app"}</option>
      <option value="account">{ar ? "حسابي" : "My account"}</option>
      <option value="bug">{ar ? "مشكلة تقنية" : "Bug"}</option>
    </select>
    <label>{ar ? "تفاصيل المشكلة" : "Details"}</label>
    <textarea name="body" required rows={6} maxLength={5000} />
    <input name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden />
    {msg && <p className="ok">{msg}</p>}
    <p><button className="btn" type="submit">{ar ? "إرسال للإدارة" : "Send to admin"}</button></p>
  </form>);
}
