import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/types";
import { SUBTYPE_LABELS } from "@/lib/types";

interface ClusterHubViewProps {
  title: string;
  eyebrow: string;
  description: string;
  articles: ArticleCardDTO[];
  basePath: string;
  page?: number;
  pageSize?: number;
}

export default function ClusterHubView({
  title,
  eyebrow,
  description,
  articles,
  basePath,
  page = 1,
  pageSize = 24,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  const visible = articles.slice(start, start + pageSize);

  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap">
        <nav aria-label="Migas de pan" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65">
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#100d0c]">{title}</span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
            {eyebrow}
          </span>
          <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">{title}.</h1>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">{description}</p>
          <p className="mt-3 font-mono text-xs font-bold text-[#7a4a00]">
            {articles.length} guías activas e indexadas · Página {currentPage} de {totalPages}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              data-reveal=""
              className="spot group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
            >
              {item.requiresImage && item.image ? (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between border-b border-[#100d0c]/8 bg-[#f5ede7] px-5 py-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7a4a00]">
                    {item.type === "transactional" && item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Guía Informativa"}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#100d0c]/55">
                    {item.readTime}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  {item.requiresImage && item.image && (
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                  )}
                  <h2 className="mt-2 text-lg font-black leading-snug tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {item.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#100d0c]/75">
                    {item.metaDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#100d0c]/8 pt-3 text-xs font-bold">
                  <span className="font-mono text-[#100d0c]/55">{item.publishedAt}</span>
                  <span className="font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {currentPage > 1 && (
              <Link
                href={currentPage === 2 ? basePath : `${basePath}?page=${currentPage - 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? basePath : `${basePath}?page=${p}`}
                aria-current={p === currentPage ? "page" : undefined}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-black ${
                  p === currentPage
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                }`}
              >
                {p}
              </Link>
            ))}
            {currentPage < totalPages && (
              <Link
                href={`${basePath}?page=${currentPage + 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
