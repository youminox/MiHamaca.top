"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  evaluateHammockSelection,
  type EnvironmentKey,
  type FabricPrefKey,
  type MountTypeKey,
} from "@/lib/hammock-selector-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

interface HammockInteractiveSelectorProps {
  publishedSlugs: string[];
}

const ENVIRONMENTS: { key: EnvironmentKey; label: string; hint: string }[] = [
  { key: "terraza-soporte", label: "Terraza / Patio", hint: "Sin árboles ni paredes enfrentadas" },
  { key: "jardin-arboles", label: "Jardín con árboles", hint: "Troncos o postes separados" },
  { key: "balcon-estrecho", label: "Balcón pequeño", hint: "Espacio reducido < 2,4 m" },
  { key: "dormitorio-salon", label: "Dormitorio / Salón", hint: "Interior, lectura o descanso" },
  { key: "camping-ligero", label: "Camping / Trekking", hint: "Ligera y compacta en mochila" },
  { key: "vivac-mosquitos", label: "Bosque / Mosquitos", hint: "Pernocta con mosquitera" },
  { key: "playa-viaje", label: "Playa / Viaje", hint: "Secado rápido y transporte fácil" },
];

const MOUNTS: { key: MountTypeKey; label: string }[] = [
  { key: "soporte", label: "Con soporte propio (sin taladrar)" },
  { key: "dos-puntos", label: "Entre 2 paredes / árboles / postes" },
  { key: "un-punto-techo", label: "1 punto de techo / viga (silla)" },
];

const FABRICS: { key: FabricPrefKey; label: string }[] = [
  { key: "algodon-organico", label: "Algodón orgánico suave" },
  { key: "exterior-impermeable", label: "Impermeable sol y lluvia" },
  { key: "red-fresca", label: "Red maya muy fresca" },
  { key: "paracaidas-ligero", label: "Nailon paracaídas ligero" },
  { key: "barra-separadora", label: "Con barra separadora" },
];

export default function HammockInteractiveSelector({
  publishedSlugs,
}: HammockInteractiveSelectorProps) {
  const [environment, setEnvironment] = useState<EnvironmentKey>("terraza-soporte");
  const [spaceLengthM, setSpaceLengthM] = useState<number>(3.2);
  const [spaceWidthM, setSpaceWidthM] = useState<number>(1.8);
  const [mountType, setMountType] = useState<MountTypeKey>("soporte");
  const [targetCapacityKg, setTargetCapacityKg] = useState<number>(200);
  const [userWeightKg, setUserWeightKg] = useState<number>(115);
  const [fabricPref, setFabricPref] = useState<FabricPrefKey>("algodon-organico");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const result = useMemo(
    () =>
      evaluateHammockSelection({
        environment,
        spaceLengthM,
        spaceWidthM,
        mountType,
        targetCapacityKg,
        userWeightKg,
        fabricPref,
      }),
    [environment, spaceLengthM, spaceWidthM, mountType, targetCapacityKg, userWeightKg, fabricPref]
  );

  function selectEnvironment(env: EnvironmentKey) {
    setEnvironment(env);
    if (env === "balcon-estrecho") {
      setSpaceLengthM(1.5);
      setMountType("un-punto-techo");
      setTargetCapacityKg(130);
    } else if (env === "terraza-soporte") {
      setSpaceLengthM(3.1);
      setMountType("soporte");
      setTargetCapacityKg(200);
    } else if (env === "camping-ligero" || env === "vivac-mosquitos") {
      setSpaceLengthM(3.8);
      setMountType("dos-puntos");
      setFabricPref("paracaidas-ligero");
    } else if (env === "jardin-arboles") {
      setSpaceLengthM(3.6);
      setMountType("dos-puntos");
    } else if (env === "dormitorio-salon") {
      setSpaceLengthM(3.2);
      setFabricPref("algodon-organico");
    }
  }

  return (
    <section
      id="selector"
      className="relative z-10 scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f5ede7] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
            Herramienta Interactiva · Física de Suspensión 30°
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Selector de hamacas y espacio.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Ajusta tus metros disponibles, el tipo de montaje, la capacidad de carga declarada y tu
            tejido preferido. Calculamos al instante la altura exacta de los anclajes, la fuerza
            lateral sobre tus paredes y los modelos reales de Amazon que mejor encajan.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="space-y-6 rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <label className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                1. ¿Dónde vas a usar la hamaca?
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {ENVIRONMENTS.map((e) => (
                  <button
                    key={e.key}
                    type="button"
                    onClick={() => selectEnvironment(e.key)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      environment === e.key
                        ? "border-[#c8101a] bg-[#c8101a] text-white shadow-sm"
                        : "border-[#100d0c]/15 bg-[#f9f4f0] text-[#100d0c] hover:border-[#c8101a]/60"
                    }`}
                  >
                    <span className="block text-xs font-black">{e.label}</span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-tight ${
                        environment === e.key ? "text-white/85" : "text-[#100d0c]/60"
                      }`}
                    >
                      {e.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="space-len"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]"
                  >
                    2. Largo libre
                  </label>
                  <span className="font-mono text-sm font-black text-[#c8101a]">
                    {spaceLengthM.toFixed(1)} m
                  </span>
                </div>
                <input
                  id="space-len"
                  type="range"
                  min={1.2}
                  max={5.5}
                  step={0.1}
                  value={spaceLengthM}
                  onChange={(e) => setSpaceLengthM(Number(e.target.value))}
                  className="mt-2 w-full accent-[#c8101a]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#100d0c]/55">
                  <span>1,2 m (balcón)</span>
                  <span>3,5 m</span>
                  <span>5,5 m</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="space-wid"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]"
                  >
                    Ancho libre
                  </label>
                  <span className="font-mono text-sm font-black text-[#0a2a9c]">
                    {spaceWidthM.toFixed(1)} m
                  </span>
                </div>
                <input
                  id="space-wid"
                  type="range"
                  min={0.9}
                  max={2.6}
                  step={0.1}
                  value={spaceWidthM}
                  onChange={(e) => setSpaceWidthM(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0a2a9c]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#100d0c]/55">
                  <span>0,9 m</span>
                  <span>1,8 m</span>
                  <span>2,6 m</span>
                </div>
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                3. Tipo de montaje
              </span>
              <div className="mt-2.5 flex flex-col gap-2">
                {MOUNTS.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMountType(m.key)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                      mountType === m.key
                        ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8]"
                        : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#100d0c]/40"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                  4. Carga declarada
                </span>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {[
                    { kg: 120, lbl: "≥ 120 kg (1p)" },
                    { kg: 160, lbl: "≥ 160 kg (XL)" },
                    { kg: 200, lbl: "≥ 200 kg (2p)" },
                    { kg: 250, lbl: "≥ 250 kg (Fam)" },
                  ].map((opt) => (
                    <button
                      key={opt.kg}
                      type="button"
                      onClick={() => setTargetCapacityKg(opt.kg)}
                      className={`rounded-lg border px-2 py-2 text-[11px] font-black cursor-pointer ${
                        targetCapacityKg === opt.kg
                          ? "border-[#c8101a] bg-[#c8101a]/12 text-[#c8101a]"
                          : "border-[#100d0c]/15 text-[#100d0c]/80"
                      }`}
                    >
                      {opt.lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="user-weight"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]"
                  >
                    Peso real
                  </label>
                  <span className="font-mono text-sm font-black text-[#7a4a00]">
                    {userWeightKg} kg
                  </span>
                </div>
                <input
                  id="user-weight"
                  type="range"
                  min={40}
                  max={240}
                  step={5}
                  value={userWeightKg}
                  onChange={(e) => setUserWeightKg(Number(e.target.value))}
                  className="mt-2 w-full accent-[#7a4a00]"
                />
                <p className="mt-1 text-[11px] text-[#100d0c]/60">
                  Suma de 1 o 2 ocupantes simultáneos.
                </p>
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                5. Preferencia de tejido
              </span>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {FABRICS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFabricPref(f.key)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      fabricPref === f.key
                        ? "border-[#0a2a9c] bg-[#0a2a9c] text-white"
                        : "border-[#100d0c]/15 bg-[#f9f4f0] text-[#100d0c] hover:border-[#0a2a9c]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results & Physics Diagnosis Panel */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[1.75rem] bg-[#100d0c] p-6 text-[#ece0d8] shadow-lg sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff9da2]">
                  Diagnóstico Técnico de Instalación
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openChat(
                      `Tengo ${spaceLengthM.toFixed(1)} m de largo libre (${mountType}) y necesito soporte para ${userWeightKg} kg. ¿Qué modelo exacto y anclajes me recomiendas?`
                    )
                  }
                  className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-[#c8101a] cursor-pointer"
                >
                  Consultar al asesor IA →
                </button>
              </div>

              <p className="mt-3 text-lg font-black text-white sm:text-xl">
                {result.recommendedMount}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Altura anclaje
                  </p>
                  <p className="mt-1 text-xl font-black text-white">
                    {result.anchorHeightCm} cm
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Largo máx. útil
                  </p>
                  <p className="mt-1 text-xl font-black text-[#ff9da2]">
                    {result.maxHammockLengthCm} cm
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Tracción / punto
                  </p>
                  <p className="mt-1 text-xl font-black text-white">
                    ~{result.lateralForceKgf} kgf
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Altura al suelo
                  </p>
                  <p className="mt-1 text-xl font-black text-[#93c5fd]">40–50 cm</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#ece0d8]/85">
                {result.safetyNote}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black tracking-tight text-[#100d0c]">
                  Top 3 modelos reales compatibles en Amazon
                </h3>
                <span className="font-mono text-xs font-bold text-[#100d0c]/60">
                  Filtrado por espacio y carga
                </span>
              </div>

              {result.matchedModels.map((model, idx) => {
                const hasLiveReview = publishedSet.has(model.reviewSlug);
                return (
                  <div
                    key={model.id}
                    className="spot rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all hover:border-[#c8101a]/50"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#ece0d8]">
                            #{idx + 1} · {model.categoryLabel}
                          </span>
                          <span className="font-mono text-xs font-bold text-[#7a4a00]">
                            {model.priceTier}
                          </span>
                        </div>
                        <h4 className="mt-2 text-lg font-black text-[#100d0c]">{model.name}</h4>
                        <p className="mt-1 text-sm text-[#100d0c]/75">{model.highlight}</p>
                      </div>

                      <AmazonButton
                        compact
                        queryES={model.queryES}
                        queryUS={model.queryUS}
                        label="Ver en Amazon"
                      />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#100d0c]/8 pt-3 text-xs font-bold text-[#100d0c]/75">
                      <div className="flex flex-wrap gap-3 font-mono">
                        <span>Carga: {model.capacityKg} kg</span>
                        <span>Largo: {model.totalLengthCm} cm</span>
                        <span>Espacio mín.: {(model.minSpaceCm / 100).toFixed(2)} m</span>
                      </div>
                      {hasLiveReview && (
                        <Link
                          href={`/${model.reviewSlug}/`}
                          className="font-black text-[#0a2a9c] underline hover:text-[#c8101a]"
                        >
                          Leer análisis técnico →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
