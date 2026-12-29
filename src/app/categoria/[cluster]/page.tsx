import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLUSTERS, getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return { title: "Categoría no encontrada" };
  return {
    title: `${meta.name} — Guías y Comparativas | ${SITE_DOMAIN}`,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
  };
}

export default async function CategoriaPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { cluster } = await params;
  const sp = await searchParams;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const pageNum = Math.max(1, Number.parseInt(sp?.page || "1", 10) || 1);
  const articles = getPublishedArticlesByCluster(meta.id);

  return (
    <ClusterHubView
      title={meta.name}
      eyebrow={`Cluster Especializado · ${meta.heroStat}`}
      description={meta.description}
      articles={articles}
      basePath={`/categoria/${meta.id}/`}
      page={pageNum}
    />
  );
}
