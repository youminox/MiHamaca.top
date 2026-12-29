import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA — Propietario y Responsable Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), fundador, propietario legal y responsable editorial de MiHamaca.top. Transparencia editorial, contacto directo y trayectoria.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#profilepage`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        name: `CARLOS EDEN LINGAN BORJA — Propietario de ${SITE_DOMAIN}`,
        inLanguage: "es",
        mainEntity: { "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        email: `mailto:${LEGAL_OWNER.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lima",
          addressCountry: "PE",
        },
        url: LEGAL_OWNER.officialSite,
        sameAs: [LEGAL_OWNER.officialSite],
        jobTitle: "Fundador y Responsable Editorial",
        worksFor: {
          "@type": "Organization",
          name: SITE_DOMAIN,
          url: `${SITE_URL}/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
        <div className="wrap max-w-[960px]">
          <nav
            aria-label="Migas de pan"
            className="mb-6 flex items-center gap-2 text-xs font-bold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#100d0c]">{LEGAL_OWNER.name}</span>
          </nav>

          <header className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-12">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Propietario Legal · Fundador · Responsable Editorial
            </span>
            <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#100d0c]/80">
              Titular legal y director editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en{" "}
              <strong>{LEGAL_OWNER.address}</strong>. Esta página acredita de forma pública y
              transparente quién está detrás de nuestras comparativas de hamacas, guías de
              instalación segura y herramientas interactivas.
            </p>

            <div className="mt-6 grid gap-4 border-t border-[#100d0c]/10 pt-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#f5ede7] p-4">
                <p className="font-mono text-[10px] font-bold uppercase text-[#7a4a00]">
                  Titularidad
                </p>
                <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.name}</p>
              </div>
              <div className="rounded-2xl bg-[#f5ede7] p-4">
                <p className="font-mono text-[10px] font-bold uppercase text-[#7a4a00]">
                  Domicilio Legal
                </p>
                <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.address}</p>
              </div>
              <div className="rounded-2xl bg-[#f5ede7] p-4">
                <p className="font-mono text-[10px] font-bold uppercase text-[#7a4a00]">
                  Contacto Directo
                </p>
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="mt-1 inline-block text-sm font-black text-[#0a2a9c] underline hover:text-[#c8101a]"
                >
                  {LEGAL_OWNER.email}
                </a>
              </div>
            </div>
          </header>

          <div className="mt-10 space-y-8">
            <section
              data-reveal=""
              className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10"
            >
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Por qué creamos {SITE_DOMAIN}.
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#100d0c]/85">
                <p>
                  Elegir una hamaca parece una compra sencilla hasta que intentas colgarla en tu
                  terraza, dormitorio o jardín: un modelo demasiado largo termina tocando el suelo,
                  un taco inadecuado en ladrillo hueco cede con el primer balanceo y un algodón sin
                  tratamiento se mancha de moho tras la primera lluvia.
                </p>
                <p>
                  Creamos <strong>{SITE_DOMAIN}</strong> con un propósito práctico y honesto:
                  ayudar a cualquier lector en España y Latinoamérica a resolver esas dudas reales
                  antes de comprar. Por eso combinamos un{" "}
                  <Link
                    href="/selector-de-hamacas/"
                    className="font-black text-[#0a2a9c] underline hover:text-[#c8101a]"
                  >
                    selector interactivo basado en física de suspensión a 30°
                  </Link>{" "}
                  con comparativas transparentes de productos reales de Amazon, detallando tanto sus
                  puntos fuertes como sus limitaciones reales de espacio, tejido y carga declarada.
                </p>
              </div>
            </section>

            <section
              data-reveal=""
              className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10"
            >
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Trayectoria y respaldo de Charlie Lingan.
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#100d0c]/85">
                <p>
                  Mi trabajo editorial y empresarial como <strong>Charlie Lingan</strong> (nombre
                  legal completo: <strong>{LEGAL_OWNER.name}</strong>) se apoya en años de
                  experiencia construyendo negocios digitales, comercio electrónico y proyectos de
                  consumo real en Perú e Hispanoamérica.
                </p>
                <p>
                  Entre las iniciativas empresariales y marcas que respaldan mi trayectoria
                  profesional se encuentran <strong>You Minox</strong>, <strong>Venzzio</strong> y{" "}
                  <strong>Proflimsa</strong>, proyectos que me enseñaron a priorizar especificaciones
                  verificables, claridad para el comprador y atención real a las inquietudes del
                  cliente.
                </p>
                <p>
                  Puedes conocer más sobre mi perfil profesional, mis proyectos actuales y mis
                  publicaciones directamente en mi web oficial{" "}
                  <a
                    href={LEGAL_OWNER.officialSite}
                    className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#0a2a9c]"
                  >
                    charlielingan.com
                  </a>
                  .
                </p>
              </div>
            </section>

            <section
              data-reveal=""
              className="rounded-[1.75rem] border border-[#100d0c]/12 bg-[#100d0c] p-7 text-[#ece0d8] shadow-sm sm:p-10"
            >
              <h2 className="ravel-h text-3xl text-white sm:text-4xl">
                Transparencia, afiliación y contacto directo.
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#ece0d8]/85">
                <p>
                  <strong>{SITE_DOMAIN}</strong> participa en el Programa de Afiliados de Amazon y
                  muestra anuncios de Google AdSense de forma respetuosa para financiar nuestra
                  labor editorial sin cobrar suscripciones al lector. Ninguna marca paga por alterar
                  nuestras valoraciones ni por ocultar defectos técnicos.
                </p>
                <p>
                  Si tienes dudas sobre medidas de instalación, consultas editoriales, sugerencias de
                  modelos o cualquier asunto legal o comercial relacionado con {SITE_DOMAIN}, puedes
                  escribirme directamente a{" "}
                  <a
                    href={`mailto:${LEGAL_OWNER.email}`}
                    className="font-black text-white underline decoration-[#c8101a] decoration-2 underline-offset-4"
                  >
                    {LEGAL_OWNER.email}
                  </a>
                  .
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
