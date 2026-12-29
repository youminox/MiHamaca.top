import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description: `Términos y Condiciones que regulan el uso del sitio web ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosYCondicionesPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[900px]">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10 space-y-6">
          <h1 className="ravel-h text-4xl sm:text-5xl">Términos y Condiciones.</h1>
          <p className="text-sm font-mono text-[#100d0c]/60">Última actualización: 2026-12-28</p>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">1. Aceptación y titularidad</h2>
            <p>
              El acceso y navegación en <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
                {LEGAL_OWNER.name}
              </Link>{" "}
              (domiciliado en {LEGAL_OWNER.address}; contacto:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#0a2a9c]">
                {LEGAL_OWNER.email}
              </a>
              ), implica la aceptación de estos términos de uso.
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">2. Naturaleza informativa y seguridad</h2>
            <p>
              Las guías de instalación, cálculos de ángulo de suspensión, cargas declaradas y
              recomendaciones del selector interactivo tienen carácter orientativo. Antes de
              perforar muros, vigas o techos para colgar una hamaca o silla suspendida, el usuario
              es responsable de verificar la integridad estructural del soporte y seguir las
              instrucciones de seguridad de cada fabricante.
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">3. Precios y disponibilidad</h2>
            <p>
              {SITE_DOMAIN} no vende productos directamente ni procesa pagos. Los precios, stocks y
              condiciones de envío de los modelos enlazados corresponden exclusivamente a Amazon y
              pueden variar en cualquier momento.
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">4. Propiedad intelectual</h2>
            <p>
              Los textos, estructura editorial, selector interactivo y recursos visuales propios de{" "}
              {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas y nombres comerciales
              citados pertenecen a sus respectivos propietarios.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
