import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal de ${SITE_DOMAIN}: ${LEGAL_OWNER.name}, domiciliado en ${LEGAL_OWNER.address}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[900px]">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10 space-y-6">
          <h1 className="ravel-h text-4xl sm:text-5xl">Aviso Legal y Contacto.</h1>

          <section className="space-y-3 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">Titularidad del sitio web</h2>
            <ul className="space-y-1.5">
              <li>
                <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
              </li>
              <li>
                <strong>Propietario legal:</strong>{" "}
                <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
                  {LEGAL_OWNER.name}
                </Link>
              </li>
              <li>
                <strong>Domicilio:</strong> {LEGAL_OWNER.address}
              </li>
              <li>
                <strong>Correo electrónico de contacto:</strong>{" "}
                <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
                  {LEGAL_OWNER.email}
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">Contacto editorial y legal</h2>
            <p>
              Para cualquier consulta sobre el contenido publicado en {SITE_DOMAIN}, correcciones
              técnicas, derechos de autor o privacidad, escríbenos directamente a{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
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
