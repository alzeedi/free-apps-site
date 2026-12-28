import { db } from "@/lib/db";
import { destroySession } from "@/lib/auth";
import { isResponse, requireUser } from "@/lib/auth-guard";
import { bad, isStr, readJson } from "@/lib/validation";
export async function PATCH(req: Request) {
  const u = await requireUser(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b) return bad("invalid json");
  const user = await db.user.update({ where: { id: u.id }, data: {
    ...(isStr(b.name, 1, 80) ? { name: b.name } : {}),
    ...(b.locale === "ar" || b.locale === "en" ? { locale: b.locale } : {}),
  }});
  return Response.json({ user: { id: user.id, email: user.email, name: user.name, locale: user.locale } });
}
// حذف الحساب والبيانات بالكامل (Cascade) — تذاكر الدعم تبقى بلا هوية.
export async function DELETE() {
  const u = await requireUser(); if (isResponse(u)) return u;
  await db.user.delete({ where: { id: u.id } });
  await destroySession();
  return Response.json({ ok: true });
}
