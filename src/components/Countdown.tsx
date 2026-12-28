"use client";
import { useEffect, useState } from "react";
function useLeft(until: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date(until).getTime();
    const tick = () => setLeft(end - Date.now());
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [until]);
  return left;
}
const pad = (n: number) => String(n).padStart(2, "0");
export default function Countdown({ until, locale, boxes }:
  { until: string; locale: "ar" | "en"; boxes?: boolean }) {
  const left = useLeft(until);
  if (left === null) return boxes
    ? <div className="count-boxes">{[0, 1, 2, 3].map((i) => (
        <div className="count-box" key={i}><b>--</b><span>…</span></div>))}</div>
    : <span className="countdown">…</span>;
  if (left <= 0) return <span className="countdown urgent">
    {locale === "ar" ? "انتهى العرض" : "Offer ended"}</span>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600),
    m = Math.floor((s % 3600) / 60), sec = s % 60;
  if (boxes) {
    const cells = locale === "ar"
      ? [[d, "يوم"], [h, "ساعة"], [m, "دقيقة"], [sec, "ثانية"]]
      : [[d, "days"], [h, "hours"], [m, "min"], [sec, "sec"]];
    return <div className="count-boxes" aria-live="off">
      {cells.map(([v, label]) => (
        <div className="count-box" key={label as string}>
          <b>{pad(v as number)}</b><span>{label}</span>
        </div>))}
    </div>;
  }
  const txt = locale === "ar"
    ? `${d ? d + " يوم " : ""}${pad(h)}:${pad(m)}:${pad(sec)}`
    : `${d ? d + "d " : ""}${pad(h)}:${pad(m)}:${pad(sec)}`;
  return <span className={`countdown${left < 24 * 3600e3 ? " urgent" : ""}`} dir="ltr">⏳ {txt}</span>;
}
