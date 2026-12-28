import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import { OurAppAdminForm } from "@/components/AdminForms";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") redirect(`/${locale}/auth/login`);
  const apps = await safe(() => db.ourApp.findMany({ orderBy: { sortOrder: "asc" } }), []);
  return (<section><h1>{t(locale, "إدارة تطبيقاتنا وألعابنا", "Manage our apps & games")}</h1>
    <OurAppAdminForm locale={locale} />
    <h2>{t(locale, "الحالية", "Current")}</h2>
    {apps.map((a) => <article className="card" key={a.id} style={{ marginBottom: 8 }}>
      <strong>{locale === "ar" ? a.nameAr : a.nameEn}</strong>
      <span className="muted"> · {a.slug} · {a.isPublished ? "✅" : "🚫"} · 👁 {a.viewCount}</span>
    </article>)}
  </section>);
}
