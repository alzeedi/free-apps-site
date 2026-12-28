import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freezo.goldenzo.com").replace(/\/$/, "");
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/ar/admin", "/en/admin", "/ar/dashboard", "/en/dashboard"] },
    sitemap: `${site}/sitemap.xml` };
}
