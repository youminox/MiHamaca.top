import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Divulgación oficial del Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <div className="bg-[#ece0d8] pt-28 pb-20 sm:pt-32">
      <div className="wrap max-w-[900px]">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10 space-y-6">
          <h1 className="ravel-h text-4xl sm:text-5xl">Aviso de Afiliados de Amazon.</h1>

          <div className="rounded-2xl border-l-4 border-[#c8101a] bg-[#f9f4f0] p-5 text-base font-bold text-[#100d0c]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
            adscritas que cumplen los requisitos aplicables.
          </div>

          <section className="space-y-3 text-base leading-relaxed text-[#100d0c]/85">
            <p>
              <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
                {LEGAL_OWNER.name}
              </Link>{" "}
              ({LEGAL_OWNER.address} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#0a2a9c]">
                {LEGAL_OWNER.email}
              </a>
              ), participa en el Programa de Afiliados de Amazon Services LLC y Amazon EU, un
              programa de publicidad para afiliados diseñado para ofrecer a sitios web un modo de
              obtener comisiones publicitarias mediante enlaces hacia Amazon.es y Amazon.com.
            </p>
            <p>
              El uso de nuestros enlaces de afiliado <strong>nunca incrementa el precio</strong> que
              pagas en Amazon. Las comisiones nos permiten mantener el selector interactivo,
              actualizar nuestras comparativas de hamacas y ofrecer toda la guía sin muro de pago.
            </p>
            <p>
              Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o sus
              filiales. Todos los enlaces salientes hacia Amazon llevan los atributos{" "}
              <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices de Google.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
