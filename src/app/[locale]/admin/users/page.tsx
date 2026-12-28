import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isLocale } from "@/lib/utils";
import { notFound } from "next/navigation";
import { UserAdminActions } from "@/components/AdminForms";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { t } from "@/lib/utils";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") redirect(`/${locale}/auth/login`);
  const users = await safe(() => db.user.findMany({ orderBy: { createdAt: "desc" }, take: 200,
    select: { id: true, email: true, name: true, role: true, isDisabled: true, createdAt: true } }), []);
  return (<section><h1>{t(locale, "الأعضاء", "Members")}</h1>
    <table><thead><tr><th>{t(locale, "البريد", "Email")}</th><th>{t(locale, "الاسم", "Name")}</th>
      <th>{t(locale, "الدور", "Role")}</th><th>{t(locale, "الحالة", "Status")}</th><th></th></tr></thead>
      <tbody>{users.map((u) => (<tr key={u.id}><td dir="ltr">{u.email}</td><td>{u.name}</td>
        <td>{u.role}</td><td>{u.isDisabled ? "🚫" : "✅"}</td>
        <td>{u.id !== user.id && <UserAdminActions id={u.id} disabled={u.isDisabled} locale={locale} />}</td>
      </tr>))}</tbody></table></section>);
}
