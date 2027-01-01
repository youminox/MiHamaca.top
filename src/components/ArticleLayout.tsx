import Link from "next/link";
import type { ArticleCardDTO, ArticleData } from "@/lib/types";
import { SUBTYPE_LABELS } from "@/lib/types";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import AmazonButton from "@/components/AmazonButton";

interface ArticleLayoutProps {
  article: ArticleData;
  related: ArticleCardDTO[];
}

function slugifyHeading(text: string, idx: number): string {
  const clean = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || `seccion-${idx + 1}`;
}

export default function ArticleLayout({ article, related }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasPhoto = Boolean(isTransactional && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Análisis de los modelos recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    if ((sec.level || 2) === 2) {
      tocItems.push({
        id: sec.id || slugifyHeading(sec.heading, idx),
        label: sec.heading,
      });
    }
  });
  if (article.buyersGuide) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <>
      <ReadingProgress />
      <article className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
        <div className="wrap max-w-[1040px]">
          {/* Breadcrumbs */}
          <nav
            aria-label="Migas de pan"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#100d0c]">{article.title}</span>
          </nav>

          {/* Affiliate Transparency Disclosure near top */}
          <div className="mb-6 rounded-xl border border-[#100d0c]/12 bg-white/75 px-4 py-2.5 text-xs leading-relaxed text-[#100d0c]/75">
            <strong className="text-[#100d0c]">Transparencia editorial:</strong> {SITE_DOMAIN}{" "}
            analiza modelos reales con criterios independientes. Si compras a través de nuestros
            enlaces hacia Amazon, podemos recibir una comisión de afiliado sin coste adicional para
            ti.{" "}
            <Link href="/aviso-afiliados-amazon/" className="underline hover:text-[#c8101a]">
              Más información
            </Link>
            .
          </div>

          {/* Dual-Variant Header: WITH real WebP photo (strictly 20 transactional) OR crisp typographic header (zero broken/empty imgs) */}
          <header className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              {cluster && (
                <Link
                  href={`/categoria/${cluster.id}/`}
                  className="inline-flex rounded-full bg-[#100d0c] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8] hover:bg-[#c8101a]"
                >
                  {cluster.shortName}
                </Link>
              )}
              <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                {isTransactional && article.transactionalSubtype
                  ? SUBTYPE_LABELS[article.transactionalSubtype]
                  : "Guía Técnica"}
              </span>
              <span className="font-mono text-xs font-bold text-[#100d0c]/55">
                {article.readTime} · Actualizado {article.updatedAt}
              </span>
            </div>

            <h1 className="ravel-h mt-4 text-3xl leading-[0.98] sm:text-5xl">{article.title}</h1>

            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80 sm:text-lg">
              {article.metaDescription}
            </p>

            {/* Technical spec badges strip if present */}
            {article.hammockSpecBadge && (
              <div className="mt-5 flex flex-wrap gap-2">
                {article.hammockSpecBadge.capacityKg && (
                  <span className="rounded-lg bg-[#ece0d8] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
                    Carga: {article.hammockSpecBadge.capacityKg}
                  </span>
                )}
                {article.hammockSpecBadge.totalLengthCm && (
                  <span className="rounded-lg bg-[#ece0d8] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
                    Largo: {article.hammockSpecBadge.totalLengthCm}
                  </span>
                )}
                {article.hammockSpecBadge.fabricMaterial && (
                  <span className="rounded-lg bg-[#ece0d8] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
                    Tejido: {article.hammockSpecBadge.fabricMaterial}
                  </span>
                )}
                {article.hammockSpecBadge.mountType && (
                  <span className="rounded-lg bg-[#ece0d8] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
                    Montaje: {article.hammockSpecBadge.mountType}
                  </span>
                )}
              </div>
            )}

            {/* Photo ONLY rendered for the 20 verified transactional articles with requiresImage: true */}
            {hasPhoto && article.image && (
              <figure className="mt-7 overflow-hidden rounded-[1.5rem] border border-[#100d0c]/10 bg-[#e0d4ce]">
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 840}
                  height={article.imageHeight || 560}
                  className="aspect-[3/2] w-full object-cover"
                />
              </figure>
            )}

            {/* E-E-A-T Author & Editorial Review Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-5 text-xs text-[#100d0c]/75">
              <div>
                Revisado por el{" "}
                <Link href="/sobre-nosotros/" className="font-black text-[#100d0c] underline">
                  Equipo Editorial de {SITE_DOMAIN}
                </Link>{" "}
                · Dirección:{" "}
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="font-black text-[#100d0c] underline hover:text-[#c8101a]"
                >
                  {LEGAL_OWNER.shortName}
                </Link>
              </div>
              <Link
                href="/selector-de-hamacas/"
                className="font-mono font-bold text-[#0a2a9c] underline hover:text-[#c8101a]"
              >
                Abrir Selector de Espacio y Carga →
              </Link>
            </div>
          </header>

          {/* Direct Answer / Quick Verdict Box (Featured Snippet + AI Overview optimized) */}
          <section
            data-reveal=""
            className="mt-8 rounded-[1.5rem] border-l-4 border-[#c8101a] bg-white p-6 shadow-sm sm:p-7"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              {isTransactional ? "Veredicto Rápido" : "Respuesta Directa y Puntos Clave"}
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-[#100d0c] sm:text-lg">
              {article.directAnswer}
            </p>
            {isTransactional && article.products && article.products[0] && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
                <p className="text-sm font-black text-[#100d0c]">
                  Destacado:{" "}
                  <span className="text-[#0a2a9c]">{article.products[0].name}</span>
                </p>
                <AmazonButton
                  compact
                  queryES={article.products[0].queryES}
                  queryUS={article.products[0].queryUS}
                  asinES={article.products[0].asinES}
                  asinUS={article.products[0].asinUS}
                />
              </div>
            )}
          </section>

          {/* Table of Contents (TOC) with Jump Links */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-6 rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f5ede7] p-5 sm:p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                En esta guía encontrarás
              </p>
              <ol className="mt-3 grid gap-2 text-sm font-bold text-[#100d0c] sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-baseline gap-2 transition-colors hover:text-[#c8101a]"
                    >
                      <span className="font-mono text-xs text-[#c8101a]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Top Quick Comparison Table (Above-the-fold conversion block for Transactional pages; static price columns stripped per Amazon Associates compliance) */}
          {article.comparisonTable && (() => {
            const visibleColIndices = article.comparisonTable.headers
              .map((h, i) => ({ h, i }))
              .filter(({ h }) => !/^precio\b/i.test(h.trim()))
              .map(({ i }) => i);
            if (visibleColIndices.length === 0) return null;
            return (
              <section id="tabla-comparativa" className="mt-10 scroll-mt-24">
                <h2 className="ravel-h text-2xl sm:text-4xl">Tabla comparativa rápida.</h2>
                <div className="mt-4 overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    {article.comparisonTable.caption && (
                      <caption className="border-b border-[#100d0c]/10 bg-[#f5ede7] px-5 py-3 text-left font-mono text-xs font-bold text-[#100d0c]/75">
                        {article.comparisonTable.caption}
                      </caption>
                    )}
                    <thead className="bg-[#100d0c] text-[#ece0d8]">
                      <tr>
                        {visibleColIndices.map((colIdx) => (
                          <th key={colIdx} className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                            {article.comparisonTable!.headers[colIdx]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#100d0c]/10">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#f9f4f0]">
                          {visibleColIndices.map((colIdx, renderIdx) => (
                            <td
                              key={colIdx}
                              className={`px-4 py-3.5 ${
                                renderIdx === 0 ? "font-black text-[#100d0c]" : "text-[#100d0c]/80"
                              }`}
                            >
                              {row[colIdx] ?? ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })()}

          {/* Transactional Products Block (Live Amazon Creators API ES + Tarjetas/Tabla toggle) */}
          {isTransactional && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-12 scroll-mt-24">
              <AmazonLiveComparisonBlock
                products={article.products}
                showRanks
                heading={
                  article.transactionalSubtype === "single-product"
                    ? "Modelo protagonista y alternativas directas."
                    : "Análisis detallado de los modelos seleccionados."
                }
              />
            </section>
          )}

          {/* Main Editorial Sections */}
          <div className="mt-12 space-y-10">
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading, idx);
              const isH3 = sec.level === 3;
              return (
                <section key={secId + idx} id={secId} className="scroll-mt-24 space-y-4">
                  {isH3 ? (
                    <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="ravel-h text-2xl sm:text-4xl">{sec.heading}</h2>
                  )}

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base leading-relaxed text-[#100d0c]/85 sm:text-[17px]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-2xl border border-[#100d0c]/10 bg-white/80 p-5 text-base text-[#100d0c]/85">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#c8101a]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border border-[#0a2a9c]/20 bg-[#eef2ff] p-5 text-sm leading-relaxed text-[#100d0c]">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5">{sec.callout.text}</p>
                    </div>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border border-[#100d0c]/12 bg-white shadow-sm">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        {sec.table.caption && (
                          <caption className="border-b border-[#100d0c]/10 bg-[#f5ede7] px-4 py-2.5 text-left font-mono text-xs font-bold text-[#100d0c]/75">
                            {sec.table.caption}
                          </caption>
                        )}
                        <thead className="bg-[#100d0c] text-[#ece0d8]">
                          <tr>
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-4 py-3 font-mono text-xs font-bold uppercase">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#100d0c]/10">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#f9f4f0]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 ${
                                    cIdx === 0 ? "font-bold text-[#100d0c]" : "text-[#100d0c]/80"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Contextual Amazon Product Cards for Informational Articles */}
          {!isTransactional && article.products && article.products.length > 0 && (
            <section className="mt-12">
              <AmazonLiveComparisonBlock
                products={article.products}
                showRanks={false}
                heading="Equipamiento recomendado en Amazon para esta guía."
              />
            </section>
          )}

          {/* Buyer's Guide Block */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-12 scroll-mt-24 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                Criterios Prácticos de Elección
              </p>
              <h2 className="ravel-h mt-2 text-2xl sm:text-4xl">{article.buyersGuide.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#100d0c]/85">
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* Interactive FAQ Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-12 scroll-mt-24">
              <h2 className="ravel-h text-2xl sm:text-4xl">Preguntas frecuentes.</h2>
              <div className="mt-5 space-y-3">
                {article.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                      <span>{faq.question}</span>
                      <span className="font-mono text-lg text-[#c8101a] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 border-t border-[#100d0c]/8 pt-3 text-sm leading-relaxed text-[#100d0c]/80 sm:text-base">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Progressive Dynamic Interlinking (Strictly Published Articles Only) */}
          {related.length > 0 && (
            <section className="mt-16 border-t border-[#100d0c]/12 pt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className="ravel-h text-2xl sm:text-4xl">Guías relacionadas en este cluster.</h2>
                {cluster && (
                  <Link href={`/categoria/${cluster.id}/`} className="more">
                    Ver todo en {cluster.shortName}
                  </Link>
                )}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#100d0c]/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#c8101a]/55 hover:shadow-md"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                        {item.type === "transactional" && item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Guía Informativa"}
                      </span>
                      <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
