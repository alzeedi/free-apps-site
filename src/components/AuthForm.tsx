"use client";
import { useState } from "react";
import Link from "next/link";
export default function AuthForm({ locale, mode }: { locale: "ar" | "en"; mode: "login" | "register" | "forgot" }) {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const ar = locale === "ar";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch(`/api/auth/${mode}`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fd)) });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok && mode !== "forgot") { location.href = `/${locale}/dashboard`; return; }
    setMsg(res.ok ? (ar ? "أرسلنا رابطًا لبريدك إن كان الحساب موجودًا." : "If the account exists, we emailed you a link.")
      : (j.error || (ar ? "حدث خطأ" : "Something went wrong")));
  }
  return (<form onSubmit={submit} style={{ maxWidth: 440 }}>
    {mode === "register" && <><label>{ar ? "الاسم" : "Name"}</label>
      <input name="name" autoComplete="name" /></>}
    <label>{ar ? "البريد الإلكتروني" : "Email"}</label>
    <input name="email" type="email" required autoComplete="email" />
    {mode !== "forgot" && <><label>{ar ? "كلمة المرور" : "Password"}</label>
      <input name="password" type="password" required minLength={8}
        autoComplete={mode === "login" ? "current-password" : "new-password"} /></>}
    {msg && <p className="error">{msg}</p>}
    <p><button className="btn" disabled={busy} type="submit">
      {mode === "login" ? (ar ? "تسجيل الدخول" : "Log in")
        : mode === "register" ? (ar ? "إنشاء حساب" : "Create account")
        : (ar ? "إرسال رابط الاستعادة" : "Send reset link")}</button></p>
    <p className="muted">
      {mode !== "login" && <Link href={`/${locale}/auth/login`}>{ar ? "عندي حساب" : "I have an account"}</Link>}
      {mode === "login" && <><Link href={`/${locale}/auth/register`}>{ar ? "حساب جديد" : "New account"}</Link>{" · "}
        <Link href={`/${locale}/auth/forgot-password`}>{ar ? "نسيت كلمة المرور" : "Forgot password"}</Link></>}
    </p>
  </form>);
}
