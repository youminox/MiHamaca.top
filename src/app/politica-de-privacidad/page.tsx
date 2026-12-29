import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de Privacidad y tratamiento de datos de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[900px]">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10 space-y-6">
          <h1 className="ravel-h text-4xl sm:text-5xl">Política de Privacidad.</h1>
          <p className="text-sm font-mono text-[#100d0c]/60">Última actualización: 2026-12-28</p>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">1. Responsable del tratamiento</h2>
            <p>
              El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
                {LEGAL_OWNER.name}
              </Link>
              , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#0a2a9c]">
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">2. Datos recopilados y finalidad</h2>
            <p>
              No exigimos registro de usuario para navegar ni usar el selector de hamacas. Cuando
              utilizas el chat de asesoría en línea, se registra un identificador anónimo de sesión
              y tus mensajes exclusivamente para responder tus consultas técnicas sobre hamacas y
              mejorar el servicio. Asimismo, podemos registrar estadísticas agregadas de clics
              salientes hacia enlaces de afiliados con fines analíticos y de rendimiento editorial.
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">3. Publicidad (Google AdSense) y Cookies</h2>
            <p>
              {SITE_DOMAIN} puede mostrar publicidad gestionada por Google AdSense. Google y sus
              socios utilizan cookies para mostrar anuncios basados en visitas anteriores a este u
              otros sitios web. El usuario puede inhabilitar la publicidad personalizada en la
              Configuración de anuncios de Google o gestionar las cookies desde su navegador.
            </p>
          </section>

          <section className="space-y-2 text-base leading-relaxed text-[#100d0c]/85">
            <h2 className="text-xl font-black text-[#100d0c]">4. Derechos del usuario</h2>
            <p>
              Puedes ejercer tus derechos de acceso, rectificación o eliminación de cualquier dato
              asociado a una consulta enviando un correo a{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#0a2a9c]">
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
