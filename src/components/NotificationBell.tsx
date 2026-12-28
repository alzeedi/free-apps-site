"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function NotificationBell({ locale }: { locale: "ar" | "en" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch("/api/notifications?unread=1").then((r) => r.ok ? r.json() : null)
      .then((j) => j && setCount(j.unread ?? 0)).catch(() => {});
  }, []);
  return <Link href={`/${locale}/dashboard/notifications`} aria-label="notifications">
    🔔{count > 0 ? <span className="badge urgent">{count}</span> : null}</Link>;
}
