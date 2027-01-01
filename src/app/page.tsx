import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelHammockScrollFilm from "@/components/home/RavelHammockScrollFilm";
import RavelHammockShowcaseSection from "@/components/home/RavelHammockShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import HammockInteractiveSelector from "@/components/HammockInteractiveSelector";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Hamacas, Selector de Espacio y Comparativas Amazon`,
  description:
    "Guía especializada en español sobre hamacas para jardín, terraza, dormitorio, playa y camping. Selector interactivo de espacio y carga declarada y comparativas reales de La Siesta, Vivere, Amazonas, Songmics, Tropilex, ENO y Wise Owl en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Hamacas, Sillas Colgantes, Soportes y Camping`,
    description:
      "Calcula el espacio y altura de anclaje exactos para tu hamaca y compara los mejores modelos reales en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué distancia y altura necesito para colgar una hamaca de forma cómoda y segura?",
    a: "Multiplica el largo total de la hamaca por 0,87 para conocer la distancia mínima entre puntos de anclaje (para una hamaca de 350 cm, necesitas unos 305 cm). La altura recomendada de los ganchos es aproximadamente la mitad de esa distancia (150–170 cm), de modo que el punto más bajo quede a 40–50 cm del suelo al sentarte.",
  },
  {
    q: "¿Qué conviene más: hamaca clásica sin barra o hamaca con barra separadora?",
    a: "Las hamacas clásicas sin barra (brasileñas, colombianas o mexicanas) son mucho más estables, envuelven el cuerpo sin riesgo de volcar y permiten dormir en postura diagonal con la espalda recta. Las hamacas con barra quedan siempre abiertas y son ideales para tomar el sol, aunque resultan más inestables al entrar.",
  },
  {
    q: "¿Qué tejido resiste mejor la lluvia y el sol directo en terrazas o jardines?",
    a: "Si la hamaca va a quedar a la intemperie, elige fibras sintéticas de exterior como polipropileno HamacTex (La Siesta), EllTex (Amazonas) o acrílico Sunbrella: ofrecen tacto suave parecido al algodón, secan en minutos tras la lluvia y resisten los rayos UV sin pudrirse.",
  },
  {
    q: "¿Puedo instalar una hamaca en un balcón pequeño o piso de alquiler sin taladrar?",
    a: "Sí. Si dispones de 2,80 a 3,00 m de largo, un combo con soporte metálico autoportante (como Vivere UHSDO9 o Songmics GDC102) evita perforar muros. En balcones estrechos de menos de 2,40 m, una silla colgante de 1 punto o una silla huevo con base independiente aprovecha el espacio vertical.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Hammock Film (700svh) + Fixed Yarn Ball Rail */}
      <RavelHammockScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Braided Cord */}
      <RavelHammockShowcaseSection />

      {/* 3. Interactive Hammock & Space/Load Capacity Selector */}
      <HammockInteractiveSelector publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon Creators API ES Flagship Hammock Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos (< 100 KB) */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de los modelos más vendidos de Vivere, La Siesta, Amazonas, Songmics,
                  ENO, DD Hammocks, sillas colgantes, soportes, tarps y anclajes en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="spot group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 7 Semantic Category Hubs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#f5ede7] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              7 Especialidades Temáticas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora por tipo de hamaca.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((cluster) => {
              const activeCount = countByCluster.get(cluster.id) || 0;
              return (
                <Link
                  key={cluster.id}
                  href={`/categoria/${cluster.id}/`}
                  data-reveal=""
                  className="spot group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl" aria-hidden="true">
                        {cluster.icon}
                      </span>
                      <span className="rounded-full bg-[#ece0d8] px-3 py-1 font-mono text-[11px] font-bold text-[#100d0c]">
                        {activeCount} guías activas
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                      {cluster.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/75">
                      {cluster.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#100d0c]/8 pt-3 font-mono text-[11px] font-bold text-[#7a4a00]">
                    <span>{cluster.heroStat}</span>
                    <span className="text-[#0a2a9c] group-hover:text-[#c8101a]">Explorar →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Informational Technical Guides */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Instalación, Ergonomía y Mantenimiento
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Guías prácticas esenciales.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="spot group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0a2a9c]/50 hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                      Guía Técnica · {info.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/70">
                      {info.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Editorial Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#7a4a00]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#7a4a00]">
              Cómo Evaluamos Cada Hamaca
            </span>
            <h2 className="ravel-h text-3xl sm:text-5xl">
              Criterios reales, cero relleno.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/80">
              En {SITE_DOMAIN} auditamos cada hamaca, silla colgante y soporte verificando el largo
              real de argolla a argolla, el gramaje del tejido en g/m², la cantidad de cordones de
              suspensión, la carga estática certificada (TÜV / OEKO-TEX / GOTS) y la resistencia a
              lluvia y sol UV.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conoce nuestra metodología editorial
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Preguntas Frecuentes sobre Hamacas
            </h3>
            {HOME_FAQS.map((f, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-[#f9f4f0] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                  <span>{f.q}</span>
                  <span className="font-mono text-lg text-[#c8101a] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 border-t border-[#100d0c]/10 pt-3 text-sm leading-relaxed text-[#100d0c]/80">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
