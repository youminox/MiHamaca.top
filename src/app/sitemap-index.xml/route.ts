import { NextResponse } from "next/server";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";
import { getPublishedArticlesByCluster } from "@/lib/articles";

export const revalidate = 86400;

export async function GET() {
  const entries: { loc: string; lastmod: string }[] = [
    { loc: `${SITE_URL}/sitemaps/core`, lastmod: LAUNCH_DATE_ISO },
  ];

  for (const cluster of CLUSTERS) {
    const active = getPublishedArticlesByCluster(cluster.id);
    if (active.length > 0) {
      const latest = active.reduce(
        (acc, a) => (a.releaseAt > acc ? a.releaseAt : acc),
        LAUNCH_DATE_ISO
      );
      entries.push({
        loc: `${SITE_URL}/sitemaps/${cluster.id}`,
        lastmod: latest,
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <sitemap>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
