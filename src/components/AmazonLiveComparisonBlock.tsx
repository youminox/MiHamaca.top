"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatFetchedAtEs,
  normalizeQueryKey,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  showRanks?: boolean;
  heading?: string;
}

interface ResolvedProductState {
  liveItem: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonLiveVariation[];
  variationDimensions: string[];
}

export default function AmazonLiveComparisonBlock({
  products,
  showRanks = true,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loading, setLoading] = useState<boolean>(false);
  const [resolvedByIdx, setResolvedByIdx] = useState<Record<number, ResolvedProductState>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const productsKey = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES}`).join("::"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function loadLive() {
      const asins = products
        .map((p) => p.asinES || "")
        .filter(Boolean);
      const searchQueries = products
        .filter((p) => !p.asinES && p.queryES)
        .map((p) => p.queryES);

      const firstExplicitAsin = asins[0] || "";
      const bundle = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: firstExplicitAsin || undefined,
      });

      if (cancelled) return;

      const nextState: Record<number, ResolvedProductState> = {};
      const outOfStockIndicesNeedingSearch: number[] = [];
      const asinsForVariations: { idx: number; asin: string }[] = [];

      products.forEach((prod, idx) => {
        let primary: AmazonLiveItem | null = null;
        let alternatives: AmazonLiveItem[] = [];

        if (prod.asinES && bundle.items[prod.asinES.toUpperCase()]) {
          primary = bundle.items[prod.asinES.toUpperCase()];
        } else if (prod.queryES) {
          const norm = normalizeQueryKey(prod.queryES);
          const list = bundle.searches[prod.queryES] || bundle.searches[norm] || [];
          if (list.length > 0) {
            primary = list.find((it) => it.in_stock && !it.is_out_of_stock) || list[0];
            alternatives = list.filter((it) => it.asin !== primary?.asin);
          }
        }

        const isFirstExplicitMatch =
          Boolean(firstExplicitAsin) && primary?.asin === firstExplicitAsin;

        nextState[idx] = {
          liveItem: primary,
          alternatives,
          variations: isFirstExplicitMatch ? bundle.variations : [],
          variationDimensions: isFirstExplicitMatch ? bundle.dimensions : [],
        };

        if (primary?.is_out_of_stock && alternatives.filter((a) => a.in_stock).length === 0) {
          outOfStockIndicesNeedingSearch.push(idx);
        }

        if (
          primary?.asin &&
          !isFirstExplicitMatch &&
          asinsForVariations.length < 2
        ) {
          asinsForVariations.push({ idx, asin: primary.asin });
        }
      });

      setResolvedByIdx(nextState);
      setLoading(false);

      // Fetch variations for top products & in-stock alternatives for out-of-stock ASINs
      const extraTasks: Promise<void>[] = [];

      for (const { idx, asin } of asinsForVariations) {
        extraTasks.push(
          fetchAmazonVariations(asin).then((vRes) => {
            if (cancelled || vRes.variations.length <= 1) return;
            setResolvedByIdx((prev) => {
              const cur = prev[idx];
              if (!cur) return prev;
              return {
                ...prev,
                [idx]: {
                  ...cur,
                  variations: vRes.variations,
                  variationDimensions: vRes.dimensions,
                },
              };
            });
          })
        );
      }

      for (const idx of outOfStockIndicesNeedingSearch) {
        const q = products[idx]?.queryES;
        if (!q) continue;
        extraTasks.push(
          fetchAmazonSearch(q, 3).then((alts) => {
            if (cancelled || alts.length === 0) return;
            setResolvedByIdx((prev) => {
              const cur = prev[idx];
              if (!cur) return prev;
              return {
                ...prev,
                [idx]: {
                  ...cur,
                  alternatives: alts.filter((a) => a.asin !== cur.liveItem?.asin),
                },
              };
            });
          })
        );
      }

      if (extraTasks.length > 0) {
        await Promise.allSettled(extraTasks);
      }
    }

    loadLive().catch(() => {
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [region, productsKey, products]);

  const hasAnyLivePriceES = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(resolvedByIdx).some((r) => Boolean(r.liveItem?.price_display));
  }, [region, resolvedByIdx]);

  const latestFetchedLabel = useMemo(() => {
    if (!hasAnyLivePriceES) return null;
    for (const r of Object.values(resolvedByIdx)) {
      if (r.liveItem?.price_display && r.liveItem?.fetched_at) {
        return formatFetchedAtEs(r.liveItem.fetched_at);
      }
    }
    return null;
  }, [hasAnyLivePriceES, resolvedByIdx]);

  const showToggle = products.length > 1;

  return (
    <div className="space-y-6">
      {(heading || showToggle) && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          {heading && <h2 className="ravel-h text-2xl sm:text-4xl">{heading}</h2>}
          {showToggle && (
            <div
              role="group"
              aria-label="Cambiar vista de productos"
              className="inline-flex items-center rounded-full border border-[#100d0c]/15 bg-white p-1 shadow-xs"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      )}

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const r = resolvedByIdx[idx];
            return (
              <AmazonProductCard
                key={prod.name + idx}
                product={prod}
                rank={showRanks ? idx + 1 : undefined}
                region={region}
                liveItem={region === "ES" ? r?.liveItem || null : null}
                alternatives={region === "ES" ? r?.alternatives || [] : []}
                variations={region === "ES" ? r?.variations || [] : []}
                variationDimensions={region === "ES" ? r?.variationDimensions || [] : []}
                loadingLive={loading}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Ideal para</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificaciones
                </th>
                {hasAnyLivePriceES && (
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Amazon España
                  </th>
                )}
                <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase">
                  Ver oferta
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {products.map((prod, idx) => {
                const live = region === "ES" ? resolvedByIdx[idx]?.liveItem || null : null;
                const thumb = live?.image_medium_url || live?.image_large_url || null;
                return (
                  <tr key={prod.name + idx} className="hover:bg-[#f9f4f0]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {thumb && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                            <img
                              src={thumb}
                              alt={prod.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {showRanks && (
                              <span className="font-mono text-xs font-black text-[#c8101a]">
                                #{idx + 1}
                              </span>
                            )}
                            {prod.badge && (
                              <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-black text-[#100d0c]">{prod.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#100d0c]/80">
                      {prod.bestFor}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-[#100d0c]/80">
                      <div className="space-y-1">
                        {prod.capacitySpec && <p>Carga: {prod.capacitySpec}</p>}
                        {prod.dimensionsSpec && <p>Medidas: {prod.dimensionsSpec}</p>}
                        {!prod.capacitySpec && !prod.dimensionsSpec && prod.keySpecs?.[0] && (
                          <p>{prod.keySpecs[0]}</p>
                        )}
                      </div>
                    </td>
                    {hasAnyLivePriceES && (
                      <td className="px-4 py-4">
                        {live?.price_display ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-sm font-black text-[#100d0c]">
                                {live.price_display}
                              </span>
                              {live.list_price_display &&
                                live.list_price_display !== live.price_display && (
                                  <span className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                    {live.list_price_display}
                                  </span>
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-[#1f5f3b] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                              {live.in_stock && !live.is_out_of_stock ? (
                                <span className="font-mono text-[10px] font-bold text-[#1f5f3b]">
                                  ✓ En stock
                                </span>
                              ) : live.is_out_of_stock ? (
                                <span className="font-mono text-[10px] font-bold text-amber-800">
                                  Sin stock
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/55">
                            Consultar en Amazon
                          </span>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-4 text-right">
                      <AmazonButton
                        compact
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={live?.asin || prod.asinES}
                        asinUS={prod.asinUS}
                        liveUrl={live?.detail_page_url}
                        label="Ver en Amazon"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {latestFetchedLabel && (
            <div className="border-t border-[#100d0c]/10 bg-[#faf6f3] px-4 py-2.5 text-[11px] text-[#100d0c]/65">
              Precios y disponibilidad de Amazon España actualizados el {latestFetchedLabel}.
              Sujetos a cambios en Amazon.es.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
