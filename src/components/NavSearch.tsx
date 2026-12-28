"use client";
import { useEffect, useRef } from "react";
export default function NavSearch({ locale }: { locale: "ar" | "en" }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); ref.current?.focus(); ref.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <form className="nav-search" action={`/${locale}/offers`} method="get" role="search">
      <input ref={ref} name="q" type="search"
        placeholder={locale === "ar" ? "ابحث عن تطبيق أو لعبة…" : "Search apps & games…"}
        aria-label={locale === "ar" ? "بحث" : "Search"} />
      <kbd>Ctrl K</kbd>
    </form>
  );
}
