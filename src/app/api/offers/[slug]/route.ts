import { getOffer } from "@/lib/offers";
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = await getOffer(slug).catch(() => null);
  if (!offer) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(serialize(offer as unknown as Record<string, unknown>));
}

function serialize(o: Record<string, unknown>) {
  return { ...o, originalPrice: String(o.originalPrice), rating: o.rating ? String(o.rating) : null, sizeBytes: o.sizeBytes ? String(o.sizeBytes) : null };
}
