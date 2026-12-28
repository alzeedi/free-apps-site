import { db } from "@/lib/db";
import { isResponse, requireAdmin } from "@/lib/auth-guard";
import { bad, isHttpUrl, isStr, readJson } from "@/lib/validation";
import { slugify } from "@/lib/utils";
export async function GET() {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  return Response.json({ items: await db.ourApp.findMany({ orderBy: { sortOrder: "asc" } }) });
}
export async function POST(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b) return bad("invalid json");
  if (!isStr(b.nameAr, 2, 120) || !isStr(b.nameEn, 2, 120) || !isHttpUrl(b.iconUrl))
    return bad("names and https iconUrl required");
  const data = {
    slug: isStr(b.slug, 2, 100) ? slugify(b.slug as string) : slugify(b.nameEn as string),
    contentType: (b.contentType === "GAME" ? "GAME" : "APP") as never,
    nameAr: b.nameAr as string, nameEn: b.nameEn as string,
    taglineAr: isStr(b.taglineAr, 1, 200) ? b.taglineAr : null,
    taglineEn: isStr(b.taglineEn, 1, 200) ? b.taglineEn : null,
    descriptionAr: isStr(b.descriptionAr, 1, 5000) ? b.descriptionAr : "",
    descriptionEn: isStr(b.descriptionEn, 1, 5000) ? b.descriptionEn : "",
    features: (b.features && typeof b.features === "object") ? b.features : {},
    iconUrl: b.iconUrl as string,
    screenshots: Array.isArray(b.screenshots) ? b.screenshots.filter((s) => isHttpUrl(s)) : [],
    version: isStr(b.version, 1, 32) ? b.version : null,
    downloadLinks: Array.isArray(b.downloadLinks)
      ? b.downloadLinks.filter((l) => l && typeof l === "object" && isHttpUrl((l as {url:unknown}).url)) : [],
    isPublished: b.isPublished !== false,
    sortOrder: Math.floor(Number(b.sortOrder ?? 0)) || 0,
  };
  try {
    const app = isStr(b.id, 1, 64)
      ? await db.ourApp.update({ where: { id: b.id as string }, data })
      : await db.ourApp.create({ data });
    return Response.json({ app }, { status: 201 });
  } catch (e) { return bad(e instanceof Error ? e.message : "failed", 409); }
}
export async function DELETE(req: Request) {
  const u = await requireAdmin(); if (isResponse(u)) return u;
  const b = await readJson(req); if (!b || !isStr(b.id, 1, 64)) return bad("id required");
  await db.ourApp.update({ where: { id: b.id as string }, data: { isPublished: false } });
  return Response.json({ ok: true });
}
