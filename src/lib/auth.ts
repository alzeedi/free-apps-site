import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { db } from "./db";

// كلمات المرور: scrypt بملح عشوائي (مدمج في Node، بلا اعتماديات أصلية).
// الصيغة: scrypt$N$r$p$saltB64$hashB64 — قابلة للترحيل لـ Argon2id لاحقًا.
const scryptAsync = promisify(scrypt) as (p: string, s: Buffer, k: number, o: object) => Promise<Buffer>;
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$16384$8$1$${salt.toString("base64")}$${hash.toString("base64")}`;
}
export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  if (!stored?.startsWith("scrypt$")) return false;
  const [, n, r, p, saltB64, hashB64] = stored.split("$");
  const expected = Buffer.from(hashB64, "base64");
  const actual = await scryptAsync(password, Buffer.from(saltB64, "base64"), expected.length,
    { N: Number(n), r: Number(r), p: Number(p) });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

export const SESSION_COOKIE = "fz_session";
const SESSION_DAYS = 30;

export async function createSession(userId: string) {
  const token = newToken();
  await db.session.create({
    data: { userId, sessionToken: sha256(token), expires: new Date(Date.now() + SESSION_DAYS * 864e5) },
  });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_DAYS * 86400,
  });
}
export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { sessionToken: sha256(token) } }).catch(() => {});
  jar.delete(SESSION_COOKIE);
}
export interface SessionUser { id: string; email: string; name: string | null; role: "USER" | "ADMIN"; locale: string }
export async function currentUser(): Promise<SessionUser | null> {
  try {
    const jar = await cookies();
    const token = jar.get(SESSION_COOKIE)?.value;
    if (!token) return null;
    const s = await db.session.findUnique({
      where: { sessionToken: sha256(token) },
      include: { user: true },
    });
    if (!s || s.expires < new Date() || s.user.isDisabled) return null;
    const u = s.user;
    return { id: u.id, email: u.email, name: u.name, role: u.role, locale: u.locale };
  } catch { return null; }
}
export async function issueVerificationToken(email: string, purpose: "EMAIL_VERIFY" | "PASSWORD_RESET") {
  const token = newToken();
  await db.verificationToken.create({
    data: { identifier: email.toLowerCase(), tokenHash: sha256(token), purpose,
      expiresAt: new Date(Date.now() + 3600e3) },
  });
  return token;
}
export async function consumeVerificationToken(token: string, purpose: string): Promise<string | null> {
  const row = await db.verificationToken.findUnique({ where: { tokenHash: sha256(token) } });
  if (!row || row.purpose !== purpose || row.usedAt || row.expiresAt < new Date()) return null;
  await db.verificationToken.update({ where: { id: row.id }, data: { usedAt: new Date() } });
  return row.identifier;
}
