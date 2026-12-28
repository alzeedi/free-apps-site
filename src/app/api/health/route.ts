import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
// فحص صحة بلا أي بيانات حساسة — للاستضافة والمراقبة.
export async function GET() {
  return NextResponse.json({ ok: true, service: "free-apps-site" }, { headers: { "Cache-Control": "no-store" } });
}
