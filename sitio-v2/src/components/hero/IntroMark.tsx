"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { LOGO_M_SVG, LOGO_M_VIEWBOX } from "@/lib/logo-data";

const GRAD_ID = "armex-m-grad";
const MARK_INNER = LOGO_M_SVG.replaceAll("fill: currentColor", `fill: url(#${GRAD_ID})`);
const [, , VB_W, VB_H] = LOGO_M_VIEWBOX.split(" ").map(Number);

/** La M con degradado: dorado metálico de noche, azul marino de día. */
function GradientMark({ className, idSuffix = "" }: { className?: string; idSuffix?: string }) {
  const id = GRAD_ID + idSuffix;
  return (
    <svg viewBox={LOGO_M_VIEWBOX} className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" style={{ stopColor: "var(--mark-a)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--mark-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--mark-c)" }} />
        </linearGradient>
      </defs>
      <g dangerouslySetInnerHTML={{ __html: idSuffix ? MARK_INNER.replaceAll(GRAD_ID, id) : MARK_INNER }} />
    </svg>
  );
}

/**
 * Partículas que vuelan y forman la M (al cargar, por tiempo).
 * Con "reducir movimiento" la M aparece directamente.
 */
function useAssemble() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [assembled, setDone] = useState(false);

  useEffect(() => {
    const el = box.current;
    const c = canvas.current;
    if (!el || !c || reduce) return;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = el.clientWidth;
    const H = el.clientHeight;
    // El lienzo mide el doble que la M (ver clases del <canvas>): margen OX/OY alrededor
    const CW = W * 2;
    const CH = H * 2.2;
    const OX = W * 0.5;
    const OY = H * 0.6;
    c.width = CW * dpr;
    c.height = CH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      // Muestreo de la silueta de la M
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const o = off.getContext("2d")!;
      o.drawImage(img, 0, 0, W, H);
      const data = o.getImageData(0, 0, W, H).data;
      const step = Math.max(2, Math.round(W / 210));
      const targets: [number, number][] = [];
      for (let y = 0; y < H; y += step)
        for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 120) targets.push([x, y]);

      const parts = targets.map(([tx, ty]) => {
        const ang = Math.random() * Math.PI * 2;
        const dist = W * (0.35 + Math.random() * 0.6);
        return {
          sx: OX + W / 2 + Math.cos(ang) * dist,
          sy: OY + H * 0.75 + Math.sin(ang) * dist * 0.5,
          tx: OX + tx,
          ty: OY + ty,
          d: Math.random() * 0.55,
          r: Math.random() * 0.9 + 0.5,
        };
      });
      const light = () => document.documentElement.classList.contains("light");
      const DUR = 1.5;
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = (now - t0) / 1000;
        ctx.clearRect(0, 0, CW, CH);
        ctx.fillStyle = light() ? "rgb(168,128,62)" : "rgb(222,204,165)";
        for (const p of parts) {
          const k = Math.min(1, Math.max(0, (t - p.d) / DUR));
          const e = 1 - Math.pow(1 - k, 4);
          const x = p.sx + (p.tx - p.sx) * e;
          const y = p.sy + (p.ty - p.sy) * e;
          ctx.globalAlpha = 0.25 + 0.75 * e;
          ctx.beginPath();
          ctx.arc(x, y, p.r * (1.6 - 0.6 * e), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (t < DUR + 0.6) raf = requestAnimationFrame(tick);
        else setDone(true);
        if (t > DUR + 0.15) setDone(true);
      };
      raf = requestAnimationFrame(tick);
    };
    img.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_M_VIEWBOX}" width="${W}" height="${H}">${LOGO_M_SVG.replaceAll(
          "currentColor",
          "#000",
        )}</svg>`,
      );
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return { box, canvas, done: !!reduce || assembled };
}

/** Entrada: la M se arma, brilla sobre un horizonte, y la cámara la atraviesa al hacer scroll. */
export function IntroMark({ p, end }: { p: MotionValue<number>; end: number }) {
  const { box, canvas, done } = useAssemble();

  // La cámara entra en la M
  const scale = useTransform(p, [0, end * 0.85], [1, 11], { ease: (t) => t * t * t });
  const markOpacity = useTransform(p, [end * 0.5, end * 0.82], [1, 0]);
  const textOpacity = useTransform(p, [0, end * 0.3], [1, 0]);
  const textY = useTransform(p, [0, end * 0.3], [0, -30]);
  const flash = useTransform(p, [end * 0.45, end * 0.7, end], [0, 0.9, 0]);
  const layerVis = useTransform(p, (v) => (v > end ? "hidden" : "visible"));

  return (
    <motion.div style={{ visibility: layerVis }} className="pointer-events-none absolute inset-0">
      {/* Halos concéntricos */}
      <motion.div
        style={{ opacity: markOpacity }}
        className="absolute inset-0 [background:repeating-radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--gold)_9%,transparent)_0_1px,transparent_1px_74px)] [mask-image:radial-gradient(circle_at_50%_40%,#000_0%,transparent_62%)]"
      />
      <motion.div
        style={{ opacity: markOpacity }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_42%_38%_at_50%_42%,color-mix(in_srgb,var(--gold)_22%,transparent),transparent_70%)]"
      />

      {/* La M */}
      <motion.div
        style={{ scale, opacity: markOpacity, transformOrigin: "50% 36%" }}
        className="absolute inset-x-0 top-[24vh] flex flex-col items-center md:top-[19vh]"
      >
        <div
          ref={box}
          className="relative w-[min(72vw,30rem)]"
          style={{ aspectRatio: `${VB_W} / ${VB_H}` }}
        >
          <canvas
            ref={canvas}
            aria-hidden
            className={`absolute top-[-60%] left-[-50%] h-[220%] w-[200%] max-w-none transition-opacity duration-700 ${done ? "opacity-0" : "opacity-100"}`}
          />
          <GradientMark
            className={`absolute inset-0 h-full w-full drop-shadow-[0_0_28px_color-mix(in_srgb,var(--gold)_45%,transparent)] transition-opacity duration-1000 ${
              done ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
        {/* Horizonte brillante y reflejo */}
        <div className="relative mt-1 h-px w-[min(86vw,46rem)] bg-[linear-gradient(90deg,transparent,var(--gold-soft),transparent)] shadow-[0_0_24px_4px_color-mix(in_srgb,var(--gold)_35%,transparent)]" />
        <div
          className={`w-[min(72vw,30rem)] -scale-y-100 opacity-[0.1] transition-opacity duration-1000 [mask-image:linear-gradient(to_top,#000,transparent_55%)] ${
            done ? "" : "!opacity-0"
          }`}
          style={{ aspectRatio: `${VB_W} / ${VB_H}` }}
        >
          <GradientMark className="h-full w-full" idSuffix="-r" />
        </div>
      </motion.div>

      {/* Texto de entrada */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute inset-x-0 top-[calc(24vh+min(72vw,30rem)*0.665+3.5rem)] px-6 text-center md:top-[calc(19vh+min(72vw,30rem)*0.665+3rem)]"
      >
        <p className="display text-[clamp(2.2rem,4.6vw,4rem)]">
          Armex <span className="text-metal">Capital</span>
        </p>
        <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.22em] text-mist uppercase sm:text-[0.78rem] sm:tracking-[0.3em]">
          Private Capital Management · México
        </p>
      </motion.div>

      {/* Destello dorado al atravesar la M */}
      <motion.div
        style={{ opacity: flash }}
        className="absolute inset-0 [html.dark_&]:mix-blend-screen bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--gold-soft)_95%,white),color-mix(in_srgb,var(--gold)_60%,transparent)_35%,transparent_75%)]"
      />
    </motion.div>
  );
}
