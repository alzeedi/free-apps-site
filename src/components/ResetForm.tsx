"use client";
import { useState } from "react";
export default function ResetForm({ locale, token }: { locale: "ar" | "en"; token: string }) {
  const ar = locale === "ar"; const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/reset", { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token, password: fd.get("password") }) });
    if (res.ok) location.href = `/${locale}/auth/login`;
    else setMsg(ar ? "الرابط منتهي أو كلمة المرور قصيرة" : "Link expired or password too short");
  }
  return (<form onSubmit={submit} style={{ maxWidth: 440 }}>
    <label>{ar ? "كلمة المرور الجديدة" : "New password"}</label>
    <input name="password" type="password" required minLength={8} autoComplete="new-password" />
    {msg && <p className="error">{msg}</p>}
    <p><button className="btn" type="submit">{ar ? "حفظ كلمة المرور" : "Save password"}</button></p>
  </form>);
}
