import { listOffers } from "@/lib/offers";
export async function GET(req: Request) {
  const u = new URL(req.url); const p = u.searchParams;
  try {
    const r = await listOffers({ platform: p.get("platform") ?? undefined,
      type: p.get("type") ?? undefined, q: p.get("q") ?? undefined,
      minDiscount: p.get("discount") ? Number(p.get("discount")) : undefined,
      endingWithinHours: p.get("ending") ? Number(p.get("ending")) : undefined,
      status: p.get("status") ?? undefined,
      page: Number(p.get("page") ?? 1) || 1 });
    return Response.json({ ...r, items: r.items.map(serialize) });
  } catch { return Response.json({ error: "database unavailable" }, { status: 503 }); }
}
export function serialize(o: Record<string, unknown>) {
  return { ...o, originalPrice: String(o.originalPrice),
    rating: o.rating ? String(o.rating) : null,
    sizeBytes: o.sizeBytes ? String(o.sizeBytes) : null };
}
