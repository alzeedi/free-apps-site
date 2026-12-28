"use client";
import { useState } from "react";
export default function TicketReplyForm({ locale, ticketId }: { locale: "ar" | "en"; ticketId: string }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch(`/api/support/tickets/${ticketId}`, { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
    if (res.ok) location.reload(); else setMsg(ar ? "فشل الإرسال" : "Failed");
  }
  async function close() {
    await fetch(`/api/support/tickets/${ticketId}`, { method: "PATCH",
      headers: { "content-type": "application/json" }, body: JSON.stringify({ status: "CLOSED" }) });
    location.reload();
  }
  return (<form onSubmit={submit} style={{ maxWidth: 640 }}>
    <label>{ar ? "ردك" : "Your reply"}</label>
    <textarea name="body" required rows={4} maxLength={5000} />
    {msg && <p className="error">{msg}</p>}
    <p style={{ display: "flex", gap: 10 }}>
      <button className="btn" type="submit">{ar ? "إرسال الرد" : "Send reply"}</button>
      <button className="btn ghost" type="button" onClick={close}>{ar ? "إغلاق التذكرة" : "Close ticket"}</button>
    </p></form>);
}
