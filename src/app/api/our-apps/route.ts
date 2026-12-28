import { listOurApps } from "@/lib/offers";
export async function GET() {
  try { return Response.json({ items: await listOurApps() }); }
  catch { return Response.json({ error: "database unavailable" }, { status: 503 }); }
}
