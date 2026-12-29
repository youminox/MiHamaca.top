import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio | ${SITE_DOMAIN}`,
  description: `Índice completo de secciones, categorías y guías activas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[1040px]">
        <header className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
          <h1 className="ravel-h text-4xl sm:text-5xl">Mapa del sitio.</h1>
          <p className="mt-3 text-base text-[#100d0c]/80">
            Acceso directo a todas las secciones principales, categorías temáticas y guías activas
            indexables de {SITE_DOMAIN}.
          </p>
        </header>

        <section className="mt-8 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="ravel-h text-2xl sm:text-3xl">Secciones principales</h2>
          <ul className="mt-4 grid gap-2 text-sm font-bold text-[#0a2a9c] sm:grid-cols-2 lg:grid-cols-3">
            <li><Link href="/" className="hover:text-[#c8101a] hover:underline">Portada ({SITE_DOMAIN})</Link></li>
            <li><Link href="/selector-de-hamacas/" className="hover:text-[#c8101a] hover:underline">Selector Interactivo de Hamacas</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c8101a] hover:underline">Todas las Guías y Comparativas</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a] hover:underline">CARLOS EDEN LINGAN BORJA</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a] hover:underline">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a] hover:underline">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a] hover:underline">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a] hover:underline">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c8101a] hover:underline">Aviso Legal y Contacto</Link></li>
          </ul>
        </section>

        <div className="mt-8 space-y-6">
          {CLUSTERS.map((cluster) => {
            const active = getPublishedArticlesByCluster(cluster.id);
            return (
              <section
                key={cluster.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-black text-[#100d0c]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                      {cluster.name}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#7a4a00]">
                    {active.length} guías activas
                  </span>
                </div>
                {active.length > 0 && (
                  <ul className="mt-4 grid gap-2 text-sm text-[#100d0c]/85 sm:grid-cols-2">
                    {active.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`} className="hover:text-[#c8101a] hover:underline">
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
