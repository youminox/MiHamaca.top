import { NextResponse } from "next/server";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";
import { getPublishedArticleIndex } from "@/lib/articles";

export const revalidate = 86400;

export async function GET() {
  const published = getPublishedArticleIndex();
  const staticUrls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
    { loc: `${SITE_URL}/selector-de-hamacas/`, lastmod: LAUNCH_DATE_ISO, priority: "0.9" },
    { loc: `${SITE_URL}/guias/`, lastmod: LAUNCH_DATE_ISO, priority: "0.8" },
    { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.7" },
    { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
    { loc: `${SITE_URL}/mapa-del-sitio/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
    { loc: `${SITE_URL}/aviso-afiliados-amazon/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
    { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
    { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
    { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3" },
    ...CLUSTERS.map((c) => ({
      loc: `${SITE_URL}/categoria/${c.id}/`,
      lastmod: LAUNCH_DATE_ISO,
      priority: "0.8",
    })),
  ];

  const articleUrls = published.map((a) => ({
    loc: `${SITE_URL}/${a.slug}/`,
    lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
    priority: a.type === "transactional" ? "0.85" : "0.75",
  }));

  const all = [...staticUrls, ...articleUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
