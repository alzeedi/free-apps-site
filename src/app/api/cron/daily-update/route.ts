// مسار Cron اليومي: Vercel يستدعيه 04:00 UTC = 08:00 مسقط (vercel.json).
// الحماية: Authorization: Bearer <CRON_SECRET> بمقارنة ثابتة الزمن.
// بلا CRON_SECRET مضبوط يرفض المسار كل الطلبات (fail-closed).
import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { runDailyUpdate } from "@/lib/cron-daily";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(header);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function handle(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await runDailyUpdate(db);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("daily-update failed", err);
    return NextResponse.json({ error: "daily update failed" }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
