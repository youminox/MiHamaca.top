"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtEs,
  normalizeQueryKey,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  name: string;
  badge: string;
  specLine: string;
  summary: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
}

const FLAGSHIP_HAMMOCKS: ShowcaseItem[] = [
  {
    id: "vivere-uhsdo9",
    name: "Vivere UHSDO9 Doble + Soporte de Acero",
    badge: "Nº 1 Con Soporte",
    specLine: "204 kg · Acero 9 pies · Algodón tupido",
    summary:
      "El combo autoportante de referencia para terrazas y patios sin árboles ni taladros.",
    queryES: "Vivere UHSDO9 hamaca doble soporte acero",
    queryUS: "Vivere UHSDO9 double cotton hammock steel stand",
    reviewSlug: "vivere-uhsdo9-analisis-opiniones",
  },
  {
    id: "la-siesta-brisa",
    name: "La Siesta Brisa Kingsize (HamacTex)",
    badge: "Impermeable Exterior",
    specLine: "200 kg · 400 cm · Sol UV y lluvia",
    summary:
      "Tejido HamacTex resistente a la intemperie que seca en minutos con tacto de algodón.",
    queryES: "La Siesta Brisa hamaca exterior impermeable",
    queryUS: "La Siesta Brisa weatherproof hammock",
    reviewSlug: "la-siesta-brisa-analisis-opiniones",
  },
  {
    id: "la-siesta-domingo",
    name: "La Siesta Domingo Silla Colgante",
    badge: "Balcón y Terraza",
    specLine: "130 kg · 1 punto · Giratorio 360°",
    summary:
      "Ideal para balcones estrechos y porches: cabe desde 1,30 m con barra de bambú FSC.",
    queryES: "La Siesta Domingo silla colgante exterior",
    queryUS: "La Siesta Domingo outdoor hammock chair",
    reviewSlug: "la-siesta-domingo-analisis-opiniones",
  },
  {
    id: "eno-doublenest",
    name: "ENO DoubleNest (Camping Paracaídas)",
    badge: "Top Camping",
    specLine: "181 kg · 538 g · Nailon FreeWave 70D",
    summary:
      "Ultracompacta para mochila, senderismo y playa; transpirable y de secado ultrarrápido.",
    queryES: "ENO DoubleNest hamaca camping",
    queryUS: "ENO DoubleNest hammock",
    reviewSlug: "eno-doublenest-analisis-opiniones",
  },
];

interface AmazonHomeShowcaseProps {
  publishedSlugs: string[];
}

export default function AmazonHomeShowcase({ publishedSlugs }: AmazonHomeShowcaseProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchAmazonBundle({
      searchQueries: FLAGSHIP_HAMMOCKS.map((m) => m.queryES),
    })
      .then((res) => {
        if (cancelled) return;
        const resolved: Record<string, AmazonLiveItem> = {};
        for (const item of FLAGSHIP_HAMMOCKS) {
          const list =
            res.searches[item.queryES] || res.searches[normalizeQueryKey(item.queryES)] || [];
          if (list.length > 0) {
            resolved[item.id] =
              list.find((x) => x.in_stock && !x.is_out_of_stock) || list[0];
          }
        }
        setLiveMap(resolved);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedLabel = useMemo(() => {
    if (region !== "ES") return null;
    for (const item of FLAGSHIP_HAMMOCKS) {
      const live = liveMap[item.id];
      if (live?.price_display && live?.fetched_at) {
        return formatFetchedAtEs(live.fetched_at);
      }
    }
    return null;
  }, [region, liveMap]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-b border-[#100d0c]/12 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              {region === "ES"
                ? "Selección Estrella · Amazon España en Directo"
                : "Selección Estrella · Amazon USA / Latam"}
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Modelos referencia en Amazon.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cuatro hamacas probadas que lideran cada categoría: soporte autoportante, exterior
              impermeable, silla colgante para balcón y camping ultraligero.
            </p>
          </div>
          <Link href="/selector-de-hamacas/" className="more">
            Calcular según tu espacio
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_HAMMOCKS.map((item) => {
            const live = region === "ES" ? liveMap[item.id] || null : null;
            const imgUrl =
              live && !failedImgs[item.id]
                ? live.image_large_url || live.image_medium_url || null
                : null;
            const showLivePrice = Boolean(region === "ES" && live && live.price_display);
            const hasReview = publishedSet.has(item.reviewSlug);

            return (
              <article
                key={item.id}
                data-reveal=""
                className="spot flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#faf6f3] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
              >
                <div>
                  {/* White-frame HD product photo when ES live arrives, clean emblem fallback */}
                  <div className="flex h-44 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={live?.title || item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                          {item.badge}
                        </span>
                        <span className="mt-1.5 text-sm font-black text-[#100d0c]/75">
                          {item.specLine}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {showLivePrice && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="inline-flex rounded-full bg-[#e9f7ef] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1f5f3b]">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && live?.is_out_of_stock && (
                      <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-bold text-[#7a4a00]">
                    {item.specLine}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {item.summary}
                  </p>

                  {/* Strict Hybrid Mode: EUR price/list_price/savings ONLY when ES & live */}
                  {showLivePrice && live && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-black text-[#100d0c]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="text-xs font-semibold text-[#100d0c]/45 line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-[#1f5f3b] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {loading && region === "ES" && !showLivePrice && (
                    <div
                      className="mt-3 h-5 w-28 animate-pulse rounded bg-[#ece0d8]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    compact
                    className="w-full"
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={live?.detail_page_url}
                    label={region === "ES" ? "Ver en Amazon.es" : "Ver en Amazon"}
                  />
                  {hasReview && (
                    <Link
                      href={`/${item.reviewSlug}/`}
                      className="block text-center text-xs font-black text-[#0a2a9c] underline hover:text-[#c8101a]"
                    >
                      Leer análisis técnico →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {latestFetchedLabel && (
          <p className="mt-5 text-xs text-[#100d0c]/60">
            Precios y disponibilidad de Amazon España actualizados el {latestFetchedLabel}. Sujetos
            a cambios en Amazon.es.
          </p>
        )}
      </div>
    </section>
  );
}
