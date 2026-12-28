"use client";
import { useEffect, useState } from "react";
export default function Countdown({ until, locale }: { until: string; locale: "ar" | "en" }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date(until).getTime();
    const tick = () => setLeft(end - Date.now());
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [until]);
  if (left === null) return <span className="countdown">…</span>;
  if (left <= 0) return <span className="countdown">{locale === "ar" ? "انتهى العرض" : "Offer ended"}</span>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600),
    m = Math.floor((s % 3600) / 60), sec = s % 60;
  const txt = locale === "ar"
    ? `${d ? d + " يوم " : ""}${h} ساعة ${m} دقيقة ${sec} ثانية`
    : `${d ? d + "d " : ""}${h}h ${m}m ${sec}s`;
  return <span className="countdown" dir="auto">⏳ {txt}</span>;
}
