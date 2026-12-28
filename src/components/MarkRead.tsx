"use client";
export default function MarkRead({ locale }: { locale: "ar" | "en" }) {
  return <p><button className="btn ghost" onClick={async () => {
    await fetch("/api/notifications", { method: "PATCH" }); location.reload();
  }}>{locale === "ar" ? "تعليم الكل كمقروء" : "Mark all read"}</button></p>;
}
