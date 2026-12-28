// تحقق مدخلات بلا مكتبات خارجية — كل API يمر هنا قبل أي كتابة.
export const isEmail = (v: unknown): v is string =>
  typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
export const isStr = (v: unknown, min: number, max: number): v is string =>
  typeof v === "string" && v.trim().length >= min && v.length <= max;
export const isHttpUrl = (v: unknown): v is string => {
  if (typeof v !== "string" || v.length > 2048) return false;
  try { const u = new URL(v); return u.protocol === "https:"; } catch { return false; }
};
export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try { const j = await req.json(); return j && typeof j === "object" ? j : null; } catch { return null; }
}
export const bad = (msg: string, status = 400) => Response.json({ error: msg }, { status });
