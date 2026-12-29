import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rank?: number;
}

export default function AmazonProductCard({ product, rank }: AmazonProductCardProps) {
  return (
    <article
      data-reveal=""
      className="spot rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-lg sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rank === "number" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                #{rank}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {product.priceRange && (
              <span className="inline-flex rounded-full bg-[#ece0d8] px-3 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]/80">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="text-xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-2xl">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">
            Ideal para: <span className="text-[#100d0c]/85">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
        />
      </div>

      {(product.capacitySpec || product.dimensionsSpec) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.capacitySpec && (
            <span className="rounded-lg bg-[#ece0d8]/75 px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Carga: {product.capacitySpec}
            </span>
          )}
          {product.dimensionsSpec && (
            <span className="rounded-lg bg-[#ece0d8]/75 px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Medidas: {product.dimensionsSpec}
            </span>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <ul className="mt-4 grid gap-2 border-y border-[#100d0c]/10 py-4 text-sm text-[#100d0c]/85 sm:grid-cols-2">
          {product.keySpecs.map((spec, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8101a]" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-base leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-[#f3f8f4] p-4 border border-[#1f5f3b]/15">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1f5f3b]">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {product.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-[#1f5f3b]">✓</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-[#fdf3f2] p-4 border border-[#c8101a]/15">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {product.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-[#c8101a]">✕</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-xs text-[#100d0c]/60">
          Enlace directo a Amazon con disponibilidad y precio actualizados.
        </p>
        <AmazonButton
          compact
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
        />
      </div>
    </article>
  );
}
