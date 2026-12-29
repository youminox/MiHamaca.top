import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import HammockInteractiveSelector from "@/components/HammockInteractiveSelector";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Selector Interactivo de Hamacas, Espacio y Carga Declarada | ${SITE_DOMAIN}`,
  description:
    "Calcula la distancia mínima entre anclajes, la altura exacta para el ángulo ergonómico de 30°, la tracción lateral sobre paredes y encuentra la hamaca ideal en Amazon.",
  alternates: { canonical: `${SITE_URL}/selector-de-hamacas/` },
};

export default function SelectorDeHamacasPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="bg-[#ece0d8] pt-24 pb-16">
      <div className="wrap pb-4">
        <nav className="flex items-center gap-2 text-xs font-bold text-[#100d0c]/65">
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#100d0c]">Selector de Hamacas</span>
        </nav>
      </div>

      <HammockInteractiveSelector publishedSlugs={publishedSlugs} />

      <section className="wrap py-16">
        <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="ravel-h text-3xl sm:text-4xl">
            Tabla de referencia rápida: medidas y alturas.
          </h2>
          <p className="mt-3 text-base text-[#100d0c]/80">
            Valores de referencia para colgar hamacas clásicas sin barra manteniendo la curva en
            sonrisa a 30° y el punto más bajo a 40–50 cm del suelo.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3 font-mono text-xs uppercase">Tipo de hamaca</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase">Largo total</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase">Distancia mín. anclaje</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase">Altura recomendada</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase">Carga habitual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                <tr>
                  <td className="px-4 py-3 font-black">Individual clásica</td>
                  <td className="px-4 py-3">300 cm</td>
                  <td className="px-4 py-3">265–280 cm</td>
                  <td className="px-4 py-3">135–145 cm</td>
                  <td className="px-4 py-3">120 kg</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-black">Doble / Matrimonial</td>
                  <td className="px-4 py-3">350 cm</td>
                  <td className="px-4 py-3">305–325 cm</td>
                  <td className="px-4 py-3">155–165 cm</td>
                  <td className="px-4 py-3">160–200 kg</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-black">Familiar Kingsize XL</td>
                  <td className="px-4 py-3">400 cm</td>
                  <td className="px-4 py-3">355–375 cm</td>
                  <td className="px-4 py-3">175–190 cm</td>
                  <td className="px-4 py-3">200–300 kg</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-black">Camping paracaídas</td>
                  <td className="px-4 py-3">290–320 cm</td>
                  <td className="px-4 py-3">300–450 cm (con correas)</td>
                  <td className="px-4 py-3">150–185 cm</td>
                  <td className="px-4 py-3">180–227 kg</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-black">Silla colgante 1 punto</td>
                  <td className="px-4 py-3">150–185 cm alto</td>
                  <td className="px-4 py-3">Radio libre 90 cm</td>
                  <td className="px-4 py-3">Techo 200–250 cm</td>
                  <td className="px-4 py-3">120–160 kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
