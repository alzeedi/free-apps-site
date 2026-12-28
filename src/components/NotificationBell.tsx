"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function NotificationBell({ locale }: { locale: "ar" | "en" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch("/api/notifications?unread=1").then((r) => r.ok ? r.json() : null)
      .then((j) => j && setCount(j.unread ?? 0)).catch(() => {});
  }, []);
  return (
    <Link className="icon-btn" href={`/${locale}/dashboard/notifications`}
      aria-label={locale === "ar" ? "الإشعارات" : "Notifications"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
      {count > 0 && <span className="bell-dot">{count > 99 ? "99+" : count}</span>}
    </Link>
  );
}
