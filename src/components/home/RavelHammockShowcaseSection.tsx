"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { scrollToSelector } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelHammockShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(
          1
        )}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildThread).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="coleccion" ref={sectionRef}>
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path ref={pathRef} fill="none" stroke="#c8101a" strokeLinecap="round" />
      </svg>

      <div className="coleccion-inner">
        <h2 className="ravel-h" style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}>
          Dos mundos.
          <br />
          Un mismo descanso.
        </h2>

        {/* Row 1: Hogar, Jardín, Terraza y Soportes */}
        <article id="descanso" className="row">
          <div ref={visual1Ref} className="row-visual">
            <div className="w-full max-w-[540px] rounded-[2rem] border border-[#100d0c]/12 bg-white/90 p-7 shadow-xl backdrop-blur-sm sm:p-10">
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                <span>Jardín · Terraza · Dormitorio</span>
                <span>160–300 kg</span>
              </div>
              <svg
                viewBox="0 0 420 220"
                className="my-6 w-full"
                role="img"
                aria-label="Diagrama de hamaca clásica con soporte metálico y ángulo ergonómico de 30 grados"
              >
                <path
                  d="M36 184 L96 64 M384 184 L324 64 M36 184 L384 184"
                  stroke="#100d0c"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M96 64 C150 155, 270 155, 324 64"
                  stroke="#c8101a"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M114 82 C164 142, 256 142, 306 82"
                  stroke="#7a4a00"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <line
                  x1="96"
                  y1="64"
                  x2="165"
                  y2="64"
                  stroke="#0a2a9c"
                  strokeDasharray="6 6"
                  strokeWidth="2.5"
                />
                <text x="172" y="70" fill="#0a2a9c" fontSize="14" fontWeight="900">
                  30° ergonómico
                </text>
              </svg>
              <div className="grid grid-cols-3 gap-3 border-t border-[#100d0c]/10 pt-5 text-center">
                <div>
                  <p className="text-xl font-black text-[#100d0c]">280–400 cm</p>
                  <p className="text-[11px] font-bold text-[#100d0c]/65">Largo total</p>
                </div>
                <div>
                  <p className="text-xl font-black text-[#c8101a]">400 g/m²</p>
                  <p className="text-[11px] font-bold text-[#100d0c]/65">Algodón denso</p>
                </div>
                <div>
                  <p className="text-xl font-black text-[#0a2a9c]">45 cm</p>
                  <p className="text-[11px] font-bold text-[#100d0c]/65">Altura al suelo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="row-copy">
            <h3>Hogar y Jardín.</h3>
            <p>
              Combos con soporte de acero o alerce curvado, hamacas brasileñas y colombianas de
              algodón orgánico y sillas colgantes de 1 punto para balcones urbanos.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button type="button" onClick={scrollToSelector} className="btn">
                Calcular mi espacio
              </button>
              <Link href="/categoria/hamacas-con-soporte/" className="more">
                Ver hamacas con soporte
              </Link>
            </div>
          </div>
        </article>

        {/* Row 2: Camping, Ultraligeras, Mosquitera y Tarps */}
        <article id="aventura" className="row">
          <div
            className="row-copy row-alt-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>Camping y Aire Libre.</h3>
            <p>
              Nailon de paracaídas 210T y 40D desde 165 gramos, mosquiteras integradas con doble
              fondo, toldos tarp impermeables y underquilts para dormir sin frío nocturno.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/categoria/hamacas-camping-mosquitera/" className="btn">
                Explorar camping
              </Link>
              <Link href="/categoria/tarps-aislantes-lluvia/" className="more">
                Ver tarps y aislantes
              </Link>
            </div>
          </div>

          <div ref={visual2Ref} className="row-visual row-alt-visual" style={{ order: 2 }}>
            <div className="w-full max-w-[540px] rounded-[2rem] border border-[#0a2a9c]/20 bg-[#100d0c] p-7 text-[#ece0d8] shadow-xl sm:p-10">
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#ff9da2]">
                <span>Trekking · Vivac · Playa</span>
                <span>165 g – 950 g</span>
              </div>
              <svg
                viewBox="0 0 420 220"
                className="my-6 w-full"
                role="img"
                aria-label="Diagrama de sistema de hamaca de camping con tarp impermeable y mosquitera"
              >
                <path
                  d="M42 92 L210 26 L378 92"
                  stroke="#0a2a9c"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M66 105 C140 175, 280 175, 354 105"
                  stroke="#ece0d8"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M92 126 C154 192, 266 192, 328 126"
                  stroke="#c8101a"
                  strokeWidth="6"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  fill="none"
                />
                <line x1="66" y1="105" x2="354" y2="105" stroke="#ece0d8" strokeWidth="2" opacity="0.55" />
                <text x="148" y="96" fill="#ece0d8" fontSize="13" fontWeight="900">
                  Mosquitera + Tarp 3x3
                </text>
                <text x="158" y="206" fill="#ff9da2" fontSize="13" fontWeight="900">
                  Underquilt Anti-Frío
                </text>
              </svg>
              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-center">
                <div>
                  <p className="text-xl font-black text-white">210T / 40D</p>
                  <p className="text-[11px] font-bold text-[#ece0d8]/65">Ripstop ligero</p>
                </div>
                <div>
                  <p className="text-xl font-black text-[#ff9da2]">3000 mm</p>
                  <p className="text-[11px] font-bold text-[#ece0d8]/65">Tarp antilluvia</p>
                </div>
                <div>
                  <p className="text-xl font-black text-white">25 kN</p>
                  <p className="text-[11px] font-bold text-[#ece0d8]/65">Correas árbol</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
