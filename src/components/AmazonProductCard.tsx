"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  formatFetchedAtEs,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rank?: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  loadingLive?: boolean;
}

export default function AmazonProductCard({
  product,
  rank,
  region: regionProp,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  loadingLive = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>(regionProp || "ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) {
      setInternalRegion(regionProp);
      return;
    }
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setInternalRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  const region = regionProp || internalRegion;
  const isES = region === "ES";

  const activeVariation =
    isES && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const isLiveES = Boolean(isES && (activeVariation || liveItem));
  const priceDisplay = isLiveES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;
  const listPriceDisplay = isLiveES
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;
  const savingsPercentage = isLiveES
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage ?? null
    : null;
  const inStock = isLiveES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const isOutOfStock = isLiveES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const imageUrl = isLiveES
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  const liveUrl = isLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const fetchedLabel = isLiveES && priceDisplay ? formatFetchedAtEs(liveItem?.fetched_at) : null;

  const activeAsinES = isLiveES
    ? activeVariation?.asin || liveItem?.asin || product.asinES
    : product.asinES;

  const inStockAlternatives = isES
    ? alternatives.filter(
        (alt) => alt.in_stock && alt.asin !== (activeVariation?.asin || liveItem?.asin)
      )
    : [];

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  return (
    <article
      data-reveal=""
      className="spot rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-lg sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        {/* Live HD Amazon Photo in clean white frame (ES live only) */}
        {imageUrl && !imgFailed && (
          <a
            href={liveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-36 w-full shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3 transition-transform hover:scale-[1.02] sm:h-40 sm:w-40"
          >
            <img
              src={imageUrl}
              alt={liveItem?.title || product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1 space-y-2">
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
            {/* Strict Hybrid Mode: live stock badge ONLY when ES & live */}
            {isLiveES && priceDisplay && inStock && !isOutOfStock && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f7ef] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1f5f3b]">
                ✓ En stock
              </span>
            )}
            {isLiveES && isOutOfStock && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                Temporalmente sin stock
              </span>
            )}
          </div>

          <h3 className="text-xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-2xl">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">
            Ideal para: <span className="text-[#100d0c]/85">{product.bestFor}</span>
          </p>

          {/* Strict Hybrid Mode: Live EUR price ONLY when region === "ES" && live && price_display */}
          {isLiveES && priceDisplay && (
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                {priceDisplay}
              </span>
              {listPriceDisplay && listPriceDisplay !== priceDisplay && (
                <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                  {listPriceDisplay}
                </span>
              )}
              {typeof savingsPercentage === "number" && savingsPercentage > 0 && (
                <span className="inline-flex rounded-full bg-[#1f5f3b] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  -{savingsPercentage}%
                </span>
              )}
            </div>
          )}

          {loadingLive && isES && !priceDisplay && (
            <div className="h-5 w-36 animate-pulse rounded-md bg-[#ece0d8]/80" aria-hidden="true" />
          )}
        </div>

        <div className="shrink-0">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={activeAsinES}
            asinUS={product.asinUS}
            liveUrl={liveUrl}
            label={
              isLiveES && isOutOfStock
                ? "Ver disponibilidad en Amazon.es"
                : undefined
            }
          />
        </div>
      </div>

      {/* Interactive GetVariations Selector (ES live when variations.length > 1) */}
      {isES && variations.length > 1 && (
        <div className="mt-4 rounded-xl border border-[#100d0c]/10 bg-[#faf6f3] p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7a4a00]">
            Opciones disponibles en Amazon.es
            {variationDimensions.length > 0 ? ` (${variationDimensions.join(" / ")})` : ""}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {variations.slice(0, 8).map((v) => {
              const isSelected = activeVariation
                ? activeVariation.asin === v.asin
                : liveItem?.asin === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#c8101a] bg-[#c8101a] text-white"
                      : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                  }`}
                >
                  <span className="max-w-[160px] truncate">{v.label}</span>
                  {v.price_display && (
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-white/90" : "text-[#1f5f3b]"
                      }`}
                    >
                      {v.price_display}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Out-of-stock amber alert + automatic in-stock alternatives via SearchItems */}
      {isLiveES && isOutOfStock && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
          <p className="text-xs font-black uppercase tracking-wide text-amber-900">
            ⚠ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs text-amber-900/85">
            Este modelo aparece actualmente agotado o sin oferta directa.
            {inStockAlternatives.length > 0
              ? " Aquí tienes alternativas equivalentes en stock ahora mismo:"
              : " Puedes comprobar si han repuesto unidades o valorar otro modelo de nuestra comparativa."}
          </p>
          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {inStockAlternatives.slice(0, 2).map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || `https://www.amazon.es/dp/${alt.asin}?tag=charlielingan-21`}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                      {alt.title || alt.asin}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#100d0c]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-bold text-[#1f5f3b]">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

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
        <div className="rounded-xl border border-[#1f5f3b]/15 bg-[#f3f8f4] p-4">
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
        <div className="rounded-xl border border-[#c8101a]/15 bg-[#fdf3f2] p-4">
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
          {fetchedLabel
            ? `Precio y disponibilidad en Amazon.es comprobados el ${fetchedLabel}. Sujetos a cambios.`
            : "Enlace directo a Amazon para consultar precio y disponibilidad actuales."}
        </p>
        <AmazonButton
          compact
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsinES}
          asinUS={product.asinUS}
          liveUrl={liveUrl}
        />
      </div>
    </article>
  );
}
