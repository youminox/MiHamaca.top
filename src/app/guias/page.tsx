import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Hamacas | ${SITE_DOMAIN}`,
  description:
    "Explora el catálogo activo de análisis de modelos reales de Amazon, rankings pilares y guías técnicas de instalación, lavado y camping en hamaca.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Math.max(1, Number.parseInt(sp?.page || "1", 10) || 1);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las guías de hamacas"
      eyebrow="Archivo Completo Indexado"
      description="Comparativas comerciales con modelos reales de Amazon y guías técnicas de instalación, medidas, ergonomía diagonal, tejidos y mantenimiento."
      articles={published}
      basePath="/guias/"
      page={pageNum}
    />
  );
}
