import { getOffer, serializeOffer } from "@/lib/offers";
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = await getOffer(slug).catch(() => null);
  if (!offer) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(serializeOffer(offer as unknown as Record<string, unknown>));
}
