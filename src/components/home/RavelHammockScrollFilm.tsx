"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the MiHamaca.top
 * scroll film matching Ravel's 5-act tactile woven-thread choreography:
 * 0-3.5s: Cream woven cotton hills with crimson yarn ball trailing a braided hammock cord
 * 3.5-6.2s: Deep cobalt waterproof weave & coastal waves ("Cobalto.")
 * 6.2-9.2s: Warm ochre-butter organic cotton dunes ("Algodón.")
 * 9.2-12.2s: Macro pullback on hand-braided cadejo loops & wooden spreader bar ("Espera.")
 * 12.2-15.0s: Wide warm reveal of a suspended hammock slung at 30° between sunlit trunks ("Un solo tejido.")
 */
function renderHammockSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // Act 1: Cream woven cable-knit cotton hills
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pReveal < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pReveal * 0.85);
    const shiftX = -t * 145;

    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 510 + Math.sin((x - shiftX * 0.35) * 0.0042) * 62 + Math.cos(x * 0.0085) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f4eae2";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 620 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 74;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Woven loom warp ribs across hills
    ctx.strokeStyle = "rgba(122, 74, 0, 0.13)";
    ctx.lineWidth = 3.5;
    for (let row = 0; row < 4; row++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 24) {
        const y = 655 + row * 48 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 48;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Act 2: Cobalt Weatherproof Wave (#0a2a9c)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveX = (t - 4.75) * 215;

    ctx.fillStyle = "#1238ba";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y =
        470 +
        Math.sin((x + waveX * 0.5) * 0.0068) * 90 +
        Math.sin((x - waveX * 0.3) * 0.018) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const y =
        575 +
        Math.cos((x + waveX * 0.85) * 0.0062) * 82 +
        Math.sin((x + waveX) * 0.015) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Ripstop crosshatch reflection on cobalt fabric
    ctx.strokeStyle = "rgba(236, 224, 216, 0.22)";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(160 * i + (waveX % 160), 540);
      ctx.lineTo(160 * i + (waveX % 160) - 90, 900);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Act 3: Ochre Organic Cotton Dunes (#7a4a00)
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const duneShift = (t - 7.3) * 180;

    ctx.fillStyle = "#d4a448";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 495 + Math.sin((x + duneShift * 0.45) * 0.0046) * 86;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y = 630 + Math.cos((x + duneShift * 0.72) * 0.0054) * 68;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Soft braided diamond mesh texture
    ctx.strokeStyle = "rgba(236, 224, 216, 0.26)";
    ctx.lineWidth = 3;
    for (let k = 0; k < 7; k++) {
      const cx = 140 + k * 220;
      ctx.beginPath();
      ctx.moveTo(cx, 660);
      ctx.lineTo(cx + 55, 725);
      ctx.lineTo(cx, 790);
      ctx.lineTo(cx - 55, 725);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Act 4: Macro Pullback on Braided Cadejo Loop & Wooden Spreader Bar
  if (pPullback > 0.01 && pReveal < 0.92) {
    ctx.save();
    ctx.globalAlpha = pPullback * (1 - pReveal * 0.85);
    const scale = 1.65 - pPullback * 0.55;
    ctx.translate(W * 0.5, H * 0.56);
    ctx.scale(scale, scale);

    // Steel thimble ring & hand-braided cotton cadejos fanning out
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(-210, 0, 56, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = -5; i <= 5; i++) {
      ctx.strokeStyle = i % 2 === 0 ? "#c8101a" : "#7a4a00";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-158, 0);
      ctx.quadraticCurveTo(0, i * 16, 240, i * 28);
      ctx.stroke();
    }

    // Warm wood spreader bar cross-section
    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.roundRect(225, -170, 32, 340, 14);
    ctx.fill();
    ctx.restore();
  }

  // Act 5: Full Warm Hammock Reveal slung at 30° between two sunlit posts/trunks
  if (pReveal > 0.01) {
    ctx.save();
    ctx.globalAlpha = pReveal;
    const lift = (1 - pReveal) * 70;

    // Ground soft shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.08)";
    ctx.beginPath();
    ctx.ellipse(W * 0.5, 775 + lift, 470, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left and right timber posts / stylized garden trunks
    ctx.fillStyle = "#5c3b21";
    ctx.beginPath();
    ctx.roundRect(210, 250 + lift, 34, 535, 10);
    ctx.roundRect(1356, 250 + lift, 34, 535, 10);
    ctx.fill();

    // Tree straps & suspension cords at ergonomic 30° angle
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(244, 375 + lift);
    ctx.lineTo(415, 475 + lift);
    ctx.moveTo(1356, 375 + lift);
    ctx.lineTo(1185, 475 + lift);
    ctx.stroke();

    // Layered woven hammock body (cream, cobalt, ochre bands united by crimson border)
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.moveTo(410, 475 + lift);
    ctx.quadraticCurveTo(800, 745 + lift, 1190, 475 + lift);
    ctx.quadraticCurveTo(800, 620 + lift, 410, 475 + lift);
    ctx.closePath();
    ctx.fill();

    // Cobalt & Ochre woven pattern stripes inside hammock cloth
    ctx.strokeStyle = "#0a2a9c";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(435, 498 + lift);
    ctx.quadraticCurveTo(800, 705 + lift, 1165, 498 + lift);
    ctx.stroke();

    ctx.strokeStyle = "#7a4a00";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(465, 520 + lift);
    ctx.quadraticCurveTo(800, 682 + lift, 1135, 520 + lift);
    ctx.stroke();

    // Iconic crimson stitched hammock edge & macramé fringe accents
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(410, 475 + lift);
    ctx.quadraticCurveTo(800, 745 + lift, 1190, 475 + lift);
    ctx.stroke();

    // Three joyful minimalist resting silhouettes along the terrace horizon
    const people = [
      { cx: 560, color: "#0a2a9c" },
      { cx: 800, color: "#c8101a" },
      { cx: 1040, color: "#7a4a00" },
    ];
    for (const p of people) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.cx, 442 + lift, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Rolling Crimson Yarn Ball & Continuous Trailing Red Thread (Acts 1-4)
  if (pReveal < 0.96) {
    ctx.save();
    ctx.globalAlpha = 1 - pReveal * 0.9;
    const progress = clamp(t / 12.2, 0, 1);
    const ballX = 240 + progress * 1120;
    const ballY =
      510 +
      Math.sin(progress * Math.PI * 2.5) * 95 -
      seg(t, 3.6, 5.2) * 70 +
      seg(t, 6.2, 8.0) * 65;

    // Trailing red cord behind the ball
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 620);
    ctx.bezierCurveTo(ballX * 0.35, 690, ballX * 0.72, ballY + 85, ballX, ballY);
    ctx.stroke();

    // Yarn ball with 5 curved dark-red strokes
    const radius = 54 - pPullback * 16;
    ctx.translate(ballX, ballY);
    ctx.rotate(t * 2.1);
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 3.2;
    for (let s = -2; s <= 2; s++) {
      ctx.beginPath();
      ctx.arc(s * 9, 0, radius * 0.82, -1.1, 1.1);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export default function RavelHammockScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);
  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d");
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 1;
    let cw = 1;
    let ch = 1;
    let isMobile = false;
    let sCurrent = 0;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    const overlays: {
      el: HTMLDivElement | null;
      timings: [number, number, number, number];
    }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10] },
    ];

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      isMobile = window.innerWidth <= 760 || window.innerHeight > window.innerWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      cw = Math.max(1, Math.round(window.innerWidth * dpr));
      ch = Math.max(1, Math.round(stageHeight * dpr));
      canvas.width = cw;
      canvas.height = ch;
      lastDrawnS = -999;
    }

    function updateOverlays(s: number) {
      for (const item of overlays) {
        const el = item.el;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = item.timings;
        const visible = s >= inFrom - 0.05 && s <= outTo + 0.05;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = reducedMotion ? 1 : easeOutCubic(seg(s, inFrom + gap, inTo + gap));
          const b = reducedMotion ? 0 : seg(s, outFrom, outTo);
          const ty = ((1 - a) - b * b) * 112;
          span.style.transform = `translate3d(0, ${ty.toFixed(2)}%, 0)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((f) => {
          const a = reducedMotion ? 1 : easeOutCubic(seg(s, inFrom, inTo));
          const b = reducedMotion ? 0 : seg(s, outFrom, outTo);
          f.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function drawFrame(s: number) {
      if (!ctx || !vctx) return;
      let t = evalFilmTime(clamp(s, 0, 6));
      if (reducedMotion) {
        if (s < 0.9) t = 0;
        else if (s < 2.5) t = 5.0;
        else if (s < 4.0) t = 7.6;
        else if (s < 5.0) t = 11.0;
        else t = 15.0;
      }

      renderHammockSceneToVirtual(vctx, t);
      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      const skyHex = getSkyColor(frameIdx);

      ctx.fillStyle = skyHex;
      ctx.fillRect(0, 0, cw, ch);

      if (isMobile) {
        const z = evalZoom(t);
        const p = evalPan(t);
        const drawW = cw / z;
        const drawH = (drawW * 9) / 16;
        const dx = clamp(cw / 2 - p * drawW, cw - drawW, 0);
        const dy = ch - drawH;
        ctx.drawImage(virtualCanvas, dx, dy, drawW, drawH);

        const gradH = drawH * 0.13;
        const g = ctx.createLinearGradient(0, dy, 0, dy + gradH);
        g.addColorStop(0, skyHex);
        g.addColorStop(1, `${skyHex}00`);
        ctx.fillStyle = g;
        ctx.fillRect(0, dy - 2, cw, gradH + 4);
      } else {
        const scale = Math.max(cw / 1600, ch / 900);
        const drawW = 1600 * scale;
        const drawH = 900 * scale;
        const dx = (cw - drawW) / 2;
        const dy = (ch - drawH) / 2;
        ctx.drawImage(virtualCanvas, dx, dy, drawW, drawH);
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        sCurrent = goal;
      } else {
        const k = 1 - Math.exp(-dt / 0.1);
        sCurrent += (goal - sCurrent) * k;
        if (Math.abs(goal - sCurrent) < 0.0003) sCurrent = goal;
      }

      if (Math.abs(sCurrent - lastDrawnS) > 0.0002) {
        lastDrawnS = sCurrent;
        window.dispatchEvent(new CustomEvent("mihamaca-film-scroll", { detail: { s: sCurrent } }));

        if (sCurrent <= 7.1) {
          drawFrame(sCurrent);
        }
        updateOverlays(sCurrent);

        if (railRef.current && railDiscRef.current) {
          const p = clamp(sCurrent / 6, 0, 1);
          const railH = Math.max(1, railRef.current.clientHeight - 22);
          railDiscRef.current.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(
            p * 900
          ).toFixed(1)}deg)`;
          railRef.current.style.opacity = sCurrent > 6.3 ? "0" : "1";
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 22 22" width="22" height="22">
            <circle cx="11" cy="11" r="10.2" fill="#c8101a" />
            <path d="M5 4 C9 8, 9 14, 5 18" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M8.5 2.5 C12 7.5, 12 14.5, 8.5 19.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M12.5 2.5 C16 7.5, 16 14.5, 12.5 19.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M3 10 C8 7, 14 7, 19 10" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M3.5 14.5 C8.5 11.5, 13.5 11.5, 18.5 14.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Un ovillo de hilo rojo recorre colinas de algodón trenzado, olas cobalto impermeables y dunas ocre hasta revelar una hamaca suspendida al aire libre"
          />

          {/* s0 */}
          <div
            id="s0"
            ref={s0Ref}
            className="ravel-say ravel-say-s0"
            style={{ left: "var(--pad)", top: "14%" }}
          >
            <h1
              className="ravel-h"
              style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
            >
              <span className="ln">
                <span>Todo empieza con</span>
              </span>
              <span className="ln">
                <span>un solo hilo.</span>
              </span>
            </h1>
            <p className="sub" style={{ marginTop: "0.9em", maxWidth: "24em" }}>
              <span className="ln">
                <span>Hamacas tejidas para jardín, terraza, dormitorio y aire libre.</span>
              </span>
            </p>
          </div>

          {/* s1 */}
          <div
            id="s1"
            ref={s1Ref}
            className="ravel-say ravel-say-s1"
            style={{ left: "45%", top: "34%" }}
          >
            <h2 className="big" style={{ color: "var(--cobalt)" }}>
              <span className="ln">
                <span>Cobalto.</span>
              </span>
            </h2>
            <p className="sub">
              <span className="ln">
                <span>Firme bajo la lluvia, fresca junto al agua.</span>
              </span>
            </p>
            <a href="#aventura" className="more" data-fade="">
              Ver exterior y camping
            </a>
          </div>

          {/* s2 */}
          <div
            id="s2"
            ref={s2Ref}
            className="ravel-say ravel-say-s2"
            style={{ left: "var(--pad)", top: "13%" }}
          >
            <h2 className="big" style={{ color: "var(--ochre)" }}>
              <span className="ln">
                <span>Algodón.</span>
              </span>
            </h2>
            <p className="sub">
              <span className="ln">
                <span>Tejido denso para flotar en diagonal sin tensión.</span>
              </span>
            </p>
          </div>

          {/* s3 */}
          <div
            id="s3"
            ref={s3Ref}
            className="ravel-say ravel-say-s3"
            style={{
              left: "62%",
              top: "60%",
              color: "#ffffff",
              fontWeight: 900,
              letterSpacing: "-0.055em",
              lineHeight: 0.88,
              fontSize: "clamp(34px, 4.6vw, 84px)",
            }}
          >
            <span className="ln">
              <span>Espera.</span>
            </span>
          </div>

          {/* s4 */}
          <div id="s4" ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-h ravel-say-s4-h2"
              style={{
                position: "absolute",
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>tejido.</span>
              </span>
            </h2>

            <p
              className="sub ravel-say-s4-sub"
              style={{
                position: "absolute",
                left: "var(--pad)",
                bottom: "36px",
                maxWidth: "15em",
                margin: 0,
              }}
            >
              <span className="ln">
                <span>El jardín, la playa y el bosque en una sola guía.</span>
              </span>
            </p>

            <a
              href="#selector"
              className="btn ravel-say-s4-btn"
              data-fade=""
              style={{
                position: "absolute",
                right: "calc(var(--pad) + 36px)",
                bottom: "32px",
              }}
            >
              Elegir mi hamaca
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
