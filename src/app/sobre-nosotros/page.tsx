import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, medimos y comparamos hamacas, sillas colgantes, soportes y accesorios de camping en MiHamaca.top.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[920px]">
        <header className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="ravel-h mt-4 text-4xl sm:text-5xl">
            Cómo evaluamos cada hamaca en {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            {SITE_DOMAIN} es una guía editorial independiente en español, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada exclusivamente a hamacas de jardín, terraza,
            dormitorio, playa, sillas suspendidas, soportes y acampada.
          </p>
        </header>

        <div className="mt-8 space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
          <section className="space-y-3">
            <h2 className="ravel-h text-2xl sm:text-3xl">1. Verificación real de catálogo Amazon</h2>
            <p className="text-base leading-relaxed text-[#100d0c]/85">
              Todas nuestras comparativas se basan en modelos reales comercializados en Amazon
              España y Amazon Estados Unidos/Latinoamérica (Vivere, La Siesta, Amazonas, Songmics,
              Tropilex, ENO, Wise Owl, Ticket to the Moon, DD Hammocks, Hennessy, Kammok, OneTigris,
              Outsunny y Sunnydaze). Contrastamos fichas técnicas del fabricante, dimensiones de
              tela frente a largo total de argolla a argolla y valoraciones verificadas a largo
              plazo.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="ravel-h text-2xl sm:text-3xl">2. Cinco ejes técnicos de evaluación</h2>
            <ul className="space-y-2 text-base text-[#100d0c]/85">
              <li>
                <strong>Geometría y espacio real:</strong> distancia mínima de colgado ($0,87 \times
                L$), ancho de tela para postura diagonal y huella en suelo de soportes.
              </li>
              <li>
                <strong>Tejido y climatología:</strong> gramaje en g/m², certificaciones GOTS /
                OEKO-TEX, resistencia UV y velocidad de secado en exterior (HamacTex, EllTex,
                nailon ripstop 210T/40D).
              </li>
              <li>
                <strong>Carga declarada y seguridad:</strong> número de cordones de suspensión,
                costuras triples, homologación TÜV en modelos infantiles y margen frente a carga
                dinámica.
              </li>
              <li>
                <strong>Portabilidad y mantenimiento:</strong> peso en gramos para trekking,
                facilidad de lavado y repuestos disponibles.
              </li>
              <li>
                <strong>Relación calidad-precio honesta:</strong> señalamos siempre los puntos
                débiles reales de cada producto para que elijas con información completa.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="ravel-h text-2xl sm:text-3xl">3. Independencia y contacto</h2>
            <p className="text-base leading-relaxed text-[#100d0c]/85">
              Si detectas un cambio en las especificaciones de un fabricante o deseas sugerir una
              guía, escríbenos a{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#0a2a9c] underline">
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
