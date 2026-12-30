import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { safe } from "@/lib/offers";
import { ZO_PRODUCTS } from "@/lib/zo-catalog";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freezo.goldenzo.com").replace(/\/$/, "");
  const base = ["", "/offers", "/platforms", "/our-apps", "/apps", "/games", "/new", "/coming-soon", "/support"].flatMap((p) =>
    ["ar", "en"].map((l) => ({ url: `${site}/${l}${p}`, changeFrequency: "daily" as const })));
  const offers = await safe(() => db.offer.findMany({
    where: { status: { in: ["ACTIVE", "ENDING_SOON"] } }, select: { slug: true } }), []);
  const apps = await safe(() => db.ourApp.findMany({
    where: { isPublished: true }, select: { slug: true } }), []);
  return [...base,
    ...offers.flatMap((o) => ["ar", "en"].map((l) => ({ url: `${site}/${l}/offers/${o.slug}` }))),
    ...apps.flatMap((a) => ["ar", "en"].map((l) => ({ url: `${site}/${l}/our-apps/${a.slug}` }))),
    ...ZO_PRODUCTS.flatMap((a) => ["ar", "en"].map((l) => ({
      url: `${site}/${l}/${a.contentType === "GAME" ? "games" : "apps"}/${a.slug}` }))),
  ];
}
