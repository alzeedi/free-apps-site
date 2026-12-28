import { currentUser, type SessionUser } from "./auth";
export async function requireUser(): Promise<SessionUser | Response> {
  const u = await currentUser();
  return u ?? Response.json({ error: "unauthorized" }, { status: 401 });
}
export async function requireAdmin(): Promise<SessionUser | Response> {
  const u = await currentUser();
  if (!u) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (u.role !== "ADMIN") return Response.json({ error: "forbidden" }, { status: 403 });
  return u;
}
export const isResponse = (v: unknown): v is Response => v instanceof Response;
